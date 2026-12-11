import type { Lang } from '@/lib/publicPages.ts';

// Copy of the `/caviarder-pdf` tool page, both languages side by side. The same strings feed the
// page and its JSON-LD (FAQPage). Inline markup as in guides: `[label](/path)`, path in the page's language.
export interface RedactPdfCopy {
  title: string;
  description: string;
  breadcrumb: string;
  heading: string;
  subheading: string;
  lead: string;
  fake: { title: string; paragraphs: string[]; guideLink: string };
  steps: { title: string; items: { title: string; text: string }[] };
  words: { title: string; items: { term: string; text: string }[]; conclusion: string };
  faq: { title: string; items: { q: string; a: string }[] };
}

export const REDACT_PDF: Record<Lang, RedactPdfCopy> = {
  fr: {
    title: 'Caviarder un PDF gratuitement, texte retiré du fichier | Rature',
    description: 'Caviardez un PDF dans votre navigateur : noms, adresses et numéros sont détectés, puis retirés du fichier, pas seulement noircis. Gratuit, aucun envoi.',
    breadcrumb: 'Caviarder un PDF',
    heading: 'Caviarder un PDF',
    subheading: 'Noircir le texte, et le retirer vraiment',
    lead: 'Déposez votre PDF : Rature repère les noms, adresses, emails, téléphones et numéros, vous choisissez ce qu\'il faut masquer, et le texte est retiré du fichier exporté. Tout se passe dans votre navigateur, aucun fichier n\'est envoyé.',
    fake: {
      title: 'Noircir n\'est pas caviarder',
      paragraphs: [
        'Un rectangle noir ajouté dans Word, dans Aperçu ou dans un lecteur PDF est une forme posée au-dessus du texte. Le surlignage noir change seulement la couleur de fond. Dans les deux cas, le texte reste dans le fichier : un copier-coller, une recherche ou ChatGPT le lisent.',
        'Dans notre test, un contrat noirci dans Word puis exporté en PDF laissait lire 17 données sur 17. Le même contrat passé dans Rature : 0 sur 17.',
      ],
      guideLink: '[Voir le test complet et vérifier un PDF caviardé](/guides/verifier-caviardage-pdf)',
    },
    steps: {
      title: 'Caviarder un PDF en 3 étapes',
      items: [
        { title: 'Déposez le PDF', text: 'Il est lu dans votre navigateur. Rien n\'est envoyé sur un serveur.' },
        { title: 'Choisissez ce qu\'il faut masquer', text: 'Rature surligne les noms, adresses, emails, téléphones et numéros. Retirez ce qui doit rester lisible, sélectionnez à la main ce qui manque.' },
        { title: 'Téléchargez le PDF caviardé', text: 'Le texte sélectionné est supprimé de la page et remplacé par un bloc noir. Les métadonnées (auteur, logiciel, dates) sont effacées par défaut.' },
      ],
    },
    words: {
      title: 'Caviarder, noircir, masquer : quelle différence ?',
      items: [
        { term: 'Caviarder ou occulter', text: 'retirer un passage d\'un document avant de le communiquer, par exemple les données de tiers dans une pièce ou une réponse à une demande d\'accès.' },
        { term: 'Noircir ou masquer', text: 'rendre un passage invisible à l\'écran, avec un rectangle ou un surlignage noir.' },
      ],
      conclusion: 'Un PDF n\'est caviardé que si le texte a disparu du fichier, pas seulement de l\'écran.',
    },
    faq: {
      title: 'Questions fréquentes',
      items: [
        { q: 'Comment noircir un texte dans un PDF gratuitement ?', a: 'Déposez le PDF sur cette page, gardez ou ajoutez les passages à masquer, puis téléchargez le fichier. Rature est gratuit, sans inscription, et retire le texte au lieu de le recouvrir.' },
        { q: 'Le texte caviardé peut-il être récupéré ?', a: 'Non : il est supprimé du contenu de la page, pas recouvert. Pour le vérifier, copiez-collez tout le texte du PDF exporté : la donnée n\'apparaît pas.' },
        { q: 'Faut-il Adobe Acrobat Pro ?', a: 'Non. L\'outil de caviardage d\'Acrobat Pro retire aussi le texte, mais il est payant. Rature est gratuit et fonctionne dans le navigateur, sans installation.' },
        { q: 'Mon PDF est-il envoyé quelque part ?', a: 'Non. Le fichier est lu et caviardé dans votre navigateur. Seul le modèle de détection est téléchargé, une fois, depuis Hugging Face.' },
        { q: 'Peut-on caviarder un PDF scanné ?', a: 'Pas encore : Rature lit le texte des PDF, pas le texte contenu dans une image. Un scan sans couche de texte ne peut pas être analysé.' },
      ],
    },
  },
  en: {
    title: 'Black out text in a PDF and remove it for real | Rature',
    description: 'Redact a PDF in your browser: names, addresses and numbers are detected, then removed from the file, not just blacked out. Free, nothing is uploaded.',
    breadcrumb: 'Redact a PDF',
    heading: 'Redact a PDF',
    subheading: 'Black out the text, and actually remove it',
    lead: 'Drop your PDF: Rature finds names, addresses, emails, phone numbers and IDs, you choose what to hide, and the text is removed from the exported file. Everything runs in your browser, no file is uploaded.',
    fake: {
      title: 'Blacking out is not redacting',
      paragraphs: [
        'A black box added in Word, Preview or a PDF reader is a shape drawn on top of the text. Black highlighting only changes the background color. Either way, the text stays in the file: copy and paste, search or ChatGPT can read it.',
        'In our test, a contract blacked out in Word and exported to PDF still exposed 17 of 17 data points. The same contract through Rature: 0 of 17.',
      ],
      guideLink: '[See the full test and how to check a redacted PDF](/en/guides/check-pdf-redaction)',
    },
    steps: {
      title: 'Redact a PDF in 3 steps',
      items: [
        { title: 'Drop the PDF', text: 'It is read in your browser. Nothing is sent to a server.' },
        { title: 'Choose what to hide', text: 'Rature highlights names, addresses, emails, phone numbers and IDs. Remove what should stay readable, select by hand what is missing.' },
        { title: 'Download the redacted PDF', text: 'The selected text is deleted from the page and replaced with a black box. Metadata (author, software, dates) is stripped by default.' },
      ],
    },
    words: {
      title: 'Redact, black out, mask: what is the difference?',
      items: [
        { term: 'Redact', text: 'remove a passage from a document before sharing it, such as third-party data in an exhibit or in a reply to an access request.' },
        { term: 'Black out or mask', text: 'make a passage invisible on screen, with a black box or black highlighting.' },
      ],
      conclusion: 'A PDF is only redacted if the text is gone from the file, not just from the screen.',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        { q: 'How do I black out text in a PDF for free?', a: 'Drop the PDF on this page, keep or add the passages to hide, then download the file. Rature is free, needs no sign-up, and removes the text instead of covering it.' },
        { q: 'Can redacted text be recovered?', a: 'No: it is deleted from the page content, not covered. To check, copy and paste all the text of the exported PDF: the data does not appear.' },
        { q: 'Do I need Adobe Acrobat Pro?', a: 'No. Acrobat Pro\'s redaction tool also removes the text, but it is paid. Rature is free and runs in the browser, with nothing to install.' },
        { q: 'Is my PDF sent anywhere?', a: 'No. The file is read and redacted in your browser. Only the detection model is downloaded, once, from Hugging Face.' },
        { q: 'Can I redact a scanned PDF?', a: 'Not yet: Rature reads the text of a PDF, not text inside an image. A scan without a text layer cannot be analysed.' },
      ],
    },
  },
};
