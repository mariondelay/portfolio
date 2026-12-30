/* ------------------------------------------------------------------
   TON ADRESSE E-MAIL
   Change-la ici : elle change dans la section Contact et le formulaire.
   ------------------------------------------------------------------ */
const ADRESSE_EMAIL = "contact@mariondelay.ch";

/* ------------------------------------------------------------------
   LE FORMULAIRE DE CONTACT
   Colle ta clé Web3Forms entre les guillemets pour recevoir les messages
   par e-mail. Tant que c'est vide, le bouton ouvre la messagerie du visiteur.
   ------------------------------------------------------------------ */
const CLE_FORMULAIRE = "f916e3a5-335c-47de-bce1-427a8f4c46bc";

/* ------------------------------------------------------------------
   LA PHRASE QUI S'ALLUME SOUS L'ACCUEIL
   Remplace le texte entre les guillemets par ta phrase.
   ------------------------------------------------------------------ */
const PHRASE = "Chaque empreinte est différente. La mienne se dessine à travers mes images, mes idées et mes créations.";

/* ------------------------------------------------------------------
   LA TYPOGRAPHIE ET LA MISE EN PAGE
   Typographie  : "archivo", "montserrat", "outfit", "syne" ou "fraunces"
   Mise en page : "actuelle", "magazine", "centree" ou "blocs"
   ------------------------------------------------------------------ */
const TYPOGRAPHIE = "archivo";
const MISE_EN_PAGE = "actuelle";
document.documentElement.dataset.police = TYPOGRAPHIE;
document.documentElement.dataset.page = MISE_EN_PAGE;
