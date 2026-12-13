// Tests de la phase 6 : duplication pour une autre spécialité (cahier des charges § 8.2).
// Réglages vierges (outils-src/donnees/parametres-vierge.json), instance FICTIVE « dermatologie »
// de bout en bout (réglages → Excel vierge → étude fictive → export → pages), et garde-fou des
// copies du dépôt modèle (outils-src/instance-configuree.mjs). Aucune donnée réelle.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import ExcelJS from 'exceljs';
import { chargerInnovaCare, lireJson, RACINE } from './charger.js';
import { construireTout } from '../outils-src/construire.mjs';
import { verdict } from '../outils-src/instance-configuree.mjs';

const IC = chargerInnovaCare();
const VIERGE = lireJson('outils-src/donnees/parametres-vierge.json');
const copie = (x) => JSON.parse(JSON.stringify(x));

// Mots propres à la cardiologie ou à l'instance d'origine : interdits dans les réglages vierges.
const CARDIO = /cardi|c(œ|oe)ur|fevg|probnp|nyha|icfe|innovac(œ|oe)ur|cardioscope|chu|nantes/i;

/** Toutes les VALEURS texte d'un objet (les noms de clés techniques ne sont pas affichés). */
function valeursTexte(x, sortie = []) {
  if (typeof x === 'string') sortie.push(x);
  else if (Array.isArray(x)) x.forEach((v) => valeursTexte(v, sortie));
  else if (x && typeof x === 'object') Object.values(x).forEach((v) => valeursTexte(v, sortie));
  return sortie;
}

/** Ce que ferait un collègue dermatologue : réglages vierges complétés (fictifs). */
function reglagesDermatologie() {
  const p = copie(VIERGE);
  p.specialite = { nom: 'Dermatologie', instance: 'InnovaDerm' };
  p.modules.interne = 'eDermatoScope';
  p.poles = [{ id: 'inflammatoire', nom: 'Dermatoses inflammatoires' }, { id: 'onco', nom: 'Onco-dermatologie' }];
  p.groupes_pathologies = [{ id: 'peau', nom: 'Peau', emoji: '🧴' }];
  p.pathologies = [
    { id: 'psoriasis', nom: 'Psoriasis', groupe: 'peau', emoji: '🔴', synonymes: [] },
    { id: 'melanome', nom: 'Mélanome', groupe: 'peau', emoji: '⚫', synonymes: [] },
  ];
  p.vignettes = [{ id: 'plaques', emoji: '🩹', nom: 'Plaques rouges qui démangent', description: 'Sur les coudes, les genoux ou le cuir chevelu', synonymes: [] }];
  p.annuaire = { format_email: 'prenom.nom@hopital-exemple.fr', format_mssante: 'prenom.nom@hopital-exemple.mssante.fr' };
  p.memos.sections = [{ titre: 'Inflammatoire', emoji: '🔹', poles: ['inflammatoire'] }, { titre: 'Onco-dermatologie', emoji: '🔸', poles: ['onco'] }];
  p.publication.depot = 'exemple/InnovaDerm';
  p.publication.url_site = 'https://exemple.github.io/InnovaDerm/';
  p.textes.patient.titre = 'InnovaDerm';
  p.textes.patient.accroche = 'La recherche avance avec vous.';
  p.textes.patient.bandeau = 'Dermatologie';
  p.textes.patient.pied_de_page = ['InnovaDerm — information sur les essais cliniques'];
  p.textes.mentions = p.textes.mentions.map((r) => (r.texte === '[à compléter]' ? Object.assign(r, { texte: 'Dr Exemple, prenom.nom@hopital-exemple.fr' }) : r));
  return p;
}

test('réglages vierges : cohérents, sans aucun terme de cardiologie, dépôt vide, site discret', () => {
  assert.deepEqual(IC.parametres.verifier(VIERGE), []);
  for (const texte of valeursTexte(VIERGE)) assert.ok(!CARDIO.test(texte), 'terme propre à la cardiologie : « ' + texte + ' »');
  assert.equal(VIERGE.publication.depot, '');
  assert.equal(VIERGE.publication.url_site, '');
  assert.equal(VIERGE.publication.site_discret, true);
  assert.equal(VIERGE.publication.contacts_arc, false);
  assert.equal(VIERGE.publication.goatcounter, '');
  assert.deepEqual(VIERGE.pathologies, []);
  assert.deepEqual(VIERGE.vignettes, []);
  assert.deepEqual(VIERGE.filtres.map((f) => f.id), ['age']);
  assert.equal(VIERGE.textes.patient.mascotte_forme, 'rond');
});

