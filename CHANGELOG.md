# Journal des versions

Le numéro de version de l'application est affiché **sous le titre** sur l'écran
d'accueil. Sa source unique est [`version.json`](version.json).

Format : `0.01`, `0.02`, … `0.10`, puis `1.00` à la première version considérée
comme complète.

À chaque publication :

1. Mettre à jour `version` et `date` dans `version.json`.
2. Aligner `SHELL` dans [`sw.js`](sw.js), à la racine (le nom du cache porte
   la version, ce qui purge automatiquement l'ancienne sur les tablettes déjà
   installées).
3. Ajouter une entrée ici.
4. Mettre à jour `GUIDE_CREATION_TUTO.md` si la démarche de création change.

---

## v1.05 — 2026-12-30 — « Si vous bloquez »

Trouvé en regardant le tutoriel à l'écran, pas dans le code.

### Ajouté

- **Une dixième aide de jeu pour *Mage Knight*, « Si vous bloquez ».** Les
  sept questions qu'un joueur solo se pose en cours de partie — « Je n'ai pas
  de Mouvement », « Ma pioche est vide », « Je suis bloqué par les orques » —
  n'existaient que dans l'index. On ne les trouvait qu'en sachant les
  chercher, au milieu de 197 entrées. Elles sont maintenant consultables
  comme une fiche, et restent dans l'index.

### Corrigé

- **« 1 entrées ».** Le compteur d'une fiche d'aide ne s'accordait pas au
  singulier. Même chose pour le compteur d'étapes de l'écran de choix.
- **« 1 à 1 » pour un jeu solo.** *Mage Knight* est le premier jeu de la
  collection qui ne se joue qu'à un effectif. Une carte écrit désormais le
  libellé déclaré par le jeu — « Solo » — au lieu d'une fourchette qui n'en
  est pas une. Nouveau `playersSpan()`, qui s'appuie sur `playerLabel()`.
- **L'index rangeait sous « # » ce qui porte un numéro d'ordre.** « 3 ·
  Forteresse » se cherchait sous le dièse et non sous F ; *Greenwood* avait
  le même défaut avec « 1 — Prophètes de malheur », quinze entrées durant.
  `sortKey()` ignore maintenant un préfixe ordinal **suivi d'un séparateur**,
  point médian et tirets compris. Un nombre sans séparateur reste un nombre :
  « 4 météorites » d'*Expeditions* et les « +1 » de *Bitoku* ne bougent pas.
  Au passage, « Ruines » et « 8 · Ruines » ne font plus qu'une entrée chez
  *Mage Knight*, d'où 197 au lieu de 198.

---

## v1.04 — 2026-12-30 — « Mage Knight »

### Ajouté

- **Neuvième tutoriel : *Mage Knight Ultimate*.** Le scénario solo
  « Première reconnaissance », de la boîte fermée au décompte : 16 chapitres,
  92 étapes, 24 fiches de matériel, 9 aides de jeu et 198 entrées d'index —
  l'index le plus fourni de la collection. 57 découpes rendues depuis le PDF
  des règles. Le jeu a aussi sa **partie guidée** (54 étapes), le deuxième
  après *Greenwood*.
- **Neuf aides de jeu** là où aucun autre jeu n'en a plus de six : le tour et
  le joueur fantôme, l'exploration, les quatorze sites de la côte à la cité,
  le recrutement et les soins, le combat en quatre temps, les dix pouvoirs
  ennemis, la progression, les cartes et le mana, et le décompte solo.

### Corrigé

- **Tout le tutoriel passe au vouvoiement.** Le module arrivait au tutoiement :
  390 pronoms et possessifs, et surtout près de 250 impératifs au singulier.
  Les huit autres jeux vouvoient ; les deux voix dans la même application
  s'entendaient. Conversion complète, accords compris — impératifs
  (`Place` → `Placez`), pronoms accolés (`blesse-la` → `blessez-la`),
  inversions (`as-tu` → `avez-vous`) et élisions (`tu n'as` → `vous n'avez`).
- **Les corps d'étape étaient deux fois trop denses.** Médiane de 163
  caractères contre 81 à 129 pour les autres jeux, et jusqu'à 296. Les 70
  lignes concernées ont été coupées aux frontières de phrase, sans un mot
  changé : 174 lignes deviennent 219 pour exactement les mêmes 28 495
  caractères. Médiane à 136, maximum à 190.
- **La portée du tutoriel était presque vide** : deux lignes couvertes et deux
  écartées, contre une quinzaine ailleurs. Réécrite d'après ce que les
  chapitres et les aides traitent réellement.
- **Les renvois au livret imprimé** portent désormais tous le même préfixe,
  `Livret de règles · …`, pour qu'on les distingue des renvois au PDF fourni
  (`Guide · p. N`).
- **Le tableau des jeux du README** était resté sur des comptes d'avant la V2,
  et *Greenwood* n'y avait jamais été ajouté. Il est recalculé par
  `nominalSteps()`, le compteur que l'application elle-même affiche, et gagne
  la colonne « Partie ». Crédits de *Greenwood* et de *Mage Knight* ajoutés.

### Guide

- **La collection vouvoie** : règle inscrite au §3, avec le détail de ce que
  coûte une conversion après coup. C'est l'écart qui a demandé le plus de
  travail sur ce module, et le guide ne le disait nulle part.
- **La longueur d'une ligne de `body` est chiffrée** : 190 caractères au
  maximum, 110 en médiane, trois à cinq lignes par étape. « Deux lignes à
  l'écran » ne se vérifiait pas.
- **Un `ref` vers un document non fourni** se nomme sans numéro de page,
  plutôt que d'en inventer un.

---

## v1.03 — 2026-12-28 — « Partie guidée »

### Ajouté

- **Un cinquième mode : la partie guidée.** Les quatre autres enseignent,
  révisent ou remontent une table ; celui-ci mène une partie entière, du
  premier geste au décompte final. Il ne réexplique aucune règle : à chaque
  écran, une chose à faire, et on valide quand c'est fait. Le bouton
  n'apparaît que sur les jeux qui en écrivent un.
- ***Greenwood* en a un.** 67 étapes en solo, 60 à plusieurs : les trois
  manches en entier — Crépuscule, Départ, Nuit tour par tour, Aube, Retour —
  puis le décompte et le barème du solo. La mise en place est celle du mode
  « Mise en Place », réutilisée telle quelle : on part de la boîte fermée.
  Dix étapes sont propres au solo, dont l'alimentation et la vidange du
  plateau de l'adversaire imaginaire à chaque Nuit.

### À savoir

Le moteur est linéaire : il ne sait ni boucler ni se brancher. Les Nuits sont
donc écrites en tours numérotés — cinq, six puis sept — et l'écran dit au
départ qu'on saute les tours restants dès qu'on a passé. C'est la seule chose
qu'il ne peut pas deviner : il ne sait pas combien de jetons il vous reste.

