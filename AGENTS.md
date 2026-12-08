<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Contexte du projet

## Présentation

Ce dépôt contient le portfolio professionnel de Denis Katonzi. Il s'agit d'une application Next.js App Router multilingue, avec les locales `fr`, `en`, `es` et `pt`. Les pages localisées se trouvent sous `src/app/[locale]/`, les textes sous `messages/`, les éléments partagés sous `src/components/`, et les données de présentation sous `src/data/`.

Dépôt GitHub officiel : [Katonzi/mon-portfolio](https://github.com/Katonzi/mon-portfolio).

Technologies principales : Next.js 16, React 19, TypeScript, Tailwind CSS 4 et `next-intl`. Les versions exactes des dépendances sont définies dans `package.json` et `package-lock.json`.

## Consignes de modification

- Conserver les conventions, l'architecture et le style déjà employés dans le projet ; limiter les changements à la demande.
- Toute modification d'un texte visible doit respecter l'internationalisation et mettre à jour les quatre fichiers de langue lorsque le message est partagé.
- Avant de modifier une API ou une convention Next.js, consulter la documentation locale indiquée dans le bloc ci-dessus.
- Ne jamais afficher, recopier dans la documentation, committer ni exposer une clé API ou une autre valeur de `.env.local`.
- Après une modification de code, privilégier les vérifications ciblées, puis `npm run check`, `npm run lint` ou `npm run build` selon la portée du changement.

## Formulaire de contact et Resend

Le formulaire est affiché par `src/components/ContactForm.tsx` et traité côté serveur par `src/actions/contact.ts`. L'action valide les champs, vérifie le téléphone avec `libphonenumber-js`, utilise un champ honeypot contre les robots et envoie le message à l'API Resend par `fetch`. La réponse et les erreurs sont localisées.

La configuration privée est chargée depuis `.env.local`, ignoré par Git. Les noms de variables attendus sont documentés dans `.env.example` : `API_EMAIL`, `CONTACT_TO_EMAIL` et, facultativement, `RESEND_FROM_EMAIL`. L'expéditeur `onboarding@resend.dev` convient aux essais sous les restrictions de Resend ; l'envoi en production exige un domaine d'expédition vérifié et des variables configurées dans l'environnement d'hébergement. Redémarrer le serveur après toute modification des variables locales.

L'intégration a été configurée et l'utilisateur a indiqué que l'envoi fonctionnait. Une clé Resend a auparavant été placée en clair dans `desc.txt` : si cette clé n'a pas déjà été révoquée, recommander sa révocation et son remplacement. Ne jamais inclure la clé ni l'adresse e-mail personnelle du destinataire dans les fichiers de documentation.

Le fichier `desc.txt` présent dans l'espace de travail est à côté du dépôt, et non dans celui-ci. `.gitignore` contient également une règle `desc.txt` pour ignorer toute copie de ce nom ajoutée au dépôt. Cette règle ne permet pas à un dépôt d'ignorer un fichier situé en dehors de sa racine.

## Réseaux sociaux et compétences

Les liens du pied de page sont définis dans `src/data/social.ts`. Le composant `src/components/Footer.tsx` affiche uniquement les liens renseignés et requiert une icône dans `socialIconPaths` pour chaque réseau. GitHub pointe vers `https://github.com/Katonzi` et YouTube vers `https://www.youtube.com/@DenisKatonzi`.

Les technologies présentées sont définies dans `src/data/skills.ts`. Chaque nom doit correspondre exactement à une entrée de `src/data/icons.ts`, qui fournit son pictogramme local. Les compétences de bases de données comprennent MySQL, PostgreSQL, SQLite, SQL Server et Oracle. Les descriptions associées sont dans les quatre fichiers `messages/*.json`. Après tout ajout, lancer `npm run check` pour vérifier la présence des traductions et des icônes.

## Commandes du projet

- `npm run dev` : serveur local de développement.
- `npm run check` : vérification des contenus localisés.
- `npm run lint` : ESLint.
- `npm run build` : compilation de production.
- `npm start` : démarrage de la version déjà compilée.

Pour les étapes d'installation, la configuration de l'environnement et le déploiement, consulter `GUIDE_DEMARRAGE.md`.
