# Créer l'outil d'une nouvelle spécialité

Ce tutoriel s'adresse à un médecin **sans formation en informatique** qui veut, pour sa spécialité,
les mêmes outils que l'instance d'origine (cardiologie, « InnovaCoeur ») :
- un outil interne de screening et de mémos pour le service ;
- une page pour les médecins libéraux ;
- une page pour les patients ;
- une newsletter.

Durée visée : **une demi-journée** (cahier des charges § 8.2), sans écrire de code. Coût : nul.

**Ce qu'il vous faut :**
- un compte GitHub gratuit ;
- un ordinateur avec **Edge** ou **Chrome** ;
- un dossier partagé (disque du service) où ranger l'Excel et les outils.

**Les règles à respecter :**
- le dépôt GitHub est **public** : rien de confidentiel n'y va jamais. L'Excel reste sur le disque
  partagé, et le Publieur n'envoie que les champs publics ;
- aucune donnée de patient n'est saisie, stockée ni envoyée par les outils ;
- aucune mention du nom de l'établissement dans les pages (les adresses e-mail restent permises).

---

## Étape 1 — Créer votre dépôt à partir du modèle (5 minutes)

1. Connectez-vous à github.com.
2. Ouvrez le dépôt modèle **InnovaCare** (adresse donnée par son porteur).
3. Cliquez sur le bouton vert **« Use this template »**, puis sur **« Create a new repository »**.
4. Choisissez un nom, par exemple `InnovaDerm`. Laissez « Public » coché (GitHub Pages est gratuit pour
   les dépôts publics), puis cliquez sur **« Create repository »**.

Votre dépôt contient une copie de tout, y compris, pour l'instant, les études et les réglages de
l'instance d'origine. **Ce n'est pas grave : rien n'est mis en ligne chez vous** tant que votre
première publication n'est pas faite (étape 5). Un garde-fou automatique l'empêche.

## Étape 2 — Récupérer les outils (5 minutes)

1. Dans votre dépôt, ouvrez le dossier **`outils`**.
2. Pour chacun de ces trois fichiers, cliquez sur son nom, puis sur le bouton **« Download raw file »**
   (flèche vers le bas, en haut à droite) :
   - `Parametres.html` : les réglages ;
   - `Publieur.html` : la mise à jour du site ;
   - `eCardioScope.html` : l'outil interne. Le nom du fichier reste celui-là, mais le nom affiché dans
     la page sera celui que vous choisirez.
3. Créez sur le disque partagé un dossier, par exemple « InnovaDerm - outils », et déplacez-y ces trois
   fichiers.

## Étape 3 — Régler votre spécialité (1 à 2 heures)

1. Double-cliquez sur `Parametres.html` : il s'ouvre dans le navigateur.
2. Tout en bas, dépliez **« Nouvelle spécialité : partir de zéro »**, puis cliquez sur
   **« 1. Partir de réglages vierges »** et confirmez.

   ![Bloc « Nouvelle spécialité »](images/nouvelle-specialite-1-bloc.png)

3. En haut des rubriques, une liste orange indique **tout ce qui reste « [à compléter] »** et à quel
   endroit. Elle se vide au fur et à mesure.
4. Remplissez les rubriques, dans cet ordre :

   | Rubrique | Quoi | Exemple |
   | --- | --- | --- |
   | **Identité** | spécialité, nom de l'instance, nom de l'outil interne | Dermatologie, InnovaDerm, eDermatoScope |
   | Couleurs et police | facultatif | — |
   | **Pôles** | un onglet Excel par pôle | Dermatoses inflammatoires ; Onco-dermatologie |
   | Groupes de pathologies, **Pathologies** | les boutons de l'outil interne | Psoriasis, Mélanome |
   | **Vignettes patient** | situations où le patient se reconnaît, en mots simples | « Plaques rouges qui démangent » |
   | Filtres d'éligibilité et traitements | « Âge » est déjà là ; ajoutez vos seuils et traitements (en **DCI**, nom commercial entre parenthèses) | — |
   | Listes de valeurs | **formats des e-mails et des adresses MSSanté** de votre établissement | prenom.nom@… |
   | Textes patient, Mascotte | titre, accroche, bandeau, pied de page ; forme de la mascotte | — |
   | Messages types | e-mail du patient, message d'adressage des libéraux | — |
   | Sections des mémos | regroupement des pôles dans les mémos | — |
   | **Publication** | **Dépôt GitHub** (`votre-compte/InnovaDerm`) et **Adresse du site** (`https://votre-compte.github.io/InnovaDerm/`) ; laisser « Site discret » à oui | — |
   | **Page Mentions** | éditeur et contact | — |

   ![Réglages vierges en cours de saisie](images/nouvelle-specialite-2-identite.png)

   Les formats d'adresse servent aussi au contrôle « aucune mention de l'établissement » : remplissez-les.

