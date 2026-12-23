# Portfolio de Denis Katonzi

Site professionnel multilingue réalisé avec Next.js pour présenter mes projets, mes compétences et mon parcours, ainsi que pour recevoir des demandes via un formulaire de contact.

- Dépôt : [github.com/Katonzi/mon-portfolio](https://github.com/Katonzi/mon-portfolio)
- Langues : français, anglais, espagnol et portugais.
- Réseaux : [GitHub](https://github.com/Katonzi), [YouTube](https://www.youtube.com/@DenisKatonzi), [X @Denis_Katonzi](https://x.com/Denis_Katonzi) et [X @katonzi34703](https://x.com/katonzi34703).
- Compétences de bases de données : MySQL, PostgreSQL, SQLite, SQL Server et Oracle.

## Technologies

Next.js 16, React 19, TypeScript, Tailwind CSS 4 et `next-intl`. Le formulaire de contact utilise Resend pour l'envoi des e-mails.

## Démarrage rapide

Prérequis : Node.js 20.9 ou version ultérieure et npm.

```bash
git clone https://github.com/Katonzi/mon-portfolio.git
cd mon-portfolio
npm install
npm run dev
```

Ouvrir ensuite l'adresse indiquée par Next.js, généralement [http://localhost:3000](http://localhost:3000).

## Formulaire de contact

Créer `.env.local` à partir de `.env.example`, puis définir `API_EMAIL`, `CONTACT_TO_EMAIL` et, si nécessaire, `RESEND_FROM_EMAIL`. Ne jamais committer ni publier les secrets. Pour la production, configurer ces variables dans l'hébergeur et utiliser un domaine d'envoi vérifié dans Resend. Redémarrer le serveur après toute modification locale des variables.

## Vérification et production

```bash
npm run check
npm run lint
npm run build
npm start
```

Pour les instructions détaillées d'installation, de configuration et de déploiement, consulter [GUIDE_DEMARRAGE.md](GUIDE_DEMARRAGE.md).



## CONFIGURATION D'UN NOUVEAU PROJET Next.js

Les commandes ci-dessous permettent d'initialiser un nouveau projet Next.js (App Router, TypeScript, Tailwind CSS et ESLint) puis de lancer l'environnement local selon votre système d'exploitation.

### Prérequis

- **Node.js** (LTS recommandé, compatible avec Next.js 16) et **npm**
- **Git**

### LUNIX (Bash / Zsh)

```bash
# 1. Vérifier les versions installées
node -v && npm -v && git -v

# 2. Créer le projet
npx create-next-app@latest mon-projet-nextjs \
  --ts --tailwind --eslint --app --src-dir --import-alias "@/*"

# 3. Aller dans le dossier et préparer l'environnement local
cd mon-projet-nextjs
cp .env.example .env.local 2>/dev/null || true

# 4. Vérifier et démarrer le serveur de développement
npm run lint
npm run dev
```

### WINDOWS (Powershell)
# 1. Vérifier les versions installées
node -v; npm -v; git -v

### 2. Créer le projet
npx create-next-app@latest mon-projet-nextjs `
  --ts --tailwind --eslint --app --src-dir --import-alias "@/*"

### 3. Aller dans le dossier et préparer l'environnement local
Set-Location mon-projet-nextjs
if (Test-Path .env.example) { Copy-Item .env.example .env.local }

### 4. Vérifier et démarrer le serveur de développement
npm run lint
npm run dev


# MACOS (Terminal / Zsh)

### 1. Vérifier les versions installées (optionnel : Homebrew pour Node.js)
brew list node >/dev/null 2>&1 || brew install node
node -v && npm -v && git -v

### 2. Créer le projet
npx create-next-app@latest mon-projet-nextjs \
  --ts --tailwind --eslint --app --src-dir --import-alias "@/*"

### 3. Aller dans le dossier et préparer l'environnement local
cd mon-projet-nextjs
[ -f .env.example ] && cp .env.example .env.local

### 4. Vérifier et démarrer le serveur de développement
npm run lint
npm run dev
