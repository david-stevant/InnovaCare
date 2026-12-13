# InnovaCare

Outils **gratuits** pour faciliter le recrutement dans les protocoles de recherche clinique d'un service
hospitalier, à partir d'**un seul Excel** rempli par les attachés de recherche clinique (ARC).
Instance d'origine : cardiologie, « InnovaCoeur ».

| Outil | Pour qui | Où il tourne |
| --- | --- | --- |
| Outil interne (screening, catalogue, mémos) | médecins du service | fichier HTML local, à côté de l'Excel |
| Publieur, Paramètres | porteur du projet | fichiers HTML locaux |
| Page patients (InnovActeur) | patients, sur smartphone | site public (GitHub Pages) |
| Page professionnels (InnovAction) | médecins libéraux | site public (GitHub Pages) |
| Mémos, brouillon de newsletter du lundi | médecins du service | site public, ticket GitHub |

## Principes

- **Aucune donnée de patient** n'est transmise, stockée ni mise en cache. Pas de cookie.
- **Ce dépôt est public** : l'Excel des études n'y est jamais. Le Publieur n'envoie que les champs
  publics, et des tests automatiques le vérifient à chaque modification.
- **Rien n'est propre à une spécialité dans le code** : pôles, pathologies, filtres, textes et couleurs
  sont des réglages, rangés dans l'Excel.
- **Aucune installation, aucun serveur** : les outils locaux s'ouvrent par double-clic dans Edge ou
  Chrome.

## Créer l'outil d'une autre spécialité

Ce dépôt est un **modèle** : bouton « Use this template », puis suivre
[docs/TUTORIEL_NOUVELLE_SPECIALITE.md](docs/TUTORIEL_NOUVELLE_SPECIALITE.md) (6 étapes, une demi-journée,
sans code).

## Documentation

- [Guide du porteur du projet](docs/GUIDE_PORTEUR.md) : tous les gestes courants, clic par clic.
- [Cahier des charges](docs/CAHIER_DES_CHARGES.md) et [journal des modifications](docs/CHANGELOG.md).
- Développement : sources dans `src/` et `outils-src/`, outils assemblés dans `outils/`
  (`npm run construire`), tests avec `npm test`.
