# FIGHT CONNECT — site de pré-lancement

Landing page one-page (HTML/CSS/JS, sans dépendance) : annonce du lancement, questionnaire d'étude de marché et liste d'attente.

## Contenu
- `index.html` : le site complet (styles et scripts inclus).
- `google-apps-script.gs` : script à coller dans Google Sheets pour centraliser les réponses.

## Lancer en local
Ouvre le dossier dans VS Code, installe l'extension recommandée **Live Server**, puis clic droit sur `index.html` > « Open with Live Server ».

## Configuration
En haut du `<script>` de `index.html`, objet `CONFIG` :
- `LAUNCH_DATE` : date du lancement (compte à rebours)
- `WAITLIST_GOAL` : objectif d'inscrits (100)
- `ENDPOINT` : URL de l'Apps Script (vide = stockage local uniquement)
- `INSTAGRAM_URL`, `INSTAGRAM_HANDLE`, `TIKTOK_URL`

## Collecte des réponses (Google Sheets)
1. Crée un Google Sheet > Extensions > Apps Script > colle `google-apps-script.gs`.
2. Déployer > Nouveau déploiement > Application Web (Exécuter en tant que : Moi · Accès : Tout le monde).
3. Colle l'URL `/exec` dans `CONFIG.ENDPOINT`.

Onglet « Réponses » = une ligne par inscrit (export CSV via Fichier > Télécharger). Onglet « KPI » = inscriptions / objectif, besoin confirmé (% Oui), intérêt moyen.

## Espace admin
Ajoute `#admin` à l'URL : KPI + export CSV des réponses enregistrées dans le navigateur.

## Avant la mise en ligne
- Compléter les champs entre crochets des mentions légales et de la politique de confidentialité.
- Héberger le site (Netlify, Vercel, GitHub Pages…).
# Site-Vitrine-FightConnect
