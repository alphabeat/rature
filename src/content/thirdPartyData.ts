import type { ToolPageCopy } from '@/content/toolPage.ts';
import type { Lang } from '@/lib/publicPages.ts';

// Copy of the `/occulter-donnees-tiers` tool page, for DPOs answering access requests.
export const THIRD_PARTY_DATA: Record<Lang, ToolPageCopy> = {
  fr: {
    title: 'Droit d\'accès RGPD : occulter les données de tiers dans un PDF | Rature',
    description: 'Répondez à une demande d\'accès sans exposer les autres : noms, emails et numéros de tiers sont repérés puis retirés du PDF, dans votre navigateur. Gratuit, aucun envoi.',
    breadcrumb: 'Occulter les données de tiers',
    heading: 'Occulter les données de tiers',
    subheading: 'avant de répondre à une demande d\'accès',
    lead: 'Déposez le PDF à communiquer (emails exportés, dossier RH, compte rendu) : Rature repère les noms, emails, téléphones et numéros, vous gardez les données du demandeur et retirez celles des autres. Le texte occulté est supprimé du fichier, et le document ne quitte pas votre poste.',
    why: {
      title: 'Les données du demandeur, pas celles des autres',
      paragraphs: [
        'Le droit d\'obtenir une copie de ses données ne doit pas porter atteinte aux droits et libertés d\'autrui (article 15.4 du RGPD). Un email, un compte rendu ou un dossier RH mentionne presque toujours des collègues, des clients ou des proches : leurs données sont à occulter avant l\'envoi.',
        'La réponse est due dans un délai d\'un mois, prolongeable de deux mois si les demandes sont nombreuses ou complexes (article 12.3). Occulter à la main, page par page, en consomme une bonne partie.',
        'Le document est traité dans le navigateur : aucun prestataire ne le reçoit, donc pas de nouveau sous-traitant à évaluer pour cette étape.',
      ],
      link: '[Vérifier qu\'un PDF est vraiment caviardé](/guides/verifier-caviardage-pdf)',
    },
    steps: {
      title: 'Préparer la réponse en 3 étapes',
      items: [
        { title: 'Déposez le document', text: 'Exportez en PDF les emails ou les pièces à communiquer. Le fichier est lu dans votre navigateur, rien n\'est envoyé.' },
        { title: 'Gardez les données du demandeur', text: 'Rature surligne les noms, emails, téléphones et numéros. Laissez lisibles ceux du demandeur, ajoutez à la main ce que la détection a manqué.' },
        { title: 'Téléchargez la version à communiquer', text: 'Les données de tiers sont supprimées du fichier et remplacées par un bloc noir. Les métadonnées (auteur, logiciel, dates) sont effacées par défaut.' },
      ],
    },
    faq: {
      title: 'Questions fréquentes',
      items: [
        { q: 'Faut-il occulter les noms des collègues dans une réponse à une demande d\'accès ?', a: 'Quand leur communication porterait atteinte à leurs droits, oui : c\'est la limite de l\'article 15.4 du RGPD. Selon les lignes directrices 01/2022 du CEPD, cette limite ne justifie pas de refuser toute la réponse : on retire ce qui concerne les autres et on communique le reste.' },
        { q: 'Un nom revient sur 30 pages : faut-il le sélectionner partout ?', a: 'Non. Un passage sélectionné est occulté partout où il apparaît dans le document, sur toutes les pages et quelle que soit la casse.' },
        { q: 'Le document est-il envoyé à un serveur ?', a: 'Non. Il est lu et occulté dans votre navigateur. Seul le modèle de détection est téléchargé, une fois, depuis Hugging Face. Vous pouvez le vérifier dans l\'onglet Réseau des outils de développement du navigateur.' },
        { q: 'Rature traite-t-il les emails et les fichiers Word ?', a: 'Il traite les PDF. Enregistrez les emails en PDF depuis votre messagerie (Imprimer, puis Enregistrer au format PDF), de même pour les fichiers Word, puis déposez le fichier.' },
        { q: 'Et les documents scannés ?', a: 'Rature lit le texte des PDF, pas le texte contenu dans une image. Un scan sans couche de texte ne peut pas encore être analysé.' },
      ],
    },
  },
  en: {
    title: 'GDPR access request: redact third-party data in a PDF | Rature',
    description: 'Answer an access request without exposing others: names, emails and numbers of third parties are found, then removed from the PDF, in your browser. Free, nothing is uploaded.',
    breadcrumb: 'Redact third-party data',
    heading: 'Redact third-party data',
    subheading: 'before answering an access request',
    lead: 'Drop the PDF to disclose (exported emails, HR file, meeting notes): Rature finds names, emails, phone numbers and IDs, you keep the requester\'s data and remove everyone else\'s. The redacted text is deleted from the file, and the document never leaves your computer.',
    why: {
      title: 'The requester\'s data, not everyone else\'s',
      paragraphs: [
        'The right to obtain a copy of one\'s data must not adversely affect the rights and freedoms of others (GDPR Article 15(4)). An email, meeting notes or an HR file almost always mention colleagues, customers or relatives: their data has to be redacted before sending.',
        'The answer is due within one month, extendable by two months when requests are complex or numerous (Article 12(3)). Redacting by hand, page by page, takes a good part of that time.',
        'The document is processed in the browser: no provider receives it, so there is no new processor to assess for this step.',
      ],
      link: '[Check that a PDF is really redacted](/en/guides/check-pdf-redaction)',
    },
    steps: {
      title: 'Prepare the answer in 3 steps',
      items: [
        { title: 'Drop the document', text: 'Export the emails or documents to disclose as PDF. The file is read in your browser, nothing is uploaded.' },
        { title: 'Keep the requester\'s data', text: 'Rature highlights names, emails, phone numbers and IDs. Keep the requester\'s readable, add by hand what detection missed.' },
        { title: 'Download the version to disclose', text: 'Third-party data is deleted from the file and replaced with a black box. Metadata (author, software, dates) is stripped by default.' },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        { q: 'Should colleagues\' names be redacted in an answer to an access request?', a: 'When disclosing them would adversely affect their rights, yes: that is the limit set by GDPR Article 15(4). According to EDPB Guidelines 01/2022, this limit does not justify refusing the whole answer: remove what concerns others and disclose the rest.' },
        { q: 'A name appears on 30 pages: do I have to select it everywhere?', a: 'No. A selected passage is redacted everywhere it appears in the document, on every page and whatever the case.' },
        { q: 'Is the document sent to a server?', a: 'No. It is read and redacted in your browser. Only the detection model is downloaded, once, from Hugging Face. You can check this in the Network tab of the browser\'s developer tools.' },
        { q: 'Does Rature handle emails and Word files?', a: 'It handles PDFs. Save the emails as PDF from your mail client (Print, then Save as PDF), and the same for Word files, then drop the file.' },
        { q: 'What about scanned documents?', a: 'Rature reads the text of a PDF, not text inside an image. A scan without a text layer cannot be analysed yet.' },
      ],
    },
  },
};
