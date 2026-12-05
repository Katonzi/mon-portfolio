// Vérifie la cohérence des contenus du site avant qu'ils ne fassent planter quoi que ce soit :
//   - les fichiers de langue ont les mêmes textes, sans texte vide ;
//   - chaque projet, groupe de compétences, service, étape et page du menu a ses textes ;
//   - chaque technologie a son icône (simple avertissement si elle manque).
// Lancer avec : npm run check

import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const errors = new Set();
const warnings = new Set();

// ---------- Petits outils ----------

function tryRead(path) {
  try {
    return readFileSync(join(root, path), "utf8");
  } catch {
    errors.add(`${path} : fichier introuvable`);
    return null;
  }
}

// Aplatit un objet JSON : { a: { b: "x" } } devient { "a.b": "x" }
function flatten(object, prefix = "") {
  const result = {};
  for (const [key, value] of Object.entries(object)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === "object") {
      Object.assign(result, flatten(value, path));
    } else {
      result[path] = value;
    }
  }
  return result;
}

// Toutes les chaînes entre guillemets d'un morceau de texte
function strings(text) {
  return [...text.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
}

// Les chaînes de la première liste [ ... ] qui suit un "="
function listAfterEquals(text) {
  const match = text.match(/=\s*\[([^\]]*)\]/);
  return match ? strings(match[1]) : [];
}

// ---------- 1. Les langues ----------

const routingText = tryRead("src/i18n/routing.ts");
const localesMatch = routingText?.match(/locales:\s*\[([^\]]*)\]/);
const locales = localesMatch ? strings(localesMatch[1]) : [];

if (locales.length === 0) {
  console.log("[ERREUR] Impossible de lire la liste des langues dans src/i18n/routing.ts");
  process.exit(1);
}

const messages = {};
for (const locale of locales) {
  const text = tryRead(`messages/${locale}.json`);
  if (text === null) continue;
  try {
    messages[locale] = flatten(JSON.parse(text));
  } catch (error) {
    errors.add(`messages/${locale}.json : JSON invalide (${error.message})`);
  }
}
const loaded = locales.filter((locale) => messages[locale]);

// Le français définit la structure attendue pour toutes les langues
const referenceLocale = locales.includes("fr") ? "fr" : locales[0];
const referenceMessages = messages[referenceLocale];
if (!referenceMessages) {
  errors.add(`messages/${referenceLocale}.json : référence des traductions indisponible`);
}

const allKeys = new Set(
  referenceMessages
    ? Object.keys(referenceMessages)
    : loaded.flatMap((locale) => Object.keys(messages[locale]))
);

for (const locale of loaded) {
  const localeKeys = new Set(Object.keys(messages[locale]));

  for (const key of allKeys) {
    if (!(key in messages[locale])) {
      errors.add(`messages/${locale}.json : texte manquant "${key}"`);
    }
  }

  if (referenceMessages) {
    for (const key of localeKeys) {
      if (!allKeys.has(key)) {
        errors.add(
          `messages/${locale}.json : texte inattendu "${key}" (absent de la référence française)`
        );
      }
    }
  }

  for (const key of localeKeys) {
    if (String(messages[locale][key]).trim() === "") {
      errors.add(`messages/${locale}.json : texte vide "${key}"`);
    }
  }
}

// Vérifie que des textes attendus existent (dans au moins une langue ;
// les manques dans une seule langue sont déjà signalés ci-dessus)
function requireTexts(label, keys) {
  for (const key of keys) {
    if (!allKeys.has(key)) {
      errors.add(`${label} : texte "${key}" absent de tous les fichiers de langue`);
    }
  }
}

// ---------- 2. Les données du site ----------

const technologies = new Set();

// Projets
const projectsText = tryRead("src/data/projects.ts");
if (projectsText) {
  for (const match of projectsText.matchAll(/slug:\s*"([^"]+)"/g)) {
    const slug = match[1];
    requireTexts(`Projet "${slug}"`, [
      `ProjectsPage.items.${slug}.title`,
      `ProjectsPage.items.${slug}.summary`,
      `ProjectDetail.descriptions.${slug}`,
    ]);
  }
  for (const match of projectsText.matchAll(/technologies:\s*\[([^\]]*)\]/g)) {
    strings(match[1]).forEach((name) => technologies.add(name));
  }
}

// Groupes de compétences
const skillsText = tryRead("src/data/skills.ts");
if (skillsText) {
  for (const match of skillsText.matchAll(/key:\s*"([^"]+)"/g)) {
    const key = match[1];
    requireTexts(`Groupe de compétences "${key}"`, [
      `SkillsPage.groups.${key}.title`,
      `SkillsPage.groups.${key}.description`,
    ]);
  }
  for (const match of skillsText.matchAll(/technologies:\s*\[([^\]]*)\]/g)) {
    strings(match[1]).forEach((name) => technologies.add(name));
  }
}

// Services de l'accueil
const servicesText = tryRead("src/data/services.ts");
if (servicesText) {
  for (const key of listAfterEquals(servicesText)) {
    requireTexts(`Service "${key}"`, [
      `HomeSections.services.items.${key}.title`,
      `HomeSections.services.items.${key}.text`,
    ]);
  }
}

// Étapes de la méthode de travail
const processText = tryRead("src/data/process.ts");
if (processText) {
  for (const key of listAfterEquals(processText)) {
    requireTexts(`Étape "${key}"`, [
      `SkillsProcess.steps.${key}.title`,
      `SkillsProcess.steps.${key}.text`,
    ]);
  }
}

// Pages du menu
const navText = tryRead("src/data/navigation.ts");
if (navText) {
  for (const match of navText.matchAll(/key:\s*"([^"]+)"/g)) {
    requireTexts(`Menu "${match[1]}"`, [`Nav.${match[1]}`]);
  }
}

// ---------- 3. Les icônes (simple avertissement) ----------

let iconsText = null;
try {
  iconsText = readFileSync(join(root, "src/data/icons.ts"), "utf8");
} catch {
  warnings.add("src/data/icons.ts absent : les icônes ne sont pas vérifiées");
}
if (iconsText) {
  const known = new Set(
    [...iconsText.matchAll(/^\s*"([^"]+)"\s*:/gm)].map((match) => match[1])
  );
  for (const name of technologies) {
    if (!known.has(name)) {
      warnings.add(`Icône manquante pour la technologie "${name}" (src/data/icons.ts)`);
    }
  }
}

// ---------- Résultat ----------

console.log(`\nLangues vérifiées : ${locales.join(", ")}\n`);

if (errors.size === 0) {
  console.log("[OK] Aucun problème de contenu.");
} else {
  console.log(`[ERREUR] ${errors.size} problème(s) à corriger :\n`);
  for (const message of errors) console.log(`  - ${message}`);
}

if (warnings.size > 0) {
  console.log(`\n[ATTENTION] ${warnings.size} point(s) à surveiller :\n`);
  for (const message of warnings) console.log(`  - ${message}`);
}

console.log("");
process.exit(errors.size > 0 ? 1 : 0);