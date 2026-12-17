import type { ProgressCallback, TokenClassificationPipeline } from "@huggingface/transformers";

import { DATE_REGEX, EMAIL_REGEX, ID_REGEX, IP_ADDRESS_REGEX, URL_REGEX } from "@/lib/utils.ts";
import { CUSTOM_ENTITY_TYPES, type CustomEntity, type GroupedEntity, type NERPipelineEntity } from "@/types/index.ts";
import { CUSTOM_PAGE_SPLIT_TOKEN } from "./utils.ts";

export type NERClassificationPipeline = TokenClassificationPipeline;

export interface EntityWithOffset {
  text: string;
  type: string;
  scores: number[];
  start: number;
  end: number;
  page: number;
};

type AggregationStrategy = 'none' | 'simple';

type PartOfWordStrategy = 'none' | 'double-sharp-tokens' | 'bio-tagging' | 'mixed';

type InitOptions = {
  aggregationStrategy: AggregationStrategy;
  partOfWordStrategy: PartOfWordStrategy;
  ignoredLabels?: string[];
};

// In priority order: where matches overlap, the first type wins (a URL containing a date,
// `/2008-05-01/`, stays one URL).
const REGEX_ENTITIES: [CustomEntity['type'], RegExp][] = [
  ['R-EMAIL', EMAIL_REGEX],
  ['R-URL', URL_REGEX],
  ['R-DATE', DATE_REGEX],
  ['R-ID', ID_REGEX],
  ['R-IP', IP_ADDRESS_REGEX],
];

/** Steps of `process()`, reported so a stall or an error can be traced to one of them. */
export type NERStep = 'classify' | 'regex' | 'merge' | 'offsets' | 'aggregate' | 'expand' | 'dedupe';

export class TokenClassificationModel {
  public MAX_CHUNK_LENGTH: number = 150;
  public model: string;
  public classifier: NERClassificationPipeline | null = null;
  public fullText: string = "";
  public textGroupedByPage: string[] = [];
  public rawPipelineEntities: NERPipelineEntity[] = [];
  public regexEntities: EntityWithOffset[] = [];
  public entitiesWithOffset: EntityWithOffset[] = [];
  public entities: GroupedEntity[] = [];

  private local: boolean;
  private aggregationStrategy: AggregationStrategy;
  private partOfWordStrategy: PartOfWordStrategy;
  private ignoredLabels: string[];

  constructor(model: string, initOptions?: InitOptions) {
    const options = initOptions || { aggregationStrategy: 'none', partOfWordStrategy: 'double-sharp-tokens', ignoredLabels: [] };

    this.model = model;
    this.local = model.startsWith('/local-models');
    this.aggregationStrategy = options.aggregationStrategy;
    this.partOfWordStrategy = options.partOfWordStrategy;
    this.ignoredLabels = options.ignoredLabels || [];

    console.log(`TokenClassificationModel instantiated with ${model}`);
  }

  public async initialize(
    backend: 'webgpu' | 'wasm' = 'wasm',
    onProgress?: ProgressCallback,
  ) {
    if (this.classifier === null) {
      const { env, pipeline } = await import("@huggingface/transformers");

      env.allowLocalModels = this.local;
      env.allowRemoteModels = !this.local;

      if (this.local) {
        env.localModelPath = this.model;
      }

      const wasm = env.backends.onnx.wasm;
      if (wasm) {
        wasm.numThreads = 4;

        // Transformers.js defaults to the ONNX runtime on jsdelivr. Keep the build it picked
        // (asyncify, or plain on old Safari) but serve it from this origin: `vite.config.ts` copies it.
        if (typeof wasm.wasmPaths === 'object') {
          const sameOrigin = (url?: string | URL) => url && `/${String(url).split('/').pop()}`;
          wasm.wasmPaths = { mjs: sameOrigin(wasm.wasmPaths.mjs), wasm: sameOrigin(wasm.wasmPaths.wasm) };
        }
      }

      this.classifier = await pipeline<'token-classification'>('token-classification', this.model, {
        device: backend,
        dtype: 'fp32',
        progress_callback: onProgress,
      });
    }

    // @ts-expect-error id2label should exist on model config
    const modelLabels: string[] = (Object.values(this.classifier.model.config.id2label) as string[])
      .filter((token) => token !== 'O')
      .filter((token) => !this.ignoredLabels.includes(token));
    const modelTokens = Array.from(new Set(modelLabels.map((label) => label.replace(/(B|I)-/, ''))));

    return {
      classifier: this.classifier,
      backend,
      modelTokens,
    };
  };

