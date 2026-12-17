# ACG Foot en salle – mise en ligne sur Netlify

Tout le monde peut modifier : buts, chrono, noms… Chaque changement apparaît chez les autres en ~2 secondes, et l'onglet Historique dit qui a fait quoi.

## Contenu
- `public/index.html` : l'application
- `netlify/functions/state.mjs` : la petite API qui enregistre le tournoi (Netlify Blobs)
- `netlify.toml`, `package.json` : configuration Netlify

⚠️ Le glisser-déposer sur Netlify Drop ne déploie PAS les fonctions : passe par GitHub (option A) ou par le terminal (option B).

## Option A – GitHub (sans terminal)
1. Crée un dépôt sur github.com (ex. `acg-foot-en-salle`).
2. « Add file » → « Upload files » → glisse le CONTENU de ce dossier (public, netlify, netlify.toml, package.json) → Commit.
3. Sur app.netlify.com : « Add new site » → « Import an existing project » → GitHub → choisis le dépôt → « Deploy ». Les réglages sont lus dans netlify.toml, ne change rien.
4. C'est en ligne : partage le lien .netlify.app.

## Option B – Netlify CLI
```
npm install
npx netlify-cli login
npx netlify-cli init
npx netlify-cli deploy --prod
```

## Utilisation
- À la première ouverture, l'appli demande un prénom (pour l'historique). On peut le changer avec la pastille verte en haut.
- Si deux personnes modifient exactement en même temps, la deuxième reçoit « Quelqu'un a modifié en même temps » : rien n'est écrasé, il suffit de refaire l'action.
