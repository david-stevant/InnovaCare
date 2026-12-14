# À faire par le porteur du projet

Liste des tâches en attente de votre côté, tenue à jour à chaque étape. Presque tout se fait dans
l'**outil Paramètres**, puis « Enregistrer dans l'Excel », puis **Publieur** → « Publier » (guide, § 6).

> Avant tout : retélécharger `Parametres.html` depuis le dossier `outils` de GitHub
> (bouton « Download raw file ») après chaque fusion qui le signale.

## En attente

- [ ] **Test des liens (Espace ARC, étape 0)**, après fusion : retélécharger `Diagnostic.html`, l'ouvrir
      **sur un poste du service** dans le navigateur habituel, faire la section 4 (avec un fichier **sans donnée
      patient**), puis copier le compte rendu (section 5) dans la conversation.
- [ ] **Mots de passe des sites fournisseurs** (aujourd'hui dans un Excel ordinaire) :
      - en attendant mieux, chiffrer ce fichier avec un mot de passe : Excel → Fichier → Informations →
        Protéger le classeur → **Chiffrer avec mot de passe** ;
      - le ranger dans un dossier accessible aux seuls ARC ;
      - demander à la DSI une solution validée (gestionnaire de mots de passe) `[à confirmer avec la DSI]`.
      Ce fichier n'entrera jamais dans InnovaCoeur.
- [ ] Relire `docs/TUTORIEL_NOUVELLE_SPECIALITE.md`.
- [ ] **Annuaire** : vider ou supprimer les lignes en double (Dr PLESSIS, Dr JACOBI), puis, une fois les
      corrections faites, **supprimer l'onglet « Rapport de migration »**.
- [ ] **Grosse vérification de l'Excel** : outil interne → Catalogue → vue Tableau, statut « Tous », case
      « inclure les études non affichées » ; onglet Mémos → « À compléter dans l'Excel » (désormais aussi
      les études sans « Intervention vs comparateur ») ; Publieur → avertissements ; newsletter → Contrôles.

- [ ] **Newsletter** (après fusion de la phase 5.2) : bouton « Watch » du dépôt pour recevoir l'e-mail ;
      puis l'essayer : Actions → « Brouillon de newsletter » → « Run workflow » (guide, § 14).

- [ ] **« Mettre en avant »** : il est désormais publié (décision du 23/11) ; republier pour qu'il soit
      pris en compte (newsletter du lundi, ordre des mémos).

- [ ] **FEVG côté patient en %** (après fusion de la phase 4.2) : Paramètres → « Filtres d'éligibilité et
      traitements » → FEVG → « Réponse du patient (filtres à bornes) » = **« nombre + « Je ne sais pas » »**.
      Vérifier aussi l'aide affichée sous la question (aujourd'hui « valeur FEVG > 40% sur votre dernière
      échographie »), qui ne correspond plus à une saisie en %.
- [ ] **Vérifier les adresses MSSanté** des investigateurs dans l'annuaire santé ; une adresse qui ne suit
      pas le format prenom.nom@… se saisit dans la colonne « MSSanté » de l'Annuaire.
- [ ] Dans l'Excel, pour chaque étude affichée aux patients : **phrase patient**, **détails pratiques**
      et au moins une **vignette patient**.
- [ ] Pathologies « Endocardite », « CMI », « CMD » : vérifier noms et groupes.
- [ ] Avant de rendre le site non discret : avis de la DRCI, information du DPO.

## Fait

- [x] Dépôt modèle : « Template repository » coché (vérifié le 14/12).

- [x] Libellés des entrées de l'accueil (« Je suis cardiologue libéral », « … médecin/ARC du service »).
- [x] Mesure d'audience : code GoatCounter saisi, rubrique « Mesure d'audience » des Mentions mise à jour.

- [x] Bulles de la mascotte personnalisées (vues en ligne le 23/11).

- [x] Questions patients PM / DAI et hospitalisation, libellé IEC / ARA2.
- [x] Publication des e-mails des ARC activée (22/11).
- [x] Message d'adressage aux libéraux, avertissement de la page des médecins (22/11).
- [x] Mentions (22/11).