  public async process(
    text: string,
    onProgress?: (info: { chunksProcessed: number; totalChunks: number; totalPages: number }) => void,
    onStep?: (step: NERStep) => void,
  ) {
    this.rawPipelineEntities = [];
    this.entitiesWithOffset = [];
    this.entities = [];
    this.fullText = text.replaceAll('…', '...').replaceAll(CUSTOM_PAGE_SPLIT_TOKEN, ' ');
    this.textGroupedByPage = text.replaceAll('…', '...').split(CUSTOM_PAGE_SPLIT_TOKEN);
    const originalPages = text.split(CUSTOM_PAGE_SPLIT_TOKEN);

    // Extract
    onStep?.('classify');
    this.rawPipelineEntities = await this.extractClassifierEntities(onProgress);
    onStep?.('regex');
    this.regexEntities = this.extractRegexEntities();

    // Reconstruct indexes (start/end) for each token
    onStep?.('offsets');
    const tokenEntities = this.buildOffsets(this.rawPipelineEntities);

    // Merge
    onStep?.('merge');
    this.entitiesWithOffset = this.mergeRegexEntities(tokenEntities, this.regexEntities);

    // Aggregate
    onStep?.('aggregate');
    this.entities = this.aggregateEntities(this.entitiesWithOffset);

    // Expand partial matches and deduplicate sub-entities
    onStep?.('expand');
    this.entities = this.expandAndDeduplicateEntities(this.entities);

    // Deduplicate across labels
    onStep?.('dedupe');
    this.entities = this.deduplicateByLabel(this.entities);

    // Offsets so far point into the text with '…' spelled '...': map them back to the page text.
    this.entities = this.toOriginalOffsets(this.entities, originalPages);

    return this.entities;
  }

  private toOriginalOffsets(entities: GroupedEntity[], originalPages: string[]): GroupedEntity[] {
    const maps = originalPages.map((page) => {
      if (!page.includes('…')) return null;
      // For each index of the '...' text, the index of the same character in the page text.
      const map: number[] = [];
      for (let i = 0; i < page.length; i++) {
        map.push(i);
        if (page[i] === '…') map.push(i, i);
      }
      return map;
    });

    return entities.map((entity) => {
      const map = maps[entity.page - 1];
      if (!map) return entity;
      const page = originalPages[entity.page - 1];
      const start = map[entity.start] ?? page.length;
      const end = entity.end >= map.length ? page.length : map[entity.end - 1] + 1;
      return { ...entity, start, end, text: page.slice(start, end) };
    });
  }

  private isPartOfWord(token: NERPipelineEntity): boolean {
    if (this.partOfWordStrategy === 'double-sharp-tokens') {
      return token.word.startsWith('##');
    }

    if (this.partOfWordStrategy === 'bio-tagging') {
      return token.entity.startsWith('I-');
    }

    if (this.partOfWordStrategy === 'mixed') {
      return token.entity.startsWith('I-') || token.word.startsWith('##');
    }

    // this.partOfWordStrategy === 'none'
    // In this case, the classifier always returns full words and there is no BIO tagging
    // => There is no need to detect if a token is a part of word
    return false;
  }