---

## v1.02 — 2026-12-28

### Corrigé

- **Le mode solo de *Greenwood* était incomplet.** La procédure du plateau de
  l'adversaire imaginaire — révéler autant de cartes que le numéro de la
  manche au début de chaque Nuit, y poser un jeton d'Énergie, tout défausser
  à la fin — n'existait que dans l'aide de jeu, pas dans les étapes. Un joueur
  solo qui suivait le tutoriel pas à pas montait le second plateau au départ
  et ne s'en servait plus jamais : ses espions n'avaient plus de cible.
  Cinq étapes `only: [1]` la remettent là où elle sert — à l'ouverture de la
  Nuit, au moment de l'espion, à la fin de la Nuit, à la reprise et au rappel.

---

## v1.01 — 2026-12-28 — « Greenwood »

### Ajouté

- **Huitième tutoriel : *Greenwood*** (Feuerland Spiele, Manolis Zachariadis
  et Christos Giannakoulas). 71 étapes en première partie, 14 en mise en
  place, 8 en rappel, 6 à la reprise. Le jeu de base y est déroulé en entier :
  la mise en place des 17 étapes, les cinq temps d'une manche, les quatre
  actions de forêt, le sous-marin et son casse-tête de tuiles, les Menaces et
  le décompte. La variante des clans est expliquée sans être dépliée.
- **Six aides de jeu** : l'enjeu et le décompte avec le barème du solo ; les
  cinq temps d'une manche, effet par effet ; les actions de forêt et les
  règles de pose du sous-marin ; les quinze Menaces, une par une ; les effets
  de Tour des trois manches ; les sept clans, du plus simple au plus corsé.
  121 entrées d'index.
- **Un glossaire qui marche à l'envers.** *Greenwood* se joue en français,
  mais son PDF français n'était pas exploitable : les découpes viennent du
  livret anglais. Le glossaire ne traduit donc pas la boîte du joueur, il
  traduit les illustrations du tutoriel. 86 termes, et le bouton VO permet de
  retrouver dans l'image ce qu'on vient de lire en français.

### Modifié

- `Vo.printedOn` : où le lecteur lit les mots du glossaire. Le bouton VO dit
  désormais « comme sur votre matériel » ou « comme sur les illustrations de
  ce tutoriel », selon le jeu, au lieu de supposer la première réponse.
- Le texte des réglages ne nomme plus trois jeux en dur : il dit que plusieurs
  jeux ont leur matériel — ou leurs illustrations — en anglais.
- `GUIDE_CREATION_TUTO.md` : section « Quand ce sont les images qui sont en
  anglais », et un encadré sur les faux amis d'un seul mot dans un glossaire
  français — `Tour` → `Tower` aurait transformé « votre tour » en « votre
  Tower ».

---

## v1.00 — 2026-09-06 — « V2 sur les sept jeux »

La V2 est déployée partout. Les sept tutoriels disent maintenant **pourquoi**
on joue avant de dire comment, couvrent tout ce qui arrive en partie, et
gardent sous la main de quoi répondre à n'importe quelle question sans rouvrir
le livret. C'est ce qui fait passer l'application en 1.00.

### Ajouté

- **Un `brief` par jeu** : où l'on est, comment on gagne, ce qu'on cherche à
  faire tour après tour, les erreurs qui coûtent la partie, et les premiers
  tours. Ces derniers sortent des livrets et portent la marque « hors livret ».
- **26 aides de jeu au total**, réparties sur les sept jeux :
  - *Nemesis* (6) : l'enjeu, l'index des 25 salles, les objets et les corps,
    les marqueurs et les portes, les moments spéciaux, le résumé du livret.
  - *Tainted Grail* (4) : l'enjeu et la mort, la progression et l'équipement,
    le monde (menhirs, gardiens, groupes), les trois modes.
  - *Rois de la Ruine* (2) : le résumé des règles de la p.44, les modes
    Histoire et Défi modificateur par modificateur.
  - *Expeditions* (4) : l'enjeu et le décompte, le tour et les actions, la
    lecture d'une récompense, les cinq Mechas.
  - *Frosthaven* (2) : la référence rapide de la p.84, les neuf variantes.
  - *Bitoku* (5) : l'ascension de A à H, les cinq régions valeur par valeur,
    les icônes, les Visions et les Chemins, le Tengu en solo.
  - *Oathsworn* (3) : le glossaire complet, les onze effets spéciaux de
    l'annexe II, le mode Action Immédiate.
- **669 entrées d'index** au total, de 69 pour *Rois de la Ruine* à 181 pour
  *Nemesis*. Toutes calculées depuis les aides, le matériel et les variantes.
- **Des règles qui n'étaient nulle part** : les cinq capacités de Mecha
  d'*Expeditions* et ses icônes de récompense ; la progression au crépuscule,
  les gardiens et les trois modes de *Tainted Grail* ; les modes Histoire et
  Défi de *Rois de la Ruine* ; les neuf variantes de *Frosthaven* ; les onze
  effets spéciaux et le mode Action Immédiate d'*Oathsworn*.
- **34 termes de plus au glossaire VO de *Frosthaven***, pour que son index
  se cherche aussi en anglais.

### Modifié

- **`scope.skipped` se limite désormais à trois choses**, sur les sept jeux :
  le texte des cartes, les modes ou contenus scellés que la campagne débloque,
  et l'histoire elle-même. Plus un seul renvoi à une page du livret pour une
  règle qui arrive en partie.
- Le contenu des sept jeux passe en `contentVersion` 2.0.
- `npm run vo` compte aussi les termes des entrées d'index écrites à la main :
  « jamais rencontré » désigne enfin un terme réellement inutilisé.
- `GUIDE_CREATION_TUTO.md` : la volumétrie se cale sur le nombre de pages du
  livret (trois à quatre étapes par page), avec le tableau des sept tutoriels ;
  le nombre d'aides de jeu passe de « 4 à 7 » à « 2 à 6, selon le jeu », avec
  la liste de celles qui reviennent toujours.

---

## v0.24 — 2026-09-06

### Ajouté

- **La bascule VO est dans chaque panneau.** Le bandeau disparaît dès qu'on
  ouvre une fiche, et c'est justement là — l'index des salles ouvert, la boîte
  posée à côté — qu'on a besoin du mot imprimé. Le drapeau est donc dans
  l'en-tête de la fiche matériel, de l'index du matériel, des aides de jeu et
  de l'index alphabétique.
- **Les termes sont surlignés et basculent dans les panneaux**, exactement
  comme dans une étape : terme, effet, piège et note d'une entrée d'aide de
  jeu, nom et note d'un composant, étiquette et effet de chaque variété, terme
  et réponse d'une ligne d'index.
