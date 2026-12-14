// Tests de src/liens.js : chemin du disque partagé → lien cliquable (étape 0 de l'Espace ARC, 14/12).
// Chemins FICTIFS.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chargerInnovaCare, RACINE } from './charger.js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { construireTout } from '../outils-src/construire.mjs';

const L = chargerInnovaCare().liens;

test('type de chemin : lettre de lecteur, réseau, web, non reconnu', () => {
  assert.equal(L.typeDeChemin('S:\\Recherche\\x.xlsx'), 'lecteur');
  assert.equal(L.typeDeChemin('"S:\\Recherche\\x.xlsx"'), 'lecteur', 'guillemets de « Copier en tant que chemin »');
  assert.equal(L.typeDeChemin('\\\\serveur\\partage\\x'), 'reseau');
  assert.equal(L.typeDeChemin('https://ecrf.exemple.com/connexion'), 'web');
  assert.equal(L.typeDeChemin('Recherche\\x.xlsx'), null);
  assert.equal(L.typeDeChemin(''), null);
  assert.equal(L.typeDeChemin('\\\\serveur'), null, 'nom de serveur seul');
});

test('chemin → adresse file:// : espaces, accents, # et % encodés', () => {
  assert.equal(L.versUrlFichier('s:\\Recherche\\Étude X\\screening #2.xlsx'), 'file:///S:/Recherche/%C3%89tude%20X/screening%20%232.xlsx');
  assert.equal(L.versUrlFichier('\\\\serveur\\partage\\Étude 1\\'), 'file://serveur/partage/%C3%89tude%201/');
  assert.equal(L.versUrlFichier('"S:\\a\\b 100%.docx"'), 'file:///S:/a/b%20100%25.docx');
  assert.equal(L.versUrlFichier('https://ecrf.exemple.com/x'), 'https://ecrf.exemple.com/x');
  assert.equal(L.versUrlFichier('n\'importe quoi'), null);
});

test('lien « ouvrir dans Office » : seulement pour les formats Office', () => {
  assert.equal(L.lienOffice('S:\\a\\b.xlsx'), 'ms-excel:ofe|u|file:///S:/a/b.xlsx');
  assert.equal(L.lienOffice('\\\\srv\\p\\c.DOCX'), 'ms-word:ofe|u|file://srv/p/c.DOCX');
  assert.equal(L.lienOffice('S:\\a\\b.pdf'), null);
  assert.equal(L.lienOffice('S:\\dossier'), null);
  assert.equal(L.extension('S:\\a.b\\dossier'), '');
});

test('Diagnostic : section des liens présente, chemins jamais recopiés dans le compte rendu', () => {
  const html = construireTout()['Diagnostic.html'];
  assert.match(html, /id="chemin-fichier"/);
  assert.match(html, /InnovaCare\.liens = /);
  const source = readFileSync(join(RACINE, 'outils-src/diagnostic.js'), 'utf8');
  const bloc = /function compteRenduLiens\(\) \{([\s\S]*?)\n  \}/.exec(source)[1];
  assert.ok(!/push\([^)]*cheminDe\(/.test(bloc) && !/\+ c\b/.test(bloc), 'le chemin lui-même ne va pas dans le compte rendu');
});