  private async extractClassifierEntities(
    onProgress?: (info: { chunksProcessed: number; totalChunks: number; totalPages: number }) => void,
  ) {
    if (!this.classifier) {
      throw new Error("Please call initialize() first.");
    }

    let rawEntities: NERPipelineEntity[] = [];

    const splittedText = this.fullText.split(' ');
    const totalSize = splittedText.length;
    const totalPages = this.textGroupedByPage.length;

    if (totalSize <= this.MAX_CHUNK_LENGTH) {
      rawEntities = await this.classifier(this.fullText, { ignore_labels: this.ignoredLabels }) as NERPipelineEntity[];
      onProgress?.({ chunksProcessed: 1, totalChunks: 1, totalPages });
    } else {
      const nbTurns = Math.ceil(totalSize / this.MAX_CHUNK_LENGTH);

      for (let i = 0; i < nbTurns; i++) {
        const offset = i * this.MAX_CHUNK_LENGTH;
        const limit = offset + this.MAX_CHUNK_LENGTH;

        const partOfText = splittedText.slice(offset, limit).join(' ');

        const results = (await this.classifier(partOfText, { ignore_labels: this.ignoredLabels })) as NERPipelineEntity[];

        if (rawEntities.length > 0) {
          const lastIndex = rawEntities[rawEntities.length - 1].index;

          // we need to offset indexes because the classifier always starts with index=1
          rawEntities = [...rawEntities, ...results.map((result) => ({ ...result, index: result.index + lastIndex }))];
        } else {
          rawEntities = [...results];
        }

        onProgress?.({ chunksProcessed: i + 1, totalChunks: nbTurns, totalPages });
      }
    }

    return rawEntities;
  }

  /**
   * Regex entities (emails, URLs, dates, IDs, IPs) with their offsets, found on each page's text.
   * Placed by character offsets, not by matching their tokens against the classifier's: a
   * string tokenises differently on its own and in context (`▁https` vs `(` `http` `s`).
   */
  private extractRegexEntities() {
    const regexEntities: EntityWithOffset[] = [];

    this.textGroupedByPage.forEach((pageText, pageIndex) => {
      const onPage: EntityWithOffset[] = [];

      for (const [type, regex] of REGEX_ENTITIES) {
        for (const match of pageText.matchAll(regex)) {
          const text = match[0].trim();
          if (!text) continue;

          const start = match.index + match[0].indexOf(text);
          const end = start + text.length;
          if (onPage.some((entity) => start < entity.end && entity.start < end)) continue;

          onPage.push({ text, type, scores: [1], start, end, page: pageIndex + 1 });
        }
      }

      regexEntities.push(...onPage);
    });

    return regexEntities;
  }

  /**
   * Adds the regex entities and drops the classifier entities that overlap one: the model can
   * tag the words around an email as part of it (`jean@exemple.fr ou`), the regex is exact.
   */
  private mergeRegexEntities(entities: EntityWithOffset[], regexEntities: EntityWithOffset[]) {
    const regexByPage = new Map<number, EntityWithOffset[]>();
    for (const entity of regexEntities) {
      const onPage = regexByPage.get(entity.page) ?? [];
      onPage.push(entity);
      regexByPage.set(entity.page, onPage);
    }
    const overlapsRegex = (entity: EntityWithOffset) => (regexByPage.get(entity.page) ?? [])
      .some((regexEntity) => entity.start < regexEntity.end && regexEntity.start < entity.end);

    return [...entities.filter((entity) => !overlapsRegex(entity)), ...regexEntities];
  }