- **L'index se cherche dans les deux langues.** Chaque ligne emporte,
  invisible, les mots que le matériel imprime pour les termes qu'elle emploie
  (`IndexRow.printed`, alimenté par `voPrintedIn`). Taper « surgery » sort
  « Bloc opératoire », « storage » sort « Dépôt », « emergency room » sort
  « Infirmerie ».
- **41 termes de plus au glossaire de *Nemesis*** : les 25 salles, la
  dépressurisation, les objets fabriqués, les outils, les conduits, les états
  de moteur. Les noms de lieux sont ceux du livret anglais, qui ne suivent pas
  le français — l'infirmerie est une « Emergency room », le bloc opératoire une
  « Surgery », le dépôt un « Storage ».

### Modifié

- `npm run vo` compte les termes repérés dans les aides de jeu à part de ceux
  des étapes : un terme « jamais rencontré » désigne maintenant un terme
  réellement inutilisé, et non un terme qui ne sert que dans une fiche.
- `GUIDE_CREATION_TUTO.md` : encadré « Le glossaire VO doit couvrir les aides
  de jeu », et la règle correspondante dans la liste de contrôle.

---

## v0.23 — 2026-09-05 — « V2 : jouer sans le livret »

La V2 change ce qu'un tutoriel promet. Jusqu'ici il apprenait à jouer un
premier tour, puis renvoyait le joueur au manuel pour le reste. Désormais il
couvre **tout ce qui arrive en partie**, dit **pourquoi** on joue, et garde à
portée de main de quoi répondre à n'importe quelle question sans rouvrir le
livret. *Nemesis* est le premier jeu repris ; les six autres suivront.

### Ajouté

- **L'enjeu du jeu, avant les règles** (`Tutorial.brief`). Où on est, comment
  on gagne, ce qu'on cherche à faire tour après tour, les erreurs qui coûtent
  la partie, et par quoi commencer. Le chapitre Briefing s'ouvre là-dessus, et
  le bloc reste consultable pendant la partie.
- **Les aides de jeu** (`Tutorial.aids`), sous un nouveau bouton du bandeau, à
  côté du matériel. Une fiche répond à une question qu'on se pose *pendant* la
  partie : que fait ce lieu, que coûte cette action, que déclenche ce marqueur.
  *Nemesis* en a six — l'enjeu et la victoire, l'index des 25 salles, les objets
  et les corps, les marqueurs et les portes, les moments spéciaux et la fin de
  partie, et le résumé des règles de la dernière page du livret.
- **L'index alphabétique** (bouton A→Z), avec champ de recherche et réglette de
  lettres. Il est **calculé**, pas écrit : `indexEntriesOf()` récolte chaque
  entrée d'aide de jeu, chaque composant et chaque variante de composant, et
  `Tutorial.index` ne sert qu'aux termes qui n'ont de fiche nulle part. Le tri
  ignore accents, articles et numéros d'ordre. 181 entrées pour *Nemesis*.
  Taper sur une ligne ouvre la fiche d'où elle vient.
- **Une marque unique pour ce qui ne vient pas du livret** : un globe, une
  couleur qui ne sert qu'à ça, et le mot « hors livret ». Elle s'applique à une
  étape entière (`step.ext`), à un conseil dans une étape de règle
  (`step.extTip`), à une entrée d'aide de jeu ou à une ligne d'index. Un
  `extSource` dit d'où ça vient. Une règle et un conseil ne se confondent plus.
