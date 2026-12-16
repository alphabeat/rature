import type { ToolPageCopy } from '@/content/toolPage.ts';
import type { Lang } from '@/lib/publicPages.ts';

// Copy of the `/anonymiser-decision-de-justice` tool page, for lawyers and legal teams.
export const COURT_DECISION: Record<Lang, ToolPageCopy> = {
  fr: {
    title: 'Anonymiser une décision de justice en PDF, gratuitement | Rature',
    description: 'Occultez les noms des parties, des témoins et les adresses d\'un jugement ou d\'un arrêt en PDF, dans votre navigateur. Le texte est retiré du fichier. Gratuit, aucun envoi.',
    breadcrumb: 'Anonymiser une décision de justice',
    heading: 'Anonymiser une décision de justice',
    subheading: 'Jugement, arrêt, ordonnance, sans l\'envoyer',
    lead: 'Déposez la décision en PDF : Rature repère les noms des parties et des témoins, les adresses, les dates et les numéros, vous choisissez ce qui reste lisible, et le texte occulté est retiré du fichier. Tout se passe dans votre navigateur, la décision n\'est envoyée à aucun serveur.',
    why: {
      title: 'La copie que vous recevez n\'est pas anonymisée',
      paragraphs: [
        'Les décisions diffusées en open data sont occultées avant publication : les noms et prénoms des personnes physiques, parties ou tiers, en sont retirés (article L. 111-13 du code de l\'organisation judiciaire). La copie reçue par le cabinet, elle, contient tout.',
        'Avant de la partager hors du dossier (formation, article, base de jurisprudence interne) ou de la faire résumer par une IA, il faut retirer ce qui identifie les personnes. Un rectangle noir posé dans un lecteur PDF ne suffit pas : le texte reste dessous, et un copier-coller le fait réapparaître.',
      ],
      link: '[Vérifier qu\'un PDF est vraiment caviardé](/guides/verifier-caviardage-pdf)',
    },
    steps: {
      title: 'Anonymiser une décision en 3 étapes',
      items: [
        { title: 'Déposez la décision', text: 'Un PDF issu d\'un traitement de texte ou d\'un téléchargement. Il est lu dans votre navigateur, rien n\'est envoyé.' },
        { title: 'Choisissez ce qui reste lisible', text: 'Rature surligne les noms, adresses, dates, emails et numéros. Laissez lisibles la juridiction ou les avocats si vous le souhaitez, ajoutez à la main ce que la détection a manqué.' },
        { title: 'Téléchargez la décision anonymisée', text: 'Chaque passage choisi est supprimé et remplacé par un bloc noir, à chaque occurrence, sur toutes les pages. Les métadonnées du fichier (auteur, logiciel, dates) sont effacées par défaut.' },
      ],
    },
    words: {
      title: 'Occulter, pseudonymiser, anonymiser',
      items: [
        { term: 'Occulter', text: 'retirer un élément d\'une décision avant de la diffuser. C\'est ce que fait Rature : le passage disparaît du fichier.' },
        { term: 'Pseudonymiser', text: 'remplacer un nom par une lettre ou un alias (M. X, société Y). Rature ne le fait pas encore : les passages sont remplacés par un bloc noir.' },
        { term: 'Anonymiser', text: 'rendre toute réidentification impossible, même indirecte. Occulter les noms n\'y suffit pas toujours quand la profession, le lieu ou les faits permettent de reconnaître quelqu\'un.' },
      ],
      conclusion: 'Relisez toujours la décision exportée : les faits eux-mêmes peuvent identifier une personne.',
    },
    faq: {
      title: 'Questions fréquentes',
      items: [
        { q: 'Comment anonymiser un jugement en PDF gratuitement ?', a: 'Déposez le PDF sur cette page, vérifiez les noms et numéros surlignés, puis téléchargez le fichier. Rature est gratuit, sans inscription, et retire le texte au lieu de le recouvrir.' },
        { q: 'Le nom d\'une partie revient 40 fois : faut-il tout sélectionner ?', a: 'Non. Un passage sélectionné est occulté partout où il apparaît dans le document, sur toutes les pages et quelle que soit la casse.' },
        { q: 'Peut-on remplacer les noms par des initiales (M. X) ?', a: 'Pas encore. Rature remplace chaque passage par un bloc noir. Le remplacement par un pseudonyme cohérent est en préparation.' },
        { q: 'La décision est-elle envoyée quelque part ?', a: 'Non. Elle est lue et occultée dans votre navigateur. Seul le modèle de détection est téléchargé, une fois, depuis Hugging Face. Vous pouvez le vérifier dans l\'onglet Réseau des outils de développement du navigateur.' },
        { q: 'Et si la décision est un scan ?', a: 'Rature lit le texte des PDF, pas le texte contenu dans une image. Une copie scannée sans couche de texte ne peut pas encore être analysée.' },
      ],
    },
  },
  en: {
    title: 'Anonymize a court decision in PDF, for free | Rature',
    description: 'Redact the names of parties and witnesses and the addresses in a judgment or ruling, in your browser. The text is removed from the file. Free, nothing is uploaded.',
    breadcrumb: 'Anonymize a court decision',
    heading: 'Anonymize a court decision',
    subheading: 'Judgment, ruling, order, without uploading it',
    lead: 'Drop the decision as a PDF: Rature finds the names of parties and witnesses, addresses, dates and numbers, you choose what stays readable, and the redacted text is removed from the file. Everything runs in your browser, the decision is not sent to any server.',
    why: {
      title: 'The copy you receive is not anonymized',
      paragraphs: [
        'Court decisions released as open data are redacted before publication. In France, the first and last names of individuals who are parties or third parties are removed (Article L. 111-13 of the Code of Judicial Organization). The copy your firm receives contains everything.',
        'Before sharing it outside the case (training, an article, an internal case-law base) or having an AI summarize it, remove what identifies people. A black box drawn in a PDF reader is not enough: the text stays underneath, and copy and paste brings it back.',
      ],
      link: '[Check that a PDF is really redacted](/en/guides/check-pdf-redaction)',
    },
    steps: {
      title: 'Anonymize a decision in 3 steps',
      items: [
        { title: 'Drop the decision', text: 'A PDF from a word processor or a download. It is read in your browser, nothing is uploaded.' },
        { title: 'Choose what stays readable', text: 'Rature highlights names, addresses, dates, emails and numbers. Keep the court or the lawyers readable if you wish, add by hand what detection missed.' },
        { title: 'Download the anonymized decision', text: 'Each selected passage is deleted and replaced with a black box, at every occurrence, on every page. File metadata (author, software, dates) is stripped by default.' },
      ],
    },
    words: {
      title: 'Redact, pseudonymize, anonymize',
      items: [
        { term: 'Redact', text: 'remove an element from a decision before releasing it. This is what Rature does: the passage is gone from the file.' },
        { term: 'Pseudonymize', text: 'replace a name with a letter or an alias (Mr X, company Y). Rature does not do this yet: passages are replaced with a black box.' },
        { term: 'Anonymize', text: 'make any re-identification impossible, even indirect. Redacting names is not always enough when a profession, a place or the facts let someone be recognized.' },
      ],
      conclusion: 'Always reread the exported decision: the facts themselves can identify a person.',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        { q: 'How do I anonymize a judgment in PDF for free?', a: 'Drop the PDF on this page, check the highlighted names and numbers, then download the file. Rature is free, needs no sign-up, and removes the text instead of covering it.' },
        { q: 'A party\'s name appears 40 times: do I have to select each one?', a: 'No. A selected passage is redacted everywhere it appears in the document, on every page and whatever the case.' },
        { q: 'Can names be replaced with initials (Mr X)?', a: 'Not yet. Rature replaces each passage with a black box. Replacement with a consistent pseudonym is in the works.' },
        { q: 'Is the decision sent anywhere?', a: 'No. It is read and redacted in your browser. Only the detection model is downloaded, once, from Hugging Face. You can check this in the Network tab of the browser\'s developer tools.' },
        { q: 'What if the decision is a scan?', a: 'Rature reads the text of a PDF, not text inside an image. A scanned copy without a text layer cannot be analysed yet.' },
      ],
    },
  },
};