  private buildOffsets(rawEntities: NERPipelineEntity[]) {
    const entitiesWithOffset: EntityWithOffset[] = [];
    const totalPages = this.textGroupedByPage.length;

    let cursor = 0;
    let currentPage = 1;
    let originalText = this.textGroupedByPage[0] ?? '';

    for (let i = 0; i < rawEntities.length; i++) {
      const token = rawEntities[i];
      // Whitespace-only tokens (some tokenizers emit one for the spaces left by empty pages)
      // carry no text, and searching for a space would move the cursor to the wrong page.
      if (!token.word.trim()) continue;
      const firstChar = token.word.replace('##', '')[0];
      if (!firstChar) continue;

      // Find the token from the cursor on. Not on the rest of this page: it starts the next page
      // that has text (empty pages, e.g. scans, are skipped). Found on neither: the tokenizer
      // changed the text (unknown token), skip it rather than shift every later token.
      let position = originalText.indexOf(firstChar, cursor);
      if (position === -1) {
        let nextPage = currentPage + 1;
        while (nextPage <= totalPages && !this.textGroupedByPage[nextPage - 1]) nextPage++;
        const nextText = this.textGroupedByPage[nextPage - 1];
        const nextPosition = nextText?.indexOf(firstChar) ?? -1;
        if (nextPosition === -1) continue;

        currentPage = nextPage;
        originalText = nextText;
        position = nextPosition;
      }
      cursor = position;

      const lastToken = entitiesWithOffset[entitiesWithOffset.length - 1];

      if (this.isPartOfWord(token) && lastToken?.page === currentPage) {
        const tokenWord = token.word.replace('##', '');

        const start = lastToken.start;
        const end = cursor + tokenWord.length;

        cursor = end;
        lastToken.text = originalText.slice(start, end);
        lastToken.type = lastToken.type !== 'O' ? lastToken.type : token.entity;
        lastToken.scores.push(token.score);
        lastToken.start = start;
        lastToken.end = end;
      } else {
        const start = cursor;
        const end = start + token.word.replace('##', '').length;

        cursor = end;

        entitiesWithOffset.push({
          text: originalText.slice(start, end),
          type: token.entity,
          scores: [token.score],
          start,
          end,
          page: currentPage,
        });
      }
    }

    return entitiesWithOffset;
  }

  private deduplicateByLabel(entities: GroupedEntity[]): GroupedEntity[] {
    const seen = new Map<string, { texts: Set<string>; positions: Set<string> }>();
    const result: GroupedEntity[] = [];

    for (const entity of entities) {
      const { type, text, page, start } = entity;

      if (!seen.has(type)) {
        seen.set(type, { texts: new Set(), positions: new Set() });
      }

      const seenForType = seen.get(type)!;
      const posKey = `${page}:${start}`;

      if (seenForType.texts.has(text) || seenForType.positions.has(posKey)) {
        continue;
      }

      seenForType.texts.add(text);
      seenForType.positions.add(posKey);
      result.push(entity);
    }

    return result;
  }