5. Une **sauvegarde automatique** garde vos saisies dans ce navigateur. Si vous fermez la page, un
   bandeau vous proposera de les reprendre.

## Étape 4 — Créer l'Excel des études (5 minutes)

1. Toujours dans « Nouvelle spécialité », cliquez sur **« 2. Créer un Excel vierge avec ces réglages »**.
   Le bouton refuse tant que la rubrique « Identité » n'est pas remplie.
2. Le fichier `<Instance>_ETUDES.xlsx` (par exemple `InnovaDerm_ETUDES.xlsx`) arrive dans
   « Téléchargements ». **Déplacez-le** dans le dossier des outils, sur le disque partagé.

   ![Excel vierge créé](images/nouvelle-specialite-3-excel.png)

3. Dans la section 1 de l'outil, cliquez sur **« Ouvrir l'Excel »** et choisissez ce fichier.
   La ligne « Réglages affichés : ceux de l'Excel… » confirme que vos réglages sont rangés dedans.

   C'est désormais **le** fichier de travail :
   - les ARC y saisissent les études, une colonne par étude, avec listes déroulantes et messages d'aide ;
   - l'onglet « Annuaire » reçoit les investigateurs et les ARC ;
   - pour changer un réglage plus tard : outil Paramètres → « Ouvrir l'Excel » → modifier →
     **« Enregistrer dans l'Excel »**.

## Étape 5 — Relier le Publieur et faire la première publication (30 minutes)

1. **Créer un jeton GitHub limité à votre dépôt.** Suivez le guide du porteur, § 3 (« Créer le jeton de
   publication ») : jeton « fine-grained », droit « Contents » en lecture et écriture, **uniquement sur
   votre dépôt**.
2. Double-cliquez sur `Publieur.html`, puis **« Choisir l'Excel »** et sélectionnez votre Excel. Le
   Publieur lit dans l'Excel le dépôt où publier : c'est celui de la rubrique « Publication ».
3. Lisez les contrôles :
   - une **ligne rouge bloque** la publication : par exemple un texte encore « [à compléter] », ou une
     mention de l'établissement. Le message dit où corriger ;
   - une ligne orange est un simple avertissement.
4. Cliquez sur **« Publier »** et collez le jeton quand il est demandé (une seule fois). Cette première
   publication **remplace** les études et les réglages de l'instance d'origine par les vôtres.
   S'il n'y a encore aucune étude, ce n'est pas grave : le site affichera « Aucune étude publiée ».

## Étape 6 — Mettre le site en ligne (10 minutes)

1. Sur GitHub, dans votre dépôt : **Settings → Pages → Source : « GitHub Actions »**.
2. Onglet **Actions** → « Site public (GitHub Pages) » → **« Run workflow »**.
3. Une à deux minutes plus tard, ouvrez l'adresse du site, par exemple
   `https://votre-compte.github.io/InnovaDerm/`. Vérifiez l'accueil, la page des médecins, la page des
   patients et les Mentions.
4. **Newsletter** : elle démarre seule le lundi suivant. Cliquez sur **« Watch »** dans votre dépôt pour
   recevoir l'e-mail. Pour l'essayer tout de suite : Actions → « Brouillon de newsletter » →
   « Run workflow ».

Le site reste **discret** (non référencé, bandeau « Version de test ») tant que « Site discret » vaut
oui. Avant de le rendre visible, demandez l'avis de votre DRCI et informez votre DPO.

---

## En cas de problème

| Ce que vous voyez | Ce qu'il faut faire |
| --- | --- |
| Dans GitHub Actions, un avertissement « Copie du dépôt modèle pas encore configurée » | Normal avant l'étape 5. Faites la première publication, en vérifiant la rubrique « Publication › Dépôt GitHub ». |
| Le Publieur bloque sur « texte encore « [à compléter] » » | Outil Paramètres : corrigez l'endroit indiqué, puis « Enregistrer dans l'Excel » et « Recharger » dans le Publieur. |
| « Créer un Excel vierge » refuse | Remplissez d'abord « Identité » (spécialité et nom de l'instance). |
| L'outil interne affiche toujours « eCardioScope » | Vérifiez la rubrique Identité → « Outil interne », puis enregistrez dans l'Excel et rechargez l'outil. |

## Mises à jour du modèle

Quand le dépôt modèle publie une nouvelle version d'un outil, il suffit de retélécharger le fichier
depuis le dossier `outils` du **modèle** et de remplacer l'ancien. Vos réglages et vos études sont dans
votre Excel : ils ne sont pas touchés.

Le guide complet du porteur (`docs/GUIDE_PORTEUR.md`) décrit tous les gestes courants : publier, changer
une liste, gérer l'annuaire, lire les mémos.