test('réglages vierges : non publiables tant que les « [à compléter] » restent', () => {
  const problemes = IC.parametres.verifierPourPublication(VIERGE);
  assert.ok(problemes.length >= 3);
  assert.ok(problemes.some((m) => /^Identité › .*à compléter/.test(m)), 'l\'endroit est indiqué');
  assert.ok(problemes.some((m) => /^Page Mentions › Éditeur/.test(m)));
  // Les réglages actuels du site n'en contiennent pas : rien ne change pour l'instance d'origine.
  assert.deepEqual(IC.parametres.verifierPourPublication(lireJson('site/donnees/parametres.json')), []);
});

test('réglages vierges : intégrés à l\'outil Paramètres, avec les deux boutons', () => {
  const html = construireTout()['Parametres.html'];
  const bloc = /<script type="application\/json" id="donnees-parametres-vierge">\n([\s\S]*?)<\/script>/.exec(html);
  assert.ok(bloc, 'bloc de données présent');
  assert.deepEqual(JSON.parse(bloc[1]), VIERGE);
  assert.match(html, /id="bouton-vierge"/);
  assert.match(html, /id="bouton-excel-vierge"/);
});

test('instance fictive « dermatologie » de bout en bout : réglages → Excel vierge → étude → export → pages', async () => {
  const P = reglagesDermatologie();
  assert.deepEqual(IC.parametres.verifierPourPublication(P), [], 'réglages complétés publiables');

  // 1. Excel vierge (bouton « Créer un Excel vierge ») : onglets des pôles, aucune étude, réglages rangés dedans.
  const vierge = await IC.gabarit.creerClasseur(ExcelJS, P).xlsx.writeBuffer();
  let grilles = await IC.excel.lireClasseur(ExcelJS, vierge);
  for (const pole of P.poles) assert.ok(grilles.some((g) => g.nom === pole.nom), 'onglet ' + pole.nom);
  assert.deepEqual(IC.lecture.lireParametres(grilles).parametres, P);
  const luVierge = IC.lecture.lireGabarit(grilles, P);
  assert.equal(luVierge.etudes.length, 0);
  assert.equal(luVierge.annuaire.length, 0);
  assert.deepEqual(luVierge.anomalies, []);

  // 2. Un ARC saisit une étude fictive et une personne (simulé : contenu écrit dans le gabarit).
  const etude = {
    nom: 'DERMA-FICTIVE', statut: 'ouvert', phase: 'III', thematique: 'psoriasis modéré à sévère', pathologie_1: 'Psoriasis',
    intervention: 'molécule X vs placebo', inclusion_1: 'Âge ≥ 18 ans', investigateur: 'Jeanne EXEMPLE', arc_1: 'Paul FICTIF',
    phrase_patient: 'Une étude pour tester un nouveau traitement du psoriasis.', vignette_1: 'Plaques rouges qui démangent',
    age_min: 18, afficher_ecardioscope: 'oui', afficher_innovaction: 'oui', afficher_innovacteur: 'oui',
  };
  const annuaire = [
    { prenom: 'Jeanne', nom: 'EXEMPLE', fonction: 'investigateur', mssante_verifiee: 'oui', nom_affiche: 'Jeanne EXEMPLE' },
    { prenom: 'Paul', nom: 'FICTIF', fonction: 'ARC', email: 'paul.fictif@hopital-exemple.fr', nom_affiche: 'Paul FICTIF' },
  ];
  const rempli = await IC.gabarit.creerClasseur(ExcelJS, P, { fichesParPole: { inflammatoire: [{ valeurs: etude }] }, annuaire }).xlsx.writeBuffer();
  grilles = await IC.excel.lireClasseur(ExcelJS, rempli);
  const lu = IC.lecture.lireGabarit(grilles, P);
  assert.equal(lu.etudes.length, 1);
  assert.equal(lu.etudes[0].valeurs.phrase_patient, etude.phrase_patient, 'phrase patient mot pour mot');

  // 3. Publieur : contrôles sans blocage, export public sans contenu interne.
  assert.deepEqual(IC.publication.controler(lu, P).filter((c) => c.gravite === 'bloquant'), []);
  const contenu = IC.exportPublic.exporter(lu, P, new Date('2026-12-13T10:00:00Z'));
  assert.deepEqual(IC.exportPublic.verifierContenu(contenu, P), []);
  assert.equal(contenu.protocoles.length, 1);

  // 4. Pages publiques fabriquées avec ces réglages : rien de la cardiologie ne vient du code.
  const pourPatients = IC.public.preparer(contenu, P, 'patient');
  assert.equal(pourPatients.length, 1);
  assert.deepEqual(IC.public.vignettes(pourPatients, P).map((v) => v.nom), ['Plaques rouges qui démangent']);
  const questions = IC.public.questionsPatient(P);
  const memo = IC.memos.construire(IC.public.preparer(contenu, P), P, { avecDect: false });
  const sorties = [JSON.stringify(questions), IC.memos.versMarkdown(memo), IC.memos.versHtml(memo),
    IC.public.messagePatient(pourPatients[0], P, {}).corps || JSON.stringify(IC.public.messagePatient(pourPatients[0], P, {}))];
  for (const s of sorties) assert.ok(!CARDIO.test(s), 'terme de cardiologie dans une page : ' + s.slice(0, 200));
  assert.match(IC.memos.versMarkdown(memo), /DERMA-FICTIVE/);
});

