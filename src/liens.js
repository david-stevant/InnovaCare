// =============================================================================
// liens.js — transformer un chemin du disque partagé en lien cliquable
// =============================================================================
// Sert à l'outil Diagnostic (étape 0 de l'Espace ARC, 14/12) et servira à l'outil interne.
// Un chemin Windows s'écrit de deux façons :
//   avec une lettre de lecteur : S:\Recherche\Etude X\protocole.pdf
//   avec le nom du serveur (UNC) : \\serveur\partage\Etude X\protocole.pdf
// Le navigateur, lui, attend une adresse « file:// » avec des « / » et sans espace brut.
// Rien n'est lu ni envoyé : ce ne sont que des transformations de texte.
// =============================================================================
(function (racine) {
  'use strict';
  const InnovaCare = racine.InnovaCare || (racine.InnovaCare = {});

  /** Nettoie un chemin collé : espaces autour, guillemets ajoutés par « Copier en tant que chemin ». */
  function nettoyer(chemin) {
    return String(chemin === null || chemin === undefined ? '' : chemin).trim().replace(/^"(.*)"$/, '$1').trim();
  }

  /** 'lecteur' (S:\…), 'reseau' (\\serveur\…), 'web' (https://…) ou null si non reconnu. */
  function typeDeChemin(chemin) {
    const c = nettoyer(chemin);
    if (/^[a-z]:[\\/]/i.test(c)) return 'lecteur';
    if (/^(\\\\|\/\/)[^\\/]+[\\/][^\\/]+/.test(c)) return 'reseau';
    if (/^https?:\/\/\S+$/i.test(c)) return 'web';
    return null;
  }

  /** Chemin Windows → adresse file:// (chaque morceau encodé : espaces, accents, #, %). */
  function versUrlFichier(chemin) {
    const c = nettoyer(chemin);
    const type = typeDeChemin(c);
    const encoder = (morceaux) => morceaux.filter((m) => m !== '').map(encodeURIComponent).join('/');
    if (type === 'lecteur') {
      const morceaux = c.slice(3).split(/[\\/]/);
      return 'file:///' + c[0].toUpperCase() + ':/' + encoder(morceaux) + (/[\\/]$/.test(c) ? '/' : '');
    }
    if (type === 'reseau') {
      const morceaux = c.replace(/^(\\\\|\/\/)/, '').split(/[\\/]/);
      return 'file://' + encoder(morceaux) + (/[\\/]$/.test(c) ? '/' : '');
    }
    if (type === 'web') return c;
    return null;
  }

  /** Extension en minuscules (« xlsx »), ou '' pour un dossier ou un nom sans extension. */
  function extension(chemin) {
    const dernier = nettoyer(chemin).split(/[\\/]/).pop() || '';
    const m = /\.([a-z0-9]{1,5})$/i.exec(dernier);
    return m ? m[1].toLowerCase() : '';
  }

  // Application Office associée à chaque extension (protocole « ms-excel: », « ms-word: »…).
  const OFFICE = { xlsx: 'ms-excel', xlsm: 'ms-excel', xls: 'ms-excel', csv: 'ms-excel', docx: 'ms-word', doc: 'ms-word', pptx: 'ms-powerpoint', ppt: 'ms-powerpoint' };

  /**
   * Lien qui demande à Office d'ouvrir le fichier lui-même (« ms-excel:ofe|u|adresse »), au lieu de
   * laisser le navigateur le télécharger. null si l'extension n'est pas un format Office.
   */
  function lienOffice(chemin) {
    const appli = OFFICE[extension(chemin)];
    const url = versUrlFichier(chemin);
    return appli && url ? appli + ':ofe|u|' + url : null;
  }

  InnovaCare.liens = { nettoyer, typeDeChemin, versUrlFichier, extension, lienOffice };
})(typeof globalThis !== 'undefined' ? globalThis : this);