- **Trois chapitres de plus dans *Nemesis*** : « Agir dans une salle » (fouille,
  action de salle, fabrication, objets de quête, corps lourds, marqueurs,
  portes et conduits), « Les moments spéciaux » (première rencontre, premier
  personnage tué, ouverture de l'hibernation, point de non-retour) et « Sortir
  vivant » (nacelles, hibernation, état des moteurs, coordonnées,
  contamination). Le tutoriel passe de 65 à 91 étapes.

### Modifié

- **Les fiches s'empilent.** Ouvrir la fiche d'un composant depuis l'index du
  matériel ne referme plus l'index : elle se pose dessus, et la refermer rend
  l'index intact, position de défilement comprise. Vrai partout — matériel,
  aides de jeu, index alphabétique.
- **Ce qu'on peut enchaîner dans un tour est écrit noir sur blanc.** Trois
  étapes nouvelles disent qu'on a le droit de faire deux fois la même action,
  qu'on peut n'en faire qu'une et passer, que la manche ne s'arrête pas après
  un tour de table, et donnent les huit actions de base avec leur prix.
- **L'accueil abandonne le bandeau de reprise.** Une partie en cours se signale
  par un bouton rond dans le coin de la vignette du jeu, avec une croix pour
  l'abandonner. Un jeu n'a plus qu'**une seule partie enregistrée**, tous modes
  confondus : en démarrer une autre efface la précédente.
- **`scope.skipped` de *Nemesis* ne renvoie plus au livret.** Il ne reste que
  les modes optionnels, le plateau alternatif et le texte des cartes. L'étape
  « Ce que ce tutoriel n'a pas couvert » est remplacée par « Ce que vous
  emportez à la table ».
- Le rappel des règles de *Nemesis* s'ouvre sur l'enjeu et les quatre bascules
  de la partie.
- `GUIDE_CREATION_TUTO.md` : nouvelle section 10, « L'enjeu, les aides de jeu
  et l'index ». Les sections 6, 7 et 9 sont reprises — un tutoriel couvre
  désormais tout ce qui arrive en partie, et `skipped` se limite à trois sortes
  de choses.

---

## v0.22 — 2026-09-05

### Modifié

- **Le bouton VO écrit les termes comme votre boîte les imprime.** Il ne coupe
  plus le surlignage : il fait basculer les mots. La phrase reste en français,
  seuls les noms du matériel changent de langue — « Défaussez 1 Action card et
  déplacez votre figurine vers une Room adjacente ». C'est ce qu'on veut quand
  la boîte est ouverte sur la table et qu'on cherche la bonne carte des yeux.
  - Le mot bascule **accordé à la phrase** : la majuscule de début de phrase
    est reprise, et le pluriel français donne le pluriel anglais — « les
    Rôdeurs » donne « les Creepers », « les Larves » donne « les Larvae ».
    La règle du « s » se complète de « es » après s, x, z, ch ou sh, et de
    « ies » après une consonne et un y ; un terme déjà au pluriel côté français
    n'est jamais retouché. Les vrais irréguliers se déclarent dans le
    glossaire par `enPlural`.
  - La bulle s'inverse : en mode « sur la boîte », elle rappelle le mot
    français. Rien ne se perd.
  - Le soulignement change avec le sens : pointillé pour « il y a autre chose
    à voir ici », trait plein pour « ce mot-là est déjà celui de votre
    matériel ».
- Le réglage « Termes en anglais » passe de deux à **trois choix** — en
  français, sur la boîte, masqués. Le bouton du bandeau bascule entre les deux
  premiers, d'un seul doigt ; « masqués » reste dans les réglages. Un réglage
  enregistré avant cette version est relu tel quel.

### Outils

- `npm run vo` montre les pluriels que la règle fabrique et ceux que le
  glossaire déclare, pour repérer un « Larvas » avant le joueur.

---

## v0.21 — 2026-09-05

### Ajouté

- **Une face, un symbole, un effet.** Les composants à faces sont détaillés
  face par face, avec l'image du symbole découpée dans le livret — plus de
  « résultat 1, 2, 3 ou 4 » regroupés sur une ligne.
  - *Nemesis*, dé de bruit : six entrées, six symboles. Couloir 1, 2, 3 et 4
    chacun avec son chiffre tel qu'il est gravé, puis Danger et Silence.
  - *Nemesis*, jetons Intrus : les cinq symboles du panneau « Symboles Intrus »
    de la page 6 — Larve, Rôdeur, Adulte, Hybride, Reine — à côté de ce que
    chaque jeton déclenche au tirage.
  - *Rois de la Ruine* : le dé standard, le dé Gardien et le dé Durée, chacun
    avec sa photo.
  - Les deux paires de dés de *Nemesis* ne partagent plus la même photo : le
    noir pour le bruit, le rouge pour l'attaque.
- **Deux listes de types de plus dans *Tainted Grail*.** Les quatre paquets de
  rencontre — vert la nature, gris les hommes, violet le surnaturel, bleu la
  communauté — avec ce que chacun donne en récompense. Et les cinq mots-clés
  d'objet — arme, armure, bouclier, compagnon, relique — dont on ne peut jamais
  utiliser deux du même à la fois, plus le symbole « A » de l'artisanat.

**110 types de matériel décrits**, dont 29 avec leur vignette.

---

## v0.20 — 2026-09-05

### Ajouté

- **La fiche d'un composant devient une aide de jeu.** Beaucoup de matériel se
  présente en plusieurs types qu'un débutant ne distingue pas encore : six
  symboles sur les jetons Exploration de *Nemesis*, cinq jetons de combat dans
  *Oathsworn*, quatorze conditions dans *Frosthaven*. Le livret les décrit une
  fois, page 15 ou en annexe, et le joueur y retourne dix fois par partie.
  - `Component.variants` porte la liste : un libellé, ce que le type fait, sa
    quantité s'il y a lieu, sa couleur de repérage, et sa vignette découpée
    dans le PDF quand reconnaître le symbole à l'œil compte.
  - On tape sur « Jetons Exploration » dans le matériel, et les six effets
    sont là — Silence, Danger, Slime, Feu, Panne, Portes — avec le symbole de
    chacun. Sans quitter l'étape en cours, sans rouvrir le livret.
  - La vignette du composant affiche « 6 types » pour dire qu'il y a quelque
    chose à ouvrir, et la fiche réduit la photo quand elle porte une aide.
  - **97 types décrits sur les sept jeux.** *Nemesis* : jetons Exploration,
    jetons Intrus, faces des deux dés, pions Porte, tuiles Moteur, objectifs,
    couleurs d'objet. *Oathsworn* : jetons de combat et de statut de l'annexe I
    avec leurs neuf symboles, couleurs de Puissance, dés, cartes d'étape,
    soins et blessures, tuiles d'effet. *Frosthaven* : les trois colonnes du
    plateau d'éléments et les quatorze conditions. *Expeditions* : les huit
    catégories de Gloire. *Bitoku*, *Tainted Grail* et *Rois de la Ruine* :
    amulettes, portails, dés, cartes de fin.

### Outils

- **`npm run aids`** liste ce que chaque jeu décrit déjà, avec le nombre de
  vignettes, et signale les composants dont le nom, la quantité ou la note
  annonce plusieurs sortes sans liste écrite.
- `npm run crops` rend maintenant aussi les vignettes des variétés.

---

## v0.19 — 2026-09-05

### Corrigé

- **L'effectif 1 joueur reçoit enfin les règles du solo.** Le filtrage par
  effectif existait depuis la v0.06, mais plusieurs jeux laissaient passer des
  consignes qui n'ont pas de sens seul — un jeton Premier joueur à faire
  tourner, un tour de table, un voisin de gauche — et *Nemesis* allait jusqu'à
  se contredire.
  - *Nemesis* passe de 3 à 16 étapes propres au solo. Le briefing ne parle plus
    de trahison, le sac Intrus donne le compte exact (4 Adultes), les paquets
    de cartes sortent le paquet Objectif Solo/Coop au lieu de le laisser dans
    la boîte — ce que l'étape 11 disait, en contredisant l'étape 16 —, la
    phase Joueur, le déplacement, l'attaque d'Intrus, la fin de manche, la
    reprise et le rappel ont leur version solitaire. Le débriefing ne range
    plus le mode solo parmi ce qui n'est pas couvert : il l'est.
  - *Tainted Grail* : le rappel de la journée ne fait plus jouer « chacun son
    tour » quand on est seul.
  - *Expeditions* : plus de premier joueur à tirer au sort ; en solo, vous et
    l'Automa alternez, et c'est vous qui ouvrez. La reprise le dit aussi.
  - *Oathsworn* : la décision secrète a sa version solo — vous décidez pour la
    Compagnie, sans rien cacher, comme le livret le prévoit. La phase Oathsworn
    et les interruptions se comptent désormais en personnages et non en
    joueurs : c'est exact à quatre comme seul, où un joueur mène les quatre.
  - *Rois de la Ruine* : le coût d'une Pierre de Passage se compte sur les
    personnages en jeu, « seul, vous payez une fois ; à quatre, quatre fois ».

### Outils

- **`npm run players -- [jeu]`** montre ce que chaque effectif voit : le
  nombre d'étapes par mode, les étapes propres au solo, celles qui lui sont
  masquées, et surtout celles qui **parlent des autres joueurs sans porter de
  filtre**. C'est là que se cachaient les « premier joueur » et les « sens
  horaire » d'un tutoriel joué seul. Un signalement n'est pas une faute : chez
  *Bitoku*, l'autre joueur est le Tengu.

---

## v0.18 — 2026-09-05

### Ajouté

- **Un jeu peut porter plusieurs livrets.** Certains éditeurs coupent leurs
  règles en deux livres qui se suivent à la table. Ce n'est pas deux jeux :
  c'est le même, et le tutoriel suit le chapitre dans l'ordre où on le joue.
  - `source.books` déclare les livrets supplémentaires, chacun avec son PDF,
    son dossier d'assets et son propre `pageOffset` — les deux livrets
    d'*Oathsworn* sont paginés à partir de 1, un décalage unique ne pourrait
    pas corriger les deux.
  - Une découpe nomme le sien par `crop.book` ; sans clé, elle vient du livret
    principal, et les six autres jeux n'ont rien à changer.
  - `bookOf(tutorial, crop)` résout le livret, `assetIdsOf(tutorial)` liste ses
    dossiers, et `useManifests()` charge les manifestes ensemble.
  - La pastille d'une découpe pleine page affiche le titre imprimé sur la
    couverture du livret — « Encounter Rule Book p.13 » — pour que le joueur
    sache quel livre ouvrir.
- **Oathsworn couvre le chapitre entier.** La rencontre rejoint l'histoire :
  144 étapes en 1re Partie (85 auparavant), 32 en Mise en Place, 13 en
  Reprendre, 15 en Règles. Le second livret, livré en sept PDF, fait 35 pages.
  - Six chapitres neufs : la mise en place de la rencontre en dix gestes, le
    round et ses quatre phases, jouer son Oathsworn (recharge et Battleflow),
    attaquer (portée, ligne de vue, cartes de Puissance, critiques, dégâts,
    emplacements brisés), la phase de rencontre (cartes d'étape, règle du nord
    puis ouest, cibles, déplacements, attaques ennemies, sbires), et finir la
    rencontre (victoire, défaite, niveau, butin et pertes). Plus un chapitre
    sur la montée de niveau.
  - Le rappel gagne « Rappel : mener la rencontre », et la reprise trois
    étapes pour reprendre entre les deux moitiés.
  - Le glossaire VO passe de 81 à 157 termes.
  - Le chapitre « Finir l'histoire » garde la sortie que le livret conseille
    lui-même : pour une première séance de trois heures ou moins, on s'arrête
    avant la rencontre.

### Corrigé

- Le texte d'une étape ne connaît pas le gras : les `**mots**` écrits dans les
  consignes d'*Oathsworn* en v0.17 s'affichaient avec leurs astérisques. Les
  marqueurs sont retirés — c'est la phrase qui porte l'insistance, comme dans
  les six autres tutoriels.

---

## v0.17 — 2026-09-05

### Ajouté

- **Oathsworn : Into the Deepwood** (Shadowborne Games, Jamie Jolly), 1 à 4
  joueurs, quatre modes : 85 étapes en 1re Partie, 20 en Mise en Place, 10 en
  Reprendre, 7 en Règles. La boîte est en anglais : la fiche porte le drapeau
  🇬🇧 et le tutoriel un glossaire de 81 termes, surlignés dans les consignes.
  - Le livret officiel est livré en **quatre PDF** ; `npm run merge` les réunit
    en un seul livret de 20 pages, dont la page imprimée N est la N-ième page
    du PDF (`pageOffset: 0`).
  - **Périmètre.** Un chapitre se joue en deux temps : l'Histoire, qui se lit
    dans le Story Book avec les cartes de cité, puis la Rencontre, qui se joue
    sur le plateau avec les figurines. Le PDF fourni est le « Story Rule Book »
    seul ; le tutoriel couvre donc l'Histoire de bout en bout et s'arrête au
    seuil de la Rencontre — ce que le livret lui-même conseille pour une
    première séance de trois heures ou moins. La Rencontre est annoncée dès le
    briefing et listée dans `scope.skipped`.
  - Sont couverts : former une Compagnie Libre de quatre Oathsworn, la mise en
    place d'un personnage complet et d'un compagnon, les onze étapes de la mise
    en place de l'histoire, les cinq niveaux de difficulté et la variante
    Hardcore, la navigation sur la carte, la piste de Temps et ses trois
    familles d'effets, les objets, le sac à dos, le fer, les indices, les
    alliés, les jetons de combat et permanents, les tests et leurs critiques,
    les décisions secrètes, le round de combat, le Banksmith et l'Apothecary,
    la sauvegarde dans les sacs et sa reprise.
  - Les noms imprimés sur le matériel restent en anglais là où les traduire
    égarerait le joueur : Banksmith, Apothecary, Animus, Battleflow.

### Modifié

- Les six étapes du chapitre « Le matériel » n'ont plus de découpe de page :
  elles citent chacune leurs composants, dont les photos montrent déjà la
  planche de matériel. Une découpe de la même page en plus ne disait rien de
  neuf.

### Corrigé

- Une découpe **en hauteur** débordait de son cadre, qui la rognait en haut et
  en bas : `.visual` n'a pas de hauteur définie, donc le `max-height: 100%` de
  l'image ne s'y résolvait pas. La limite est désormais reprise en dur de son
  cadre. Tous les jeux en profitent — la moitié des découpes d'Oathsworn sont
  des colonnes de texte, plus hautes que larges.

### Outils

- **`npm run snap -- <jeu>`** recale les découpes sur le bloc qu'elles visent :
  tant qu'un bord tranche dans du noir, on le repousse, et on s'arrête à la
  première vraie respiration — une gouttière en largeur, une interligne franche
  en hauteur. Le déplacement est plafonné à 9 % de la page : on recale, on ne
  recadre pas. Sans `--write`, le script se contente de montrer ce qui
  bougerait. Il rattrape le détail, pas l'erreur de colonne : les 118
  rectangles d'Oathsworn sont passés par là, puis ont été repris à la main,
  page par page, après mesure des colonnes sous grille décimale.

---

## v0.16 — 2026-09-05

### Modifié

- **Les termes de la version originale sont surlignés dans les consignes**, au
  lieu d'être listés dans une feuille à part. Les mots dont le matériel du
  joueur porte un autre nom apparaissent en gras, à la couleur d'accent du jeu,
  soulignés d'un pointillé ; un survol à la souris ou une tape sur l'iPad
  ouvre une bulle avec le terme imprimé et sa précision éventuelle.
  - Un terme n'est marqué **qu'une fois par étape**, à sa première apparition,
    et le terme le plus long gagne : « carte Attaque d'Intrus » est marqué d'un
    bloc. Cinq à six mots surlignés par étape en moyenne.
  - Le repérage se fait sur le texte réel de l'étape (`voSpansFor`), en
    conservant la position de chaque mot : c'est le mot **tel qu'il est écrit**,
    accents, majuscules et pluriel compris, qui est surligné.
- Le bouton **VO** du bandeau devient une **bascule** : il coupe ou remet le
  surlignage, et le choix est enregistré avec les autres réglages. La feuille
  qui listait les termes de l'étape disparaît ; le glossaire complet reste sur
  la fiche du jeu, à l'accueil.
- Les réglages accueillent « Termes en anglais : surlignés ou masqués ».

### Corrigé

- Une ligne de consigne est désormais enveloppée dans un `span` : sans elle,
  chaque mot surligné devenait un élément du conteneur flex de la ligne, avec
  sa gouttière — le texte se disloquait.

---

## v0.15 — 2026-09-05

### Ajouté

- **Bouton VO.** Le tutoriel est en français, la boîte ne l'est pas toujours :
  un jeu peut désormais porter un glossaire de la version originale. Le bouton
  VO du bandeau montre d'abord les termes que l'étape affichée emploie, puis le
  glossaire entier ; la fiche du jeu sur l'accueil le montre en entier.
  - *Nemesis* : 94 termes relevés dans le « Nemesis Rulebook » — les Intrus
    (Larve → Larva, Rôdeur → Creeper, Hybride → Breeder), les salles, les
    actions, les marqueurs, les cartes, les deux dés.
  - *Frosthaven* : 135 termes du « Frosthaven Rulebook » pour tout ce que le
    tutoriel a traduit. Les mots que le tutoriel garde déjà en anglais — Move,
    Attack, Shield, les conditions — n'y sont pas : il n'y a rien à traduire.
  - Un **drapeau britannique** à côté de la durée, sur l'accueil, signale ces
    jeux avant même de les ouvrir. Un jeu dont le matériel est en français n'a
    ni drapeau ni bouton.
  - La correspondance est automatique : chaque étape est comparée au glossaire
    sur une forme normalisée (accents, ponctuation et pluriels neutralisés),
    donc un terme ajouté au glossaire apparaît partout où il est employé.
- **Tainted Grail : Rois de la Ruine**, sixième tutoriel, sur les règles
  françaises. Mise en place de la campagne en 13 étapes, les quatre
  personnages, le cours du jour (aube, journée, crépuscule), les six actions,
  les lieux et leurs faces Wyrd, les Pierres de Passage, les Gardiens et leur
  dé, une rencontre de combat et une rencontre de diplomatie complètes, la
  progression, la mort et la folie. Reprendre déroule la procédure de
  sauvegarde de la page 20 à l'envers. Thème clair gris-bleu, distinct du
  parchemin chaud de *La Chute d'Avalon* : les deux jeux se reconnaissent d'un
  coup d'œil sur l'accueil.
- **Icône du site et de l'écran d'accueil.** Trois cartes en éventail et la
  coche du tutoriel, aux couleurs du titre de l'accueil. `favicon.svg` pour
  l'onglet des navigateurs récents, `icon-32.png` en repli, `icon-180.png` pour
  l'écran d'accueil iPad, et les icônes du manifeste. L'onglet n'avait aucune
  icône jusqu'ici : le `<link rel="icon">` manquait.

---

## v0.14 — 2026-09-04

### Ajouté

- **Frosthaven**, quatrième tutoriel. Le livret est en anglais et livré en
  trois PDF à numérotation continue : `npm run merge` les fusionne en un seul
  fichier local (`rules/Frosthaven - Regles.pdf`, non versionné), ingéré
  avec `pageOffset: 0`. Le texte des étapes est une traduction du livret ;
  les termes imprimés sur le matériel restent en anglais. Première partie :
  création d'un personnage de départ, mise en place d'un scénario dans les
  18 étapes du livret, manche, tour de personnage, attaque, monstres, carte,
  fin de scénario, phase d'avant-poste. Les étapes sous autocollants scellés
  (10, 13, 14 et suivantes) renvoient au livret et ne sont pas reconstituées.
  Reprendre : la campagne remontée depuis la feuille de campagne, les fiches
  de personnage, le paquet de bâtiments et le plateau-carte, puis où l'on en
  est. Règles : 17 étapes, scénario puis avant-poste, et les rappels de la
  page 76.
- **Bitoku**, cinquième tutoriel, sur les règles françaises. Mise en place du
  plateau (A à K) et des joueurs (1 à 11), mise en place du Tengu pour le
  solo, les quatre saisons d'une manche, les cinq régions de la forêt, les
  Bâtiments, Kodamas, Rochers d'Iwakura, Mitamas, Libellules, Cristaux,
  Chemins de la sagesse, cartes Bitoku et Vision, l'ascension. Pas de
  sauvegarde officielle : la reprise est un contrôle de la table. Thème clair,
  papier crème et orange du livret.
- `tools/merge-pdf.mjs` et le script `npm run merge`.

### Corrigé

- *Tainted Grail*, mode Reprendre : une étape portait le texte d'Expeditions
  (cartes sous le pupitre). Remplacée par le contrôle du personnage remonté.

---

## v0.13 — 2026-09-04

### Modifié

- **Une seule typographie pour toute l'application**, celle de Nemesis. Un jeu
  apporte ses couleurs et son rayon d'arrondi, plus sa police : trois polices
  sur trois écrans faisaient trois applications. Les champs `titleFont`,
  `bodyFont`, `titleTransform`, `titleWeight` et `titleSpacing` disparaissent
  du modèle de thème.
- **Les boutons remplissent exactement la largeur de la carte.** Ils n'ont plus
  de largeur maximale ; c'est la carte qui est bornée à 400 px, et le surplus
  devient de la gouttière entre les cartes au lieu d'un vide à droite du
  dernier bouton.
- Libellés et ordre des boutons : **1re Partie · Reprendre · Mise en Place ·
  Règles**.

---

## v0.12 — 2026-09-04

### Ajouté

- **Quatrième mode : « Reprendre ».** Remonter une partie déjà commencée.
  - *Tainted Grail* est le seul des trois jeux à avoir des règles de
    sauvegarde : sa reprise déroule la procédure officielle à l'envers, en
    14 étapes — fiche de sauvegarde, plateaux, paquets, carte, menhirs et
    cadrans, jusqu'à l'ajout ou au retrait d'un joueur entre deux séances.
  - *Nemesis* et *Expeditions* se jouent en une séance et n'ont aucune
    sauvegarde. Leur reprise est un contrôle de la table laissée montée : ce
    qui a pu bouger, ce qui est irrécupérable si on l'a rangé, et où
    reprendre. Chacune le dit dès sa première étape.
- Un mode qu'aucun chapitre ne déclare n'apparaît pas sur l'accueil : c'est ce
  qui permet à un jeu sans sauvegarde de ne pas afficher de bouton.

### Modifié

- Les boutons carrés portent maintenant un libellé d'**un seul mot** —
  Découvrir, Installer, Reprendre, Réviser. Quatre libellés complets ne
  tenaient pas dans quatre carrés ; le nom complet reste dans le bandeau du
  tutoriel et dans le titre du panneau.

---

## v0.11 — 2026-09-04

### Modifié

- **Le nombre d'étapes disparaît des boutons de mode.** Il n'aidait pas à
  choisir, et chargeait l'écran. Une partie en cours se signale maintenant
  par l'état du bouton — bordure et fond d'accent — sans le moindre chiffre.
- Les boutons carrés passent de 101 à **86 px** de côté.

---

## v0.10 — 2026-09-04

### Modifié

- **Les trois modes d'un jeu tiennent sur une ligne**, en boutons carrés.
  Chacun porte son pictogramme, son libellé et son nombre d'étapes : le
  pictogramme donne le sens avant même qu'on lise.

### Ajouté

- **Tri des jeux**, dans les réglages de l'accueil, à côté de la taille du
  texte et de la clarté du fond : ordre du catalogue, ou alphabétique. Le
  choix est mémorisé sur la tablette.
- Le panneau s'appelle désormais « Réglages » : il ne contient plus seulement
  du confort de lecture.

---

## v0.09 — 2026-09-04

### Modifié

- **L'accueil ne porte plus de texte libre.** L'accroche sous le titre,
  l'étiquette « Jeux disponibles », la phrase de pied de page, le titre écrit
  de chaque carte et la description de chaque mode ont disparu. Il reste le
  nom de l'application, sa version, et des boutons.
- **Les vignettes deviennent des bandeaux de titre**, trois fois moins hauts :
  la couverture est recadrée sur le seul titre du livret, au rapport 3 pour 1.
  C'est lui qui identifie le jeu, à la place du titre écrit.
- Les trois jeux tiennent maintenant sur un écran d'iPad en paysage, sans
  défilement.

---

## v0.08 — 2026-09-04

### Ajouté

- **Trois modes par jeu.** Un tutoriel ne sert plus seulement la première
  partie : chaque jeu propose « Première partie », « Mise en place » et
  « Rappel des règles ». Chacun garde sa propre sauvegarde, son propre
  chronomètre et sa propre progression.
  - *Mise en place* ne montre que les chapitres d'installation, sans vignettes
    de matériel ni conseils — juste le placement, étape par étape. Les
    avertissements restent : ce sont eux qu'on rate en installant de mémoire.
  - *Rappel des règles* est du contenu écrit pour lui : les points de règles
    dans l'ordre, résumés, pour se remettre en tête un jeu laissé de côté.
- **Troisième tutoriel : Expeditions — Après Scythe.** 43 étapes de première
  partie, 13 de mise en place, 8 de rappel, 18 éléments de matériel et
  36 découpes tirées du livret officiel.
- **L'accueil montre la couverture des livrets.** Le résumé de chaque jeu
  disparaît de la carte : une couverture identifie une boîte bien plus vite
  qu'une phrase. Le détail reste accessible par le bouton d'information.
- **Réglages de confort de lecture.** Taille du texte sur quatre crans, et
  clarté du fond sur cinq, appliquée par-dessus les couleurs du jeu sans
  toucher à leur contraste. Accessibles depuis l'accueil et depuis un
  tutoriel en cours.
- **`npm run grid`** rend une page de règles sous une grille de coordonnées
  normalisées : c'est l'outil de repérage des découpes.

### Retiré

- **Le Studio de découpe.** Il ne servait plus : les rectangles se lisent au
  grid, et se collent directement dans le fichier du jeu.

---

## v0.07 — 2026-09-03

### Ajouté

- **Fond clair pour Tainted Grail.** Le tutoriel prend l'aspect du livret :
  parchemin vieilli, encre sépia, titres au rouge de rubrique. Les découpes
  des règles, elles aussi sur fond clair, entrent enfin dans la page au lieu
  d'y flotter en rectangles lumineux.
- Le modèle de thème accepte `scheme: 'light'` et ses couleurs sémantiques
  `ok` / `warn` / `danger`. Un thème clair inverse les voiles neutres,
  assombrit les teintes d'étape, règle `color-scheme`, et fait suivre le fond
  de la page jusque dans le rebond de défilement de l'iPad.

### Corrigé

- **Nouvelle édition du PDF Nemesis, bien plus définie.** Les 43 découpes ont
  été refaites depuis ce fichier : les cartes d'exemple, jusque-là illisibles
  au-delà du titre, se lisent maintenant en entier.
- Le plafond d'échelle des découpes passe de 44 à 120 : les plus petites
  vignettes atteignent désormais elles aussi 1800 px de grand côté, au lieu
  de plafonner à 1463 px.
- Quatre couleurs étaient écrites en dur dans la feuille de style — texte des
  étapes, texte des avertissements, pastille de chapitre, badge de page. Elles
  suivent maintenant le thème, sans quoi un fond clair les rendait illisibles.

---

## v0.06 — 2026-09-03

### Ajouté

- **Deuxième tutoriel : Tainted Grail — La Chute d'Avalon.** 10 chapitres,
  92 étapes en solo, 96 à plusieurs, 27 éléments de matériel et 49 découpes
  tirées du livret officiel. Il installe la campagne entière — personnages
  puis monde —, fait jouer un jour complet, déroule l'exemple de combat du
  livret coup par coup, couvre la diplomatie et l'aube du jour 2.
- **Le tutoriel demande le nombre de joueurs avant de commencer.** L'effectif
  choisi filtre le contenu : mise en place, variantes et étapes propres au
  solo ou à un effectif donné. Le moteur travaille sur une vue filtrée, donc
  la numérotation, le saut d'étape et la sauvegarde en tiennent compte. Le
  cadran du menhir de départ de *Tainted Grail* (8 jours en solo, 5 à quatre)
  est le cas d'école.
- **Habillage visuel par jeu.** Chaque tutoriel fournit ses couleurs, ses
  polices, sa graisse de titre et ses arrondis. Nemesis garde son alerte
  orange sur métal ; Tainted Grail passe au parchemin, à l'or et aux
  capitales serif. La mise en page, elle, ne change pas d'un jeu à l'autre.
- **Raccourcis clavier.** **Espace** avance d'une étape, **Maj + Espace**
  recule. Les flèches et Entrée fonctionnent aussi. Sans effet quand on
  saisit du texte.
- **Saut d'étape.** Le bouton « Étape *n* / *m* », au-dessus du titre, ouvre
  la liste des étapes du chapitre et permet d'aller directement à l'une
  d'elles.

### Corrigé

- **Qualité des visuels.** Les découpes étaient taillées dans l'image de page
  rendue à 200 dpi : un composant occupant 4 % de la page ne faisait que
  92 px de large, illisible une fois agrandi. `npm run crops` rend désormais
  chaque découpe **directement depuis le PDF**, à l'échelle nécessaire pour
  atteindre 1800 px de grand côté. Le plus petit visuel de Nemesis passe de
  92 à 1463 px.
- Les panneaux modaux (choix de l'effectif, fiche matériel, index, saut
  d'étape) portent les couleurs du jeu, et plus celles de l'application.
- `npm run typecheck` ne produit plus de fichiers `.js` à côté des sources.
  Vite résolvant `.js` avant `.tsx`, ces fichiers faisaient construire du
  code périmé sans le moindre message.

### Documentation

- `GUIDE_CREATION_TUTO.md` : deux étapes nouvelles dans la démarche
  (« Déclarer les effectifs jouables », « Habiller le jeu »), une section
  « Ce que le joueur peut faire pendant le tutoriel », la relecture des
  découpes en planche contact, et l'encadré sur les `.js` émis par TypeScript.

---

## v0.05 — 2026-09-03

### Corrigé

- **Publication depuis la branche, sans écran blanc.** GitHub Pages reste en
  « Deploy from a branch » et sert la racine du dépôt ; la racine est
  désormais le site construit. `index.html` et `assets/` sont générés par
  `npm run build` et versionnés, les statiques (`games/`, icônes, manifeste,
  service worker) vivent à la racine, l'entrée de développement est dans
  `app/`. Un `.nojekyll` désactive le traitement Jekyll. Plus aucun réglage à
  changer côté GitHub, et plus de course entre deux publieurs.
- Le workflow `deploy.yml` reconstruit et commite `index.html` + `assets/` à
  chaque push, et publie aussi l'artefact Pages : il fonctionne dans les deux
  modes de Pages (branche ou Actions) et publie le même contenu dans les deux.
  Le site suit les sources sans build manuel.

### Optimisé

- **Images.** Pages ingérées en WebP 200 dpi : 15 Mo au lieu de 25 Mo en
  JPEG, plus nettes. Surtout, `npm run crops` pré-découpe les 43 visuels
  référencés par le tutoriel Nemesis (1,1 Mo au total) : une étape charge
  désormais ~40 Ko d'images au lieu d'une page entière de ~1 Mo.
- **Connexions.** Les visuels de l'étape suivante sont préchargés pendant la
  lecture de l'étape courante. Le service worker sépare un cache de coque,
  purgé à chaque version, d'un cache média durable pour `games/` : une mise à
  jour de l'app ne fait plus retélécharger les règles sur la tablette. Le
  manifeste `pages.json` est toujours pris sur le réseau quand il est là.
- **Bundle.** Le Studio de découpe est chargé à la demande (chunk séparé de
  4,5 Ko) ; le bundle principal ne le contient plus.

---

## v0.04 — 2026-09-03

### Corrigé

- **Écran blanc persistant en ligne, cause identifiée.** La source de Pages
  était restée sur *Deploy from a branch*. GitHub lançait donc son publieur
  Jekyll en parallèle du workflow, sur chaque push : Jekyll publie la racine
  du dépôt, et terminait quelques secondes après le workflow, écrasant sa
  publication. La racine contenant l'`index.html` de développement, la page
  restait blanche. Les quatre déploiements du workflow étaient pourtant tous
  au vert — d'où le diagnostic trompeur.
  Le correctif est un réglage du dépôt : **Settings › Pages › Source →
  GitHub Actions**. Il ne peut pas être fait depuis le code.

### Ajouté

- La racine servie telle quelle n'affiche plus un écran blanc muet mais un
  message nommant la cause et le correctif. Un greffon Vite retire ce bloc du
  build, où il serait au mieux un flash, au pire un message faux.

---

## v0.03 — 2026-09-03

### Ajouté

- **Les visuels des règles.** Le PDF officiel est ingéré (28 pages, 200 dpi,
  JPEG) et les 36 éléments de matériel portent désormais leur photo exacte,
  découpée dans le livret : plateau, figurines, tuiles Salle, cartes, jetons,
  marqueurs, dés, sac Intrus.
- Dix étapes reçoivent le schéma d'exemple correspondant du livret : exemple
  de déplacement en salle inexplorée, en salle occupée, de rencontre, de
  combat, de fuite, de carte Attaque d'Intrus, de carte Événement, de carte
  Action, et de scan d'une carte Contamination.

### Modifié

- Ingestion en JPEG 200 dpi plutôt qu'en PNG 150 dpi : visuels plus nets pour
  un poids divisé par trois. Seules les pages effectivement référencées par
  une découpe sont téléchargées par la tablette.
- Panneau visuel plus haut, pour afficher en entier les encadrés d'exemple du
  livret, qui sont hauts et étroits.

### Corrigé

- Identifiants de composants normalisés en ASCII (`coordonnees`,
  `evenements`), et « Cartes Rôle » accentué.

---

## v0.02 — 2026-09-03

### Corrigé

- **Page blanche sur GitHub Pages.** Pages servait la racine du dépôt, donc
  l'`index.html` de développement dont le script pointe vers `/src/main.tsx` :
  le navigateur ne sait pas exécuter du TypeScript, la page restait vide sans
  erreur visible. Un workflow construit désormais `dist/` et publie ce seul
  dossier. Les réglages Pages du dépôt doivent rester sur « GitHub Actions ».
- Les pages de règles ingérées sont maintenant versionnées : le site étant
  construit depuis le dépôt, il doit les contenir pour afficher les visuels.

### Ajouté

- `npm run extract` : extraction des visuels d'un PDF de règles, par deux
  méthodes complémentaires. Les images bitmap intégrées sont retrouvées via la
  liste d'opérateurs et leur matrice de placement, ce qui donne le rectangle
  exact de chaque composant ; les illustrations vectorielles sont isolées par
  détection des régions d'encre. Les deux produisent des rectangles normalisés
  collables tels quels dans un tutoriel.

---

## v0.01 — 2026-09-03

Première version.

### Application

- Écran d'accueil : bibliothèque de jeux, reprise de la partie en cours,
  numéro de version affiché sous le titre.
- Déroulement d'un tutoriel : une étape à l'écran, gros boutons tactiles,
  matériel concerné affiché à côté, navigation libre entre chapitres.
- Sauvegarde de progression : étape courante, étapes validées et chronomètre,
  conservées sur la tablette. Reprise exacte après fermeture de l'application.
- Chronomètre intégré : compte le temps réel autour de la table, survit à une
  mise en veille, se met en pause et reprend.
- Éléments interactifs : dé simulé (`roller`), choix à conséquence (`choice`),
  compteur (`counter`).
- Fiche matériel et index complet du matériel du jeu.
- PWA installable sur l'écran d'accueil iPad, utilisable hors ligne.

### Contenu

- Tutoriel **Nemesis** (Awaken Realms), contenu v1.0 : 8 chapitres, 65 étapes,
  36 éléments de matériel. Couvre la mise en place complète (20 étapes
  officielles), la structure de la manche, l'exploration et le jet de bruit,
  la rencontre et l'attaque-surprise, le combat et la fuite, la phase
  Événement et le sac Intrus, les conditions de victoire.

### Outils

- `npm run ingest` : rend les pages d'un PDF de règles en images et écrit le
  manifeste utilisé par l'application.
- Studio de découpe intégré : trace les rectangles de découpe au doigt et
  produit le littéral TypeScript à coller dans le tutoriel.