test('code des pages et de l\'Excel : aucun texte par défaut propre à la cardiologie', () => {
  // Textes affichés quand un réglage est vide (règle 5) : schéma (aides de l'Excel) et page patients.
  const aides = IC.schema.champsFiche(copie(VIERGE)).flatMap((c) => [c.libelle, c.aide || '', String(c.exemple === undefined ? '' : c.exemple)]);
  for (const a of aides) assert.ok(!CARDIO.test(a), 'aide ou exemple de l\'Excel : « ' + a + ' »');
  const patients = readFileSync(join(RACINE, 'site/js/innovacteur.js'), 'utf8');
  for (const m of patients.matchAll(/\|\|\s*'([^']*)'/g)) assert.ok(!CARDIO.test(m[1]), 'texte par défaut : « ' + m[1] + ' »');
});

test('garde-fou des copies du modèle : mise en ligne seulement si les réglages désignent CE dépôt', () => {
  const avec = (depot) => ({ publication: { depot } });
  assert.equal(verdict(avec('exemple/InnovaDerm'), 'exemple/InnovaDerm').configuree, true);
  assert.equal(verdict(avec('Exemple/innovaderm'), 'exemple/InnovaDerm').configuree, true, 'majuscules indifférentes');
  const copieNonConfiguree = verdict(avec('david-stevant/InnovaCare'), 'exemple/InnovaDerm');
  assert.equal(copieNonConfiguree.configuree, false);
  assert.match(copieNonConfiguree.message, /première publication/);
  assert.equal(verdict(avec(''), 'exemple/InnovaDerm').configuree, false);
  assert.equal(verdict(null, 'exemple/InnovaDerm').configuree, false);
  assert.equal(verdict(avec('exemple/InnovaDerm'), '').configuree, false);
  // Le dépôt d'origine reste configuré : son site continue d'être mis en ligne.
  const depotSite = lireJson('site/donnees/parametres.json').publication.depot;
  assert.equal(verdict(lireJson('site/donnees/parametres.json'), depotSite).configuree, true);
});

test('workflows : mise en ligne et newsletter conditionnées au garde-fou', () => {
  const pages = readFileSync(join(RACINE, '.github/workflows/pages.yml'), 'utf8');
  assert.match(pages, /node outils-src\/instance-configuree\.mjs/);
  assert.equal((pages.match(/if: steps\.instance\.outputs\.configuree == 'true'/g) || []).length, 3, 'les trois étapes de mise en ligne');
  const lettre = readFileSync(join(RACINE, '.github/workflows/newsletter.yml'), 'utf8');
  assert.match(lettre, /node outils-src\/instance-configuree\.mjs/);
  assert.equal((lettre.match(/if: steps\.instance\.outputs\.configuree == 'true'/g) || []).length, 2, 'ticket et historique');
});