  private expandAndDeduplicateEntities(entities: GroupedEntity[]): GroupedEntity[] {
    const uniqueTexts = new Map<string, Set<string>>();
    for (const entity of entities) {
      if (entity.type === 'O') continue;
      if (!uniqueTexts.has(entity.type)) {
        uniqueTexts.set(entity.type, new Set());
      }
      uniqueTexts.get(entity.type)!.add(entity.text);
    }

    const expanded = [...entities];
    const existingPositions = new Set(
      entities.filter((e) => e.type !== 'O').map((e) => `${e.page}:${e.start}:${e.end}`)
    );

    const isWordBoundary = (pageText: string, start: number, end: number) => {
      const before = start === 0 || /\W/.test(pageText[start - 1]);
      const after = end === pageText.length || /\W/.test(pageText[end]);
      return before && after;
    };

    for (const [type, texts] of uniqueTexts) {
      for (const text of texts) {
        for (let pageIdx = 0; pageIdx < this.textGroupedByPage.length; pageIdx++) {
          const pageText = this.textGroupedByPage[pageIdx];
          const page = pageIdx + 1;
          let searchFrom = 0;

          while (searchFrom < pageText.length) {
            const pos = pageText.indexOf(text, searchFrom);
            if (pos === -1) break;

            const end = pos + text.length;

            if (isWordBoundary(pageText, pos, end)) {
              const key = `${page}:${pos}:${end}`;
              if (!existingPositions.has(key)) {
                expanded.push({
                  id: crypto.randomUUID(),
                  text,
                  type,
                  score: 0,
                  page,
                  start: pos,
                  end,
                  included: true,
                });
                existingPositions.add(key);
              }
            }

            searchFrom = pos + 1;
          }
        }
      }
    }

    const labeledPositions = new Set(
      expanded.filter((e) => e.type !== 'O').map((e) => `${e.page}:${e.start}:${e.end}`)
    );
    const withoutSupersededO = expanded.filter(
      (e) => e.type !== 'O' || !labeledPositions.has(`${e.page}:${e.start}:${e.end}`)
    );

    const toRemove = new Set<string>();

    for (let i = 0; i < withoutSupersededO.length; i++) {
      const a = withoutSupersededO[i];
      if (a.type === 'O') continue;

      for (let j = 0; j < withoutSupersededO.length; j++) {
        if (i === j) continue;
        const b = withoutSupersededO[j];

        if (
          a.type === b.type &&
          a.page === b.page &&
          a.start <= b.start &&
          a.end >= b.end &&
          (a.start < b.start || a.end > b.end)
        ) {
          toRemove.add(b.id);
        }
      }
    }

    return withoutSupersededO
      .filter((e) => !toRemove.has(e.id))
      .sort((a, b) => a.page - b.page || a.start - b.start);
  }

  private aggregateEntities(entitiesWithOffset: EntityWithOffset[]) {
    const entities = entitiesWithOffset.sort((a, b) => a.start - b.start).sort((a, b) => a.page - b.page);
    const aggregated: GroupedEntity[] = [];
    let current: GroupedEntity | null = null;

    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i];
      const entityType = entity.type.replace('R-', '');
      const currentScore = Math.max(...entity.scores);

      const entityToAggregate = {
        id: crypto.randomUUID(),
        type: entityType,
        text: entity.text,
        score: currentScore,
        page: entity.page,
        start: entity.start,
        end: entity.end,
        included: true,
      };

      if (entity.type === 'O' || CUSTOM_ENTITY_TYPES.includes(entity.type as CustomEntity['type'])) {
        if (current) {
          aggregated.push(current);
          current = null;
        }

        aggregated.push(entityToAggregate);
        continue;
      }

      if (this.aggregationStrategy === 'simple') {
        if (i === 0 || !current) {
          current = entityToAggregate;
          continue;
        }

        const prev = entities[i - 1];

        const sameLabel = entity.type === prev.type;
        const consecutive = entity.start === prev.end + 1;
        const partOfWord = entity.start === prev.end;

        if (sameLabel && (consecutive || partOfWord)) {
          current.text = consecutive ? `${current.text} ${entity.text}` : `${current.text}${entity.text}`;
          current.score = Math.max(current.score, currentScore);
          current.end = entity.end;
        } else {
          aggregated.push(current);
          current = entityToAggregate;
        }
      } else {
        const [position, currentType] = entity.type.split('-');
        const lastEntity = aggregated[aggregated.length - 1];

        const isBeginning = position === 'B' || (position === 'I' && !lastEntity);

        if (isBeginning) {
          aggregated.push({
            ...entityToAggregate,
            type: currentType,
          });

          continue;
        }

        if (currentType === lastEntity.type && lastEntity.end && entity.start === (lastEntity.end + 1)) {
          lastEntity.text = `${lastEntity.text} ${entity.text}`;
          lastEntity.score = Math.max(lastEntity.score, currentScore);
          lastEntity.end = entity.end;
        } else {
          aggregated.push({
            ...entityToAggregate,
            type: currentType,
          });
        }
      }
    }

    return aggregated;
  }
}
