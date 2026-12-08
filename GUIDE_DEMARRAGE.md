# Guide de démarrage du portfolio

Ce guide décrit comment récupérer le projet, installer ses dépendances, configurer le formulaire de contact et lancer l'application en développement ou en production.

## Prérequis

- Node.js 20.9 ou une version ultérieure compatible avec Next.js 16.
- npm, installé avec Node.js.
- Git pour cloner le dépôt. Une archive ZIP est également disponible sur la page GitHub du projet.

## Récupérer le projet

Depuis un terminal, cloner le dépôt GitHub officiel :

```bash
git clone https://github.com/Katonzi/mon-portfolio.git
cd mon-portfolio
```

Pour télécharger une archive ZIP, utiliser la page [GitHub du projet](https://github.com/Katonzi/mon-portfolio), choisir **Code**, puis **Download ZIP**. Extraire l'archive et ouvrir un terminal dans le dossier qui contient `package.json`.

## Installer les dépendances

À la racine du projet, exécuter :

```bash
npm install
```

## Configurer les variables locales

Le formulaire de contact envoie les messages avec Resend. Créer `.env.local` à partir de `.env.example` si le fichier n'existe pas déjà.

Sous PowerShell :

```powershell
Copy-Item .env.example .env.local
```

Sous macOS ou Linux :

```bash
cp .env.example .env.local
```

Renseigner ensuite les variables suivantes dans `.env.local` :

```dotenv
API_EMAIL=remplacer_par_la_cle_API_Resend
CONTACT_TO_EMAIL=adresse_de_reception@example.com
RESEND_FROM_EMAIL="Portfolio <onboarding@resend.dev>"
```

`API_EMAIL` est un secret serveur : ne pas le préfixer avec `NEXT_PUBLIC_`, ne pas le transmettre dans le code client, ne pas le committer et ne pas le publier dans un document. `.env.local` est ignoré par Git. Ne jamais remplacer un fichier `.env.local` existant sans en préserver les valeurs privées.

`onboarding@resend.dev` est prévu pour les essais et peut être limité aux destinataires autorisés par Resend. Pour la production, vérifier un domaine d'envoi dans Resend puis utiliser une adresse de ce domaine comme `RESEND_FROM_EMAIL`. Configurer aussi les variables dans les paramètres de l'environnement d'hébergement ; ne pas y déployer le fichier `.env.local`.

Après toute modification des variables locales, arrêter puis redémarrer le serveur de développement.

## Lancer en développement

```bash
npm run dev
```

Ouvrir l'adresse affichée dans le terminal, généralement [http://localhost:3000](http://localhost:3000). Si ce port est occupé, Next.js peut en choisir un autre.

Les pages sont localisées sous `/fr`, `/en`, `/es` et `/pt`. Le formulaire se trouve sous `/fr/contact` pour la version française.

Le pied de page contient les liens vers [GitHub](https://github.com/Katonzi) et [YouTube](https://www.youtube.com/@DenisKatonzi). Les compétences présentées incluent notamment MySQL, PostgreSQL, SQLite, SQL Server et Oracle.

## Vérifier et compiler

```bash
npm run check
npm run lint
npm run build
```

`npm run check` vérifie les contenus localisés ; `npm run lint` lance ESLint ; `npm run build` produit la version de production.

Pour lancer localement la version compilée :

```bash
npm start
```

## Déploiement

Lors d'un déploiement, définir `API_EMAIL`, `CONTACT_TO_EMAIL` et `RESEND_FROM_EMAIL` dans les variables d'environnement du fournisseur d'hébergement. Utiliser une clé Resend avec les permissions nécessaires et un domaine d'envoi vérifié. Relancer le déploiement après l'ajout ou le changement de ces variables.

Le dépôt comprend une règle `.gitignore` pour `desc.txt`. Le fichier `desc.txt` situé à côté du dossier du projet est hors de la racine Git et n'est pas livré par le déploiement de ce dépôt ; la règle protège toute copie placée à l'intérieur du projet.

## Dépannage du formulaire

- Vérifier que les trois variables sont définies dans l'environnement utilisé par le serveur.
- Après une modification locale, redémarrer `npm run dev`.
- Vérifier les journaux du serveur et les journaux d'envoi dans le tableau de bord Resend ; le formulaire n'affiche pas la clé API.
- En production, vérifier que le domaine expéditeur est validé et que le destinataire est autorisé par le compte Resend.
- Si une clé a été exposée, la révoquer dans Resend, créer une nouvelle clé et remplacer sa valeur localement ou dans l'hébergeur. Ne jamais envoyer la nouvelle clé dans une conversation.
