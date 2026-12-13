// =============================================================================
// instance-configuree.mjs — garde-fou des copies du dépôt modèle (phase 6)
// =============================================================================
// Le dépôt InnovaCare sert de « modèle » (bouton « Use this template » de GitHub) pour créer
// l'outil d'une autre spécialité. Une copie contient, au départ, les études et les réglages
// publiés de l'instance d'origine. Tant que la copie n'a pas été configurée (première
// publication avec SES réglages, dont « Publication › Dépôt GitHub »), il ne faut ni mettre ces
// données en ligne sous sa propre adresse, ni envoyer la newsletter.
//
// Règle : on continue seulement si publication.depot (site/donnees/parametres.json) désigne le
// dépôt où GitHub Actions tourne (variable GITHUB_REPOSITORY). Sinon, on s'arrête proprement.
//
// Lancé par .github/workflows/pages.yml et newsletter.yml, jamais par le porteur :
//   node outils-src/instance-configuree.mjs   → écrit « configuree=true » ou « false » pour GitHub
// =============================================================================
import { readFileSync, appendFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');

/** { configuree, message } : la copie est-elle configurée pour le dépôt « depot » ? */
export function verdict(parametres, depot) {
  const attendu = String(((parametres || {}).publication || {}).depot || '').trim();
  const ici = String(depot || '').trim();
  if (!ici) return { configuree: false, message: 'Dépôt GitHub inconnu (GITHUB_REPOSITORY absent) : rien n\'est fait.' };
  if (!attendu) {
    return { configuree: false, message: 'Instance non configurée : « Publication › Dépôt GitHub » est vide dans les réglages publiés. '
      + 'Faites la première publication avec le Publieur (docs/TUTORIEL_NOUVELLE_SPECIALITE.md, étape 5). Rien n\'est mis en ligne.' };
  }
  if (attendu.toLowerCase() !== ici.toLowerCase()) {
    return { configuree: false, message: 'Copie du dépôt modèle pas encore configurée : les réglages publiés désignent « ' + attendu
      + ' », et non ce dépôt (« ' + ici + ' »). Faites la première publication avec le Publieur (docs/TUTORIEL_NOUVELLE_SPECIALITE.md, étape 5). '
      + 'Rien n\'est mis en ligne.' };
  }
  return { configuree: true, message: 'Instance configurée pour « ' + ici + ' ».' };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  let parametres = null;
  try { parametres = JSON.parse(readFileSync(join(RACINE, 'site/donnees/parametres.json'), 'utf8')); } catch (e) { /* fichier absent ou illisible */ }
  const { configuree, message } = verdict(parametres, process.env.GITHUB_REPOSITORY);
  // Avertissement visible dans le résumé de l'exécution GitHub Actions ; jamais d'échec (croix rouge).
  console.log((configuree ? '' : '::warning::') + message);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, 'configuree=' + configuree + '\n');
}
