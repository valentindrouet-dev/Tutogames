/**
 * Greenwood — première partie tutorielle.
 *
 * Source : « Greenwood — Rules », livret anglais V2 (Feuerland
 * Verlagsgesellschaft). Les numéros de page du champ `ref` et des découpes
 * sont ceux imprimés sur le livret, qui coïncident avec l'index des pages
 * du PDF (pageOffset 0).
 *
 * **Le tutoriel est en français, les illustrations sont en anglais.** Le
 * jeu existe en français, mais son PDF n'était pas exploitable : les
 * découpes viennent donc du livret anglais. Le glossaire `vo` fait le pont
 * dans ce sens-là — il ne traduit pas la boîte du joueur, il traduit les
 * images de ce tutoriel. D'où `printedOn`.
 *
 * Les termes français sont traduits du livret anglais et non relevés sur
 * l'édition française : quelques-uns peuvent différer du matériel.
 *
 * Périmètre : le tutoriel installe la partie de base, déroule les cinq
 * temps d'une manche, les quatre actions de forêt, le sous-marin et le
 * décompte, puis la variante des clans. Le texte des cartes reste au
 * paquet.
 */

import type { Tutorial } from '../engine/types'

export const greenwood: Tutorial = {
  id: 'greenwood',
  title: 'Greenwood',
  tagline:
    'Greenwood se vend comme un paradis vert. C’est une prison. Vous y entrez de nuit, esprit d’un clan rebelle, pour en faire sortir les créatures mystiques.',
  contentVersion: '2.0',
  publisher: 'Feuerland Spiele',
  author: 'Manolis Zachariadis et Christos Giannakoulas',
  players: {
    min: 1,
    max: 4,
    recommended: 3,
    labels: { 1: 'Solo' },
    notes: {
      1: 'En solo, vous montez un second plateau pour un adversaire imaginaire qui ne joue jamais : il sert seulement à vos espions. Le score se lit sur une échelle de satisfaction.',
      2: 'À deux, les espions ont peu de cibles : les compagnons adverses se couvrent vite de jetons.',
      3: 'Trois joueurs : l’effectif conseillé. Assez de compagnons adverses à copier, assez de place dans la forêt.',
      4: 'À quatre, la forêt se remplit. Pensez votre errance en avance : les créatures captives qui vous intéressent seront prises.',
    },
  },
  minutes: 90,

  // Nuit de forêt : vert profond sous la lune, ambre des lanternes et des
  // jetons. Les intertitres du livret sont en capitales ocre.
  theme: {
    bg: '#0c1410',
    bg2: '#132019',
    bg3: '#1c2e24',
    stroke: '#2b4435',
    strokeSoft: '#20342a',
    fg: '#eef4ee',
    fgDim: '#9db8a6',
    fgFaint: '#6b8676',
    accent: '#d9a441',
    accent2: '#6fae57',
    accentInk: '#131002',
    radius: '12px',
  },

  source: {
    pdf: 'Greenwood - Rules EN.pdf',
    assetId: 'greenwood',
    pageOffset: 0,
    credit: 'Règles officielles anglaises V2 — Feuerland Spiele',
  },

  cover: { page: 1, x: 0.095, y: 0.045, w: 0.815, h: 0.188 },

  /**
   * Glossaire à l'envers : le jeu est en français, les illustrations de ce
   * tutoriel sont en anglais. Le bouton VO sert donc à lire les images.
   */
  vo: {
    language: 'anglais',
    edition: 'livret de règles anglais V2',
    printedOn: 'les illustrations de ce tutoriel',
    terms: [
      // Le plateau et les temps de jeu
      { fr: 'plateau de jeu', en: 'Gameboard' },
      { fr: 'plateau de base', en: 'Basic board' },
      { fr: 'plateau de clan', en: 'Clan board' },
      { fr: 'sous-marin', en: 'Submarine' },
      { fr: 'manche', en: 'round' },
      { fr: 'Crépuscule', en: 'Dusk' },
      { fr: 'Départ', en: 'Departure' },
      { fr: 'Nuit', en: 'Night' },
      { fr: 'Aube', en: 'Dawn' },
      { fr: 'Retour', en: 'Return' },

      // Ce qu'on manipule
      { fr: 'compagnon', en: 'Companion' },
      { fr: 'esprit primordial', en: 'Primal Spirit' },
      { fr: 'jeton d’Énergie', en: 'Energy token' },
      { fr: 'espion', en: 'Spy' },
      { fr: 'jeton de Marche', en: 'Hiking token' },
      { fr: 'jeton de Crépuscule', en: 'Dusk token' },
      { fr: 'jeton Premier joueur', en: 'Start Player token' },
      { fr: 'jeton de Protection', en: 'Protection token' },
      { fr: 'indicateur de Menace', en: 'Threat indicator' },
      { fr: 'marqueur de Force', en: 'Strength marker' },
      { fr: 'marqueur d’Aurore', en: 'Aurora marker' },
      { fr: 'marqueur d’Errance', en: 'Wayfinding marker' },
      { fr: 'marqueur de points', en: 'Victory point marker' },
      { fr: 'aide de jeu', en: 'Player aid' },

      // Les pistes et les zones du plateau de base
      { fr: 'piste de Force', en: 'Strength track' },
      { fr: 'piste d’Errance', en: 'Wayfinding track' },
      { fr: 'piste d’Aurore', en: 'Aurora track' },
      { fr: 'piste de points', en: 'Point track' },
      { fr: 'réserve de Savoir', en: 'Hoard of Knowledge' },
      { fr: 'effet de Crépuscule', en: 'Dusk effect' },
      { fr: 'bonus immédiat', en: 'Instant bonus' },
      { fr: 'bonus permanent', en: 'Permanent bonus' },
      { fr: 'bonus d’achèvement', en: 'Completion bonus' },
      { fr: 'case de départ', en: 'Starting space' },
      { fr: 'case inutilisable', en: 'Unusable space' },

      // Les ressources
      { fr: 'Aurore', en: 'Aurora', enPlural: 'Auroras' },
      { fr: 'Errance', en: 'Wayfinding' },
      { fr: 'Force', en: 'Strength' },
      { fr: 'Savoir', en: 'Knowledge' },
      { fr: 'Déjouer les pièges', en: 'Perceive Traps' },
      { fr: 'Percer les illusions', en: 'See Through Illusions' },
      { fr: 'Briser les sorts', en: 'Break Hexes' },
      { fr: 'portée', en: 'range' },

      // Les créatures
      { fr: 'créature captive', en: 'Captive creature' },
      { fr: 'créature sauvée', en: 'Rescued creature' },
      { fr: 'créature mystique', en: 'Mystical creature' },
      { fr: 'lutin de Lumen', en: 'Lumen Sprite' },
      { fr: 'petite créature', en: 'Small creature' },
      { fr: 'grande créature', en: 'Large creature' },

      // Les actions de forêt
      { fr: 'action de forêt', en: 'Forest action' },
      { fr: 'action d’Étude', en: 'Study action' },
      { fr: 'action de Sauvetage', en: 'Rescue action' },
      { fr: 'action de Lutin', en: 'Lumen Sprite action' },
      { fr: 'action de Tour', en: 'Tower action' },
      // Les aides de jeu nomment les actions sans le mot « action » : il
      // faut les deux formes, la plus longue l'emportant quand elle est là.
      // Pas de « Tour » tout court : il écraserait « votre tour ».
      { fr: 'Étude', en: 'Study' },
      { fr: 'Sauvetage', en: 'Rescue' },
      { fr: 'Errance de base', en: 'Basic Wayfinding' },
      { fr: 'jeton de Tour', en: 'Tower token' },

      // Les sorts et les menaces
      { fr: 'sort', en: 'Spell' },
      { fr: 'sort standard', en: 'Standard spell' },
      { fr: 'sort ancien', en: 'Ancient spell' },
      { fr: 'Appel à l’aide', en: 'Call for Aid' },
      { fr: 'Ouvrir l’œil', en: 'Keep an Eye Out' },
      { fr: 'Menace', en: 'Threat' },
      { fr: 'déclencheur', en: 'Trigger' },
      { fr: 'bonus de Protection', en: 'Protection bonus' },

      // Les clans
      { fr: 'clan', en: 'clan' },
      { fr: 'jeton de clan', en: 'Clan token' },
      { fr: 'particularité', en: 'Uniqueness' },
      { fr: 'équipement', en: 'Equipment' },
      { fr: 'inspiration', en: 'Inspiration' },
      { fr: 'boussole', en: 'Compass' },
      { fr: 'objet magique', en: 'Magic item' },
      { fr: 'almanach', en: 'Almanac' },
      { fr: 'potion', en: 'Potion' },
      { fr: 'casier à potions', en: 'Potion rack' },
      { fr: 'provision', en: 'Provision' },
      { fr: 'caisse pleine', en: 'full crate' },
      { fr: 'bonus d’approvisionnement', en: 'Procurement bonus' },
      { fr: 'Élémentaires de la Nature', en: 'Nature Elementals' },
      { fr: 'Érudits Ailés', en: 'Bird Scholars' },
      { fr: 'Libres Penseurs', en: 'Freethinkers' },
      { fr: 'Rebelles des Racines', en: 'Root Rebels' },
      { fr: 'Maîtres Brasseurs', en: 'Brewmasters' },
      { fr: 'Pirates Fongiques', en: 'Fungus Pirates' },
      { fr: 'Meowmicry', en: 'Meowmicry', enPlural: 'Meowmicry' },
    ],
  },

  scope: {
    covered: [
      'L’enjeu du jeu : ce qu’on vient faire à Greenwood, et ce qui rapporte des points',
      'La mise en place du jeu de base, des 17 étapes officielles',
      'Lire son plateau de base : jetons, pistes, réserves de Savoir, effets de Crépuscule',
      'La manche en cinq temps : Crépuscule, Départ, Nuit, Aube, Retour',
      'Les quatre effets de Crépuscule et le jeton qui en annule un',
      'Les Aurores, les sorts standards et le retrait d’un jeton de Marche',
      'La Nuit : jeton d’Énergie, espion, jeton de Marche, et passer',
      'Les quatre actions de forêt : Étude, Sauvetage, Lutin, Tour',
      'Le sous-marin, ses règles de pose, bonus immédiats et bonus d’achèvement',
      'Les trois Savoirs, les menaces et leurs déclencheurs',
      'L’Aube, le Retour entre deux manches, et la fin de la partie',
      'Le mode solo et son barème',
      'La variante des clans : les sept clans, leurs particularités et ce qu’ils ajoutent',
      'L’enjeu, les phases, la forêt, les menaces, les tours et les clans en aides de jeu consultables en partie',
    ],
    skipped: [
      'Le texte des 108 cartes Compagnon, qui se lit quand elles sortent',
      'Les précisions de cartes de l’annexe, qui ne concernent que des compagnons nommés',
      'Les notices des créatures mystiques, qui sont de l’ambiance et non des règles',
    ],
  },

  brief: {
    pitch: [
      'Greenwood se vend comme un paradis : une presqu’île d’archipel, une forêt intacte, des créatures magiques à observer au clair de lune.',
      'C’est une prison. Les créatures mystiques n’y sont pas venues de leur plein gré : les Druides du Haut Cercle les ont enlevées et les exploitent pour leurs rituels et leurs potions.',
      'Vous êtes l’esprit primordial d’un clan rebelle. Vous entrez de nuit, avec une poignée de compagnons, et vous faites sortir tout ce que vous pouvez.',
    ],
    win: [
      'Trois nuits, puis on compte les points. Le plus riche en points gagne : il n’y a pas d’objectif secret ni de condition cachée.',
      'Les points viennent de quatre endroits : les créatures sauvées, les bonus que vous croisez sur vos pistes, les jetons d’Énergie et les espions restés inutilisés à l’Aube, et ce que donnent les cartes.',
      'Chaque créature captive affiche ce qu’elle rapporte. Les grandes rapportent plus, et demandent plus de Savoir.',
      'Égalité : c’est le nombre de créatures sauvées qui tranche, hors lutins de Lumen. Puis les tuiles de créatures captives empilées au sommet du sous-marin.',
    ],
    doing: [
      'Vous recrutez des compagnons, et chacun est une capacité que vous pourrez déclencher une fois par nuit en y posant un jeton d’Énergie.',
      'Ou vous envoyez le compagnon marcher en forêt, en y posant un jeton de Marche : il quitte le groupe pour la nuit, et vous déplacez votre figurine pour aller faire une action.',
      'Ou vous envoyez un espion copier le compagnon d’un adversaire. C’est de la pure récupération : vous utilisez son travail sans le payer.',
      'Tout ce que vous ramassez — le Savoir surtout — sert à sauver des créatures, et les créatures sauvées se rangent dans votre sous-marin comme des pièces de puzzle qui déclenchent des bonus.',
      'Vos deux pistes, Force et Errance, ouvrent le reste : plus de portée en forêt, plus de jetons, plus de réserves de Savoir.',
    ],
    traps: [
      'Dépenser toutes ses Aurores. On n’est jamais obligé : une Aurore gardée est une Aurore qu’on dépensera mieux la nuit suivante. Mais au-delà de 5, le surplus est perdu.',
      'Oublier qu’une menace a toujours la priorité : si vous ne pouvez pas en payer le coût, vous ne faites pas l’action du tout.',
      'Poser un jeton de Marche sur son esprit primordial. C’est le seul compagnon qui n’en accepte jamais.',
      'Ramasser du Savoir sans place pour le mettre : chaque réserve ne tient qu’un jeton, et il faut en jeter un pour faire de la place.',
      'Laisser des créatures sauvées hors du sous-marin. Elles ne rapportent leurs bonus qu’une fois posées, et la pose obéit à des règles strictes.',
    ],
    first: [
      'Jouez le jeu de base. Le livret le recommande lui-même pour une première partie, et les clans ajoutent sept jeux de règles supplémentaires.',
      'Prenez le sous-marin « 0 » : c’est le plus facile, et son bonus d’achèvement se déclenche par colonne.',
      'Regardez les créatures captives du plateau AVANT de choisir vos actions. Ce sont elles qui disent quel Savoir vous manque.',
      'Montez la piste d’Errance tôt. Sans portée, la forêt est trop grande et vous passerez vos nuits à marcher.',
      'À l’Aube, un jeton d’Énergie non dépensé vaut 1 point. Ce n’est pas rien, mais une bonne action en vaut toujours plus.',
    ],
    extSource: 'conseils du livret et habitudes de joueurs',
  },

  aids: [
    {
      id: 'enjeu',
      title: 'L’enjeu et le décompte',
      lead: 'Ce qui rapporte des points, et comment la partie s’arrête.',
      icon: 'goal',
      groups: [
        {
          title: 'Gagner',
          entries: [
            {
              id: 'en-fin',
              term: 'Fin de la partie',
              body: [
                'La partie s’arrête à la fin de la phase d’Aube de la 3ᵉ manche.',
                'Il n’y a pas de Retour après cette Aube : on compte.',
                'Le joueur qui a le plus de points gagne.',
              ],
              ref: 'Game End — p.17',
            },
            {
              id: 'en-egalite',
              term: 'Égalité',
              body: [
                'Le plus grand nombre de créatures sauvées l’emporte — les lutins de Lumen ne comptent pas.',
                'Toujours à égalité : on compte les tuiles de créatures captives empilées au sommet du sous-marin.',
                'Encore à égalité : victoire partagée.',
              ],
              ref: 'Game End — p.17',
            },
            {
              id: 'en-points',
              term: 'D’où viennent les points',
              body: [
                'Les créatures captives sauvées : chacune affiche sa valeur.',
                'Les bonus croisés sur la piste de Force, la piste d’Errance et le sous-marin.',
                'À l’Aube : 1 point par jeton d’Énergie et par espion resté inutilisé.',
                'Les cartes et les actions de tour qui en donnent.',
              ],
              warn: 'Vos points ne descendent jamais sous 0 : vous ne pouvez dépenser des points que s’il vous en reste au moins 0 après.',
              ref: 'Other rules — p.17',
            },
          ],
        },
        {
          title: 'Le barème du solo',
          lead: 'En solo, on joue seul contre son propre score.',
          entries: [
            {
              id: 'en-solo-regles',
              term: 'Monter une partie solo',
              body: [
                'Montez la partie pour 2 joueurs. L’adversaire imaginaire reçoit 1 plateau de base et 3 jetons d’Énergie, et rien d’autre.',
                'Au début de chaque Nuit, révélez autant de cartes que le numéro de la manche — 1, puis 2, puis 3 — sur son plateau de base.',
                'Posez 1 jeton d’Énergie sur chacune de ces cartes, comme s’il les avait déjà utilisées : vos espions pourront s’en servir.',
                'À la fin de chaque Nuit, défaussez toutes les cartes de son plateau.',
              ],
              ref: 'Solo Rules — p.17',
            },
            {
              id: 'en-solo-bareme',
              term: 'Le barème',
              body: [
                'Jusqu’à 45 points : les Druides du Haut Cercle ne sont pas particulièrement contrariés.',
                '46 à 65 : les Druides s’interrogent sur la disparition de quelques créatures.',
                '66 à 85 : on prend note de vos actes dans votre pays.',
                '86 à 104 : beaucoup vous imitent, avec enthousiasme.',
                '105 et plus : vous pouvez vous enorgueillir de la « Libération de Greenwood ».',
              ],
              ref: 'Solo Rules — p.17',
            },
          ],
        },
      ],
    },

    {
      id: 'phases',
      title: 'Les cinq temps d’une manche',
      lead: 'L’ordre d’une nuit, du Crépuscule au Retour.',
      icon: 'summary',
      groups: [
        {
          entries: [
            {
              id: 'ph-crepuscule',
              term: '1. Crépuscule',
              tag: 'tous en même temps',
              body: [
                'Posez votre jeton de Crépuscule sur un effet — à la 1ʳᵉ manche où vous voulez, ensuite sur un AUTRE que le précédent.',
                'Appliquez les 3 effets visibles, dans l’ordre que vous voulez : celui que votre jeton couvre est annulé.',
                'Un effet qu’on ne veut pas, ou qu’on ne peut pas appliquer, est simplement perdu.',
              ],
              note: 'À la 3ᵉ manche, vous pouvez reposer le jeton sur l’effet de la 1ʳᵉ manche.',
              ref: 'Phase 1 : Dusk — p.8',
            },
            {
              id: 'ph-depart',
              term: '2. Départ',
              tag: 'tous en même temps',
              body: [
                'Pour chaque Aurore, au choix : retirer 1 jeton de Marche, ou lancer 1 sort.',
                'Vous n’êtes PAS obligé de dépenser vos Aurores.',
                'Une Aurore gagnée pendant cette phase ne peut pas être utilisée tout de suite.',
              ],
              warn: 'Sans Aurore, vous ne faites rien de cette phase.',
              ref: 'Phase 2 : Departure — p.9',
            },
            {
              id: 'ph-nuit',
              term: '3. Nuit',
              tag: 'chacun son tour',
              body: [
                'Dans le sens horaire, à partir du premier joueur. À votre tour, vous posez 1 jeton — ou vous passez.',
                'Passer est définitif pour la phase : on ne vous redemandera plus rien.',
                'Quand tout le monde a passé, on passe à l’Aube.',
              ],
              ref: 'Phase 3 : Night — p.10',
            },
            {
              id: 'ph-aube',
              term: '4. Aube',
              body: [
                'Gagnez 1 point par jeton d’Énergie inutilisé et 1 point par espion inutilisé.',
                'Avec le clan des Maîtres Brasseurs en jeu : vous pouvez ensuite boire vos potions.',
              ],
              warn: 'À la 3ᵉ manche, la partie s’arrête ici.',
              ref: 'Phase 4 : Dawn — p.15',
            },
            {
              id: 'ph-retour',
              term: 'Retour',
              tag: 'entre deux manches',
              body: [
                '1. Reprenez vos jetons d’Énergie sur vos compagnons et sur la case « utilisé » du plateau, et récupérez vos espions chez les autres.',
                '2. Avant la 3ᵉ manche seulement : retirez les jetons de Tour I/II du plateau et distribuez au hasard les jetons III posés sur les cartes Menace.',
                '3. Révélez 2 nouvelles Menaces. Chacun prend un indicateur par déclencheur qu’il n’a pas encore.',
                '4. Ajustez votre main à 5 cartes : défaussez ce que vous voulez, puis piochez ou défaussez jusqu’à 5.',
                '5. Passez le jeton Premier joueur à gauche.',
              ],
              note: 'Les étapes se font toutes en même temps : pas besoin de suivre l’ordre du tour.',
              ref: 'Return — p.15',
            },
          ],
        },
        {
          title: 'Les quatre effets de Crépuscule',
          entries: [
            {
              id: 'cr-compagnon',
              term: 'Jouer 1 compagnon',
              body: [
                'Posez 1 carte de votre main face visible sur un emplacement de compagnon de votre plateau — jamais sur votre esprit primordial.',
                'Emplacement occupé : le compagnon précédent part à la défausse avec tous ses jetons, le jeton de Marche retourne à la réserve, et votre jeton d’Énergie comme l’espion adverse vont sur la case « utilisé ».',
              ],
              ref: 'Phase 1 : Dusk — p.8 · Your Basic board — p.6',
            },
            {
              id: 'cr-aurore',
              term: 'Générer 1 Aurore',
              cost: '1 carte',
              body: [
                'Défaussez 1 carte, montez votre marqueur d’Aurore d’un cran.',
              ],
              warn: 'Maximum 5 Aurores. Au-delà, le surplus est perdu sans compensation.',
              ref: 'Phase 1 : Dusk — p.8',
            },
            {
              id: 'cr-protection',
              term: 'Protéger son groupe d’une Menace',
              body: [
                'Posez 1 de vos jetons de Protection sur une Menace du plateau qui n’en porte pas encore un à vous.',
                'Vous gagnez aussitôt le bonus de Protection de cette Menace, lu en bas à droite de la carte.',
                'Si c’était la dernière Menace de ce déclencheur contre laquelle vous n’étiez pas protégé, rendez l’indicateur à la réserve.',
              ],
              note: 'Plus de jetons disponibles ? Déplacez-en un déjà posé — vous perdez alors la protection d’avant, et reprenez l’indicateur s’il le faut.',
              ref: 'Phase 1 : Dusk — p.8',
            },
            {
              id: 'cr-force',
              term: 'Renforcer son groupe',
              body: ['Avancez votre marqueur de Force d’une case sur la piste de Force.'],
              ref: 'Phase 1 : Dusk — p.8 · Your Basic board — p.6',
            },
          ],
        },
        {
          title: 'Ce qu’on peut faire au Départ',
          entries: [
            {
              id: 'dp-marche',
              term: 'Retirer 1 jeton de Marche',
              cost: '1 Aurore',
              body: [
                'Retirez le jeton de Marche d’un de vos compagnons et rendez-le à la réserve : le compagnon redevient disponible.',
                'Autant de fois que vous avez d’Aurores.',
              ],
              warn: 'Ce n’est PAS un sort. On ne peut donc le faire qu’au Départ avec une Aurore, ou par la capacité d’un compagnon — jamais pendant la Nuit.',
              ref: 'Phase 2 : Departure — p.9',
            },
            {
              id: 'dp-appel',
              term: 'Appel à l’aide',
              cost: '1 Aurore',
              tag: 'sort standard',
              body: ['Piochez 1 carte et gagnez 1 point. Autant de fois que vous voulez.'],
              ref: 'Phase 2 : Departure — p.9',
            },
            {
              id: 'dp-oeil',
              term: 'Ouvrir l’œil',
              cost: '1 Aurore',
              tag: 'sort standard',
              body: ['Défaussez 1 carte et gagnez 1 Errance. Autant de fois que vous voulez.'],
              ref: 'Phase 2 : Departure — p.9',
            },
            {
              id: 'dp-compagnon',
              term: 'Le sort d’un de vos compagnons',
              cost: '1 Aurore',
              body: [
                'Lancez le sort d’un compagnon de votre plateau qui ne porte PAS de jeton de Marche.',
                'Vous ne posez aucun jeton dessus : le compagnon reste disponible.',
              ],
              warn: 'Chaque sort de compagnon ne se lance qu’une fois par phase de Départ.',
              ref: 'Phase 2 : Departure — p.9',
            },
            {
              id: 'dp-ancien',
              term: 'Le sort ancien d’un clan',
              cost: '1 Aurore',
              tag: 'avec les clans',
              body: [
                'Lancez le sort ancien de n’importe quel clan en jeu, le vôtre ou un autre.',
                'Une seule fois par phase de Départ, même avec plusieurs Aurores.',
              ],
              ref: 'Phase 2 : Departure — p.9',
            },
          ],
        },
        {
          title: 'Ce qu’on peut faire la Nuit',
          lead: 'Un jeton par tour, puis c’est au suivant.',
          entries: [
            {
              id: 'nu-energie',
              term: 'Poser 1 jeton d’Énergie',
              body: [
                'Sur l’emplacement d’Énergie d’un de vos compagnons — ou de votre esprit primordial, qui compte comme un compagnon.',
                'Le compagnon ne doit porter ni jeton d’Énergie ni jeton de Marche.',
                'Utilisez ensuite sa capacité.',
              ],
              note: 'Sur l’esprit primordial, vous devez choisir UNE de ses deux options, à gauche ou à droite du « ou ».',
              ref: 'Phase 3 : Night — p.10',
            },
            {
              id: 'nu-espion',
              term: 'Poser 1 espion',
              body: [
                'Sur un compagnon du plateau d’un AUTRE joueur, pour utiliser sa capacité.',
                'Compagnon ordinaire : il doit déjà porter un jeton d’Énergie, et aucun espion.',
                'Esprit primordial : il faut qu’un jeton d’Énergie y soit posé sans espion, OU que la case espion à sa droite soit libre. Un esprit primordial accepte jusqu’à 2 espions par manche.',
              ],
              warn: 'Votre espion doit avoir vu la capacité à l’œuvre : un compagnon qui n’a pas encore servi ce tour-ci ne se copie pas.',
              ref: 'Phase 3 : Night — p.11',
            },
            {
              id: 'nu-marche',
              term: 'Poser 1 jeton de Marche',
              body: [
                'Sur un compagnon qui ne porte ni Énergie ni Marche — et JAMAIS sur votre esprit primordial.',
                'Déplacez ensuite votre figurine d’au plus autant de pas que votre portée, puis faites l’action de la case d’arrivée.',
              ],
              warn: 'Vous ne pouvez pas finir votre mouvement sur la case d’où vous êtes parti. Les figurines des autres ne bloquent rien.',
              note: 'Un compagnon qui vous fait faire une action de forêt par sa capacité ne demande pas de jeton de Marche.',
              ref: 'Phase 3 : Night — p.11',
            },
            {
              id: 'nu-passer',
              term: 'Passer',
              body: [
                'Si vous ne pouvez pas ou ne voulez plus agir.',
                'Vous DEVEZ passer quand tous vos compagnons portent un jeton d’Énergie ou de Marche et qu’il ne vous reste aucun espion.',
                'Une fois passé, on vous saute jusqu’à la fin de la phase.',
              ],
              ref: 'Pass — p.14',
            },
          ],
        },
      ],
    },

    {
      id: 'foret',
      title: 'Les actions de forêt',
      lead: 'Les quatre cases où un jeton de Marche vous emmène, et le sous-marin.',
      icon: 'rooms',
      groups: [
        {
          title: 'Y aller',
          entries: [
            {
              id: 'fo-comment',
              term: 'Faire une action de forêt',
              body: [
                '1. Posez 1 jeton de Marche sur un compagnon libre — jamais sur l’esprit primordial.',
                '2. Déplacez votre figurine d’au plus autant de pas que votre portée. Vous pouvez en gaspiller, mais pas vous arrêter en route pour faire autre chose.',
                '3. Faites l’action de la case d’arrivée. Une action en plusieurs parties se fait en partie, ou pas du tout.',
              ],
              warn: 'On ne termine jamais son mouvement sur sa case de départ. Les autres figurines ne bloquent rien et ne comptent pas comme obstacle.',
              note: 'Une capacité de compagnon qui donne une action de forêt saute entièrement l’étape 1.',
              ref: 'Perform a Forest Action — p.11',
            },
            {
              id: 'fo-portee',
              term: 'Portée',
              body: [
                'Elle se lit sur la piste d’Errance : plus votre marqueur est avancé, plus vous allez loin en un déplacement.',
                'Les paliers de portée de la piste ne sont pas des bonus : les traverser ne donne rien.',
                'Les bonus de la piste, eux, se gagnent dès qu’on les atteint ou qu’on les dépasse. La boucle de fin se reparcourt autant de fois qu’on y revient.',
              ],
              ref: 'Wayfinding track — p.11',
            },
          ],
        },
        {
          title: 'Les quatre actions',
          entries: [
            {
              id: 'fo-etude',
              term: 'Étude',
              tag: 'ramasser du Savoir',
              body: [
                '« Étudier 1× » : défaussez 1 carte de votre main et prenez le Savoir imprimé sur la carte défaussée.',
                'Posez-le sur une réserve de Savoir déjà débloquée, en bas de votre plateau. Chaque réserve ne tient qu’UN Savoir.',
                'Réserve occupée : le Savoir qui s’y trouvait retourne à la réserve générale.',
              ],
              warn: '« Étudier jusqu’à X » veut dire défausser X cartes, même quand ce n’est pas écrit. Sauf mention « gratuitement » ou « du dessus de la pioche ».',
              note: 'Trois Savoirs : rouge pour déjouer les pièges, bleu pour percer les illusions, jaune pour briser les sorts.',
              ref: 'Study Action — p.12',
            },
            {
              id: 'fo-sauvetage',
              term: 'Sauvetage',
              tag: 'libérer une créature',
              body: [
                'Défaussez le nombre et le type de Savoir indiqués sur la créature captive — et, pour une grande créature (pile B), le Savoir supplémentaire imprimé à côté de sa case.',
                'Gagnez aussitôt les points indiqués sur la créature, et prenez la tuile de créature sauvée correspondante.',
                'Rangez la créature sauvée dans votre sous-marin, puis prenez les bonus que la pose déclenche, dans l’ordre que vous voulez.',
                'Posez enfin la tuile de la créature captive au sommet de votre sous-marin, et retournez une nouvelle créature captive sur la case libérée.',
              ],
              warn: 'Un bonus qui en déclenche un autre se résout entièrement avant qu’on reprenne les bonus du sous-marin.',
              note: 'Le Colibri d’Or donne une PAIRE d’oiseaux : deux tuiles à poser.',
              ref: 'Rescue Action — pp.12-13',
            },
            {
              id: 'fo-lutin',
              term: 'Lutin de Lumen',
              tag: 'une tuile facile',
              body: [
                'Prenez 1 lutin de Lumen — le type et la couleur n’ont aucune importance — et rangez-le dans votre sous-marin selon les règles habituelles.',
                'Prenez aussitôt les bonus que la pose déclenche.',
                'En plus, vous pouvez échanger 1 de vos Savoirs contre n’importe quel autre : retirez-en un d’une réserve, prenez celui que vous voulez, posez-le à la place.',
              ],
              warn: 'Cet échange ne compte pas comme « gagner du Savoir » — les menaces qui se déclenchent là-dessus ne s’appliquent pas.',
              ref: 'Lumen Sprite Action — p.14',
            },
            {
              id: 'fo-tour',
              term: 'Tour',
              tag: 'monter en Errance',
              body: [
                'Vous gagnez toujours 1 Errance : l’Errance de base. Avancez votre marqueur d’une case, et prenez le bonus si vous l’atteignez.',
                'En plus, chaque tour porte un effet qui lui est propre, utilisable une fois par action de Tour, avant ou après l’Errance de base.',
                'Vous pouvez renoncer à l’Errance de base, à l’effet du jeton, ou aux deux. Un effet qui a un coût se paie d’abord.',
              ],
              ref: 'Tower Action — p.14',
            },
          ],
        },
        {
          title: 'Le sous-marin',
          lead: 'Tout ce que vous sauvez s’y range, et c’est la pose qui rapporte.',
          entries: [
            {
              id: 'sm-pose',
              term: 'Poser une tuile',
              body: [
                'Chaque tuile doit entrer dans la grille sans déborder, et sans recouvrir une autre tuile, même partiellement.',
                'Votre toute première tuile doit couvrir la case de départ marquée.',
                'Chaque tuile suivante doit toucher par au moins un côté une tuile déjà posée.',
                'Les cases inutilisables ne se couvrent jamais — mais elles comptent comme couvertes pour le bonus d’achèvement.',
              ],
              warn: 'Une tuile posée ne se déplace plus.',
              ref: 'Submarine — p.13',
            },
            {
              id: 'sm-immediat',
              term: 'Bonus immédiat',
              body: [
                'Imprimé dans la soute. Vous le gagnez dès que vous le couvrez ENTIÈREMENT.',
                'Un bonus réparti sur 2 ou 4 cases demande que toutes soient couvertes.',
              ],
              ref: 'Submarine — p.13',
            },
            {
              id: 'sm-achevement',
              term: 'Bonus d’achèvement',
              body: [
                'Il dépend du sous-marin choisi : par colonne (sous-marins 0 et 3), par diagonale (sous-marin 1), ou par zone marquée (sous-marin 2).',
                'Vous le gagnez dès que toutes les cases de la forme sont couvertes.',
              ],
              note: 'Les cases inutilisables comptent comme couvertes pour ce bonus.',
              ref: 'Submarine — p.13',
            },
            {
              id: 'sm-choix',
              term: 'Quel sous-marin prendre',
              body: [
                'Le « 0 » est le plus facile, et c’est celui que le livret conseille pour une première partie.',
                'Le « 1 » est le standard. Les « 2 » et « 3 » sont plus difficiles.',
                'Tout le monde joue avec le même numéro.',
              ],
              ref: 'Setup — p.4',
            },
          ],
        },
      ],
    },

    {
      id: 'menaces',
      title: 'Les quinze Menaces',
      lead: 'Ce que chacune interdit ou coûte, et ce qui la déclenche.',
      icon: 'moments',
      groups: [
        {
          title: 'Comment elles marchent',
          entries: [
            {
              id: 'me-regle',
              term: 'La règle des Menaces',
              body: [
                'Une Menace a toujours la priorité. Si vous ne pouvez pas en payer le coût — points ou cartes — ou en remplir la condition, vous ne faites PAS l’action et vous ne prenez PAS le bonus.',
                'Vos points ne descendent jamais sous 0.',
                'Vous prenez un indicateur de Menace par déclencheur actif contre lequel vous n’êtes pas protégé : c’est un pense-bête, posé à droite de votre plateau.',
              ],
              note: 'Six déclencheurs : esprit primordial, espion, action de Sauvetage, action de Tour, déplacement, gagner du Savoir.',
              ref: 'Threats — p.16 · Threat Card Anatomy — p.7',
            },
          ],
        },
        {
          title: 'Les quinze cartes',
          entries: [
            { id: 'me-1', term: '1 — Prophètes de malheur', body: ['Utiliser un espion : perdez 2 points.', 'Moins de 2 points en réserve : vous ne pouvez pas utiliser d’espion.'], ref: 'Threats — p.31' },
            { id: 'me-2', term: '2 — Sinistre prophétie', body: ['Action de Tour : défaussez 1 carte.', 'Pas de carte à défausser : pas d’action de Tour.'], ref: 'Threats — p.31' },
            { id: 'me-3', term: '3 — Chaînes invisibles', body: ['Sauver une grande créature (B) : 2 points de moins.'], note: 'Une paire de Colibris d’Or compte comme une grande créature.', ref: 'Threats — p.31' },
            { id: 'me-4', term: '4 — Ténèbres éternelles', body: ['Utiliser un esprit primordial, le vôtre ou celui d’un autre : défaussez 1 carte.', 'Pas de carte : ni votre esprit primordial, ni celui d’un autre avec un espion.'], ref: 'Threats — p.31' },
            { id: 'me-5', term: '5 — Orbes du monde souterrain', body: ['Premier Savoir gagné par tour ou par phase : défaussez 1 carte.', 'Une seule carte par tour au maximum, quelle que soit la source du Savoir.'], note: 'S’applique aussi aux phases 1, 2 et 4 : 1 carte pour le premier Savoir de chacune.', ref: 'Threats — p.31' },
            { id: 'me-6', term: '6 — Lune noire', body: ['Chaque Savoir gagné : perdez 1 point.', 'Moins d’un point à dépenser : vous ne pouvez plus gagner de Savoir du tout.'], warn: 'Vaut pour toutes les phases, pas seulement la Nuit.', ref: 'Threats — p.31' },
            { id: 'me-7', term: '7 — Contrôle mental', body: ['Sauver une grande créature (B) : défaussez 2 cartes.', 'Pas 2 cartes : pas de sauvetage de grande créature.'], ref: 'Threats — p.31' },
            { id: 'me-8', term: '8 — Terre empoisonnée', body: ['Sauver une petite créature (A) : posez 1 lutin de Lumen à sa place dans le sous-marin.', 'La tuile de la créature captive va quand même au sommet du sous-marin.'], ref: 'Threats — p.31' },
            { id: 'me-9', term: '9 — Voix des morts', body: ['Utiliser un esprit primordial : il vous faut au moins 1 Savoir « percer les illusions ».'], ref: 'Threats — p.31' },
            { id: 'me-10', term: '10 — Trahison malveillante', body: ['Utiliser un espion : il vous faut au moins 1 Savoir « briser les sorts ».'], ref: 'Threats — p.31' },
            { id: 'me-11', term: '11 — Fumées fétides', body: ['Action de Tour : il vous faut au moins 1 Savoir « déjouer les pièges » pour gagner l’Errance de base.'], note: 'Sans ce Savoir, vous pouvez quand même faire l’effet propre du jeton de Tour, et l’Errance d’une boussole.', ref: 'Threats — p.31' },
            { id: 'me-12', term: '12 — Terrain traître', body: ['Sauvetage : vous ne pouvez sauver que la créature la PLUS PROCHE, en nombre de pas depuis votre position.'], note: 'Plusieurs à égale distance : vous choisissez.', ref: 'Threats — p.31' },
            { id: 'me-13', term: '13 — La lune est morte', body: ['Action de Tour : vous ne pouvez utiliser que la tour la PLUS PROCHE.'], note: 'Plusieurs à égale distance : vous choisissez.', ref: 'Threats — p.31' },
            { id: 'me-14', term: '14 — Vents mordants', body: ['Tout déplacement de 3 pas ou plus : 1 pas de moins.'], note: 'Portée 3 plus 1 de l’esprit primordial fait 4 ; la menace la ramène à 3.', ref: 'Threats — p.31' },
            { id: 'me-15', term: '15 — Gardes renforcés', body: ['Traverser une case de lutin de Lumen : défaussez 1 carte par case traversée.'], warn: 'Un mouvement qui FINIT sur une case de lutin ne coûte rien. Pas de carte : vous ne traversez aucune case de lutin.', ref: 'Threats — p.31' },
          ],
        },
      ],
    },

    {
      id: 'tours',
      title: 'Les effets de Tour',
      lead: 'Ce que chaque jeton ajoute à l’Errance de base.',
      icon: 'markers',
      groups: [
        {
          title: 'Imprimés sur le plateau',
          entries: [
            { id: 'to-p1', term: 'Défausser 2 cartes', body: ['Défaussez 2 cartes pour gagner 1 Errance.'], ref: 'Tower Effects — p.32' },
            { id: 'to-p2', term: 'Savoir contre Errance', body: ['Pour 2 Savoirs sur votre plateau de base, gagnez 1 Errance ; pour 4, gagnez-en 2.'], ref: 'Tower Effects — p.32' },
          ],
        },
        {
          title: 'Jetons de Tour I/II — manches 1 et 2',
          entries: [
            { id: 'to-1', term: 'Point contre lutin', cost: '1 point', body: ['Dépensez 1 point pour sauver 1 lutin de Lumen.'], ref: 'Tower Effects — p.32' },
            { id: 'to-2', term: 'Savoir contre Force', cost: '1 Savoir', body: ['Défaussez 1 Savoir pour renforcer votre groupe et piocher 1 carte.'], ref: 'Tower Effects — p.32' },
            { id: 'to-3', term: 'Trois points et deux pas', body: ['Gagnez 3 points et déplacez-vous de 2 cases, sans action à l’arrivée.'], ref: 'Tower Effects — p.32' },
            { id: 'to-4', term: 'Aurore contre Force et Étude', cost: '1 Aurore', body: ['Dépensez 1 Aurore pour renforcer votre groupe, piocher 1 carte et étudier 1×.'], ref: 'Tower Effects — p.32' },
            { id: 'to-5', term: 'Trois cartes', body: ['Piochez 3 cartes.'], ref: 'Tower Effects — p.32' },
            { id: 'to-6', term: 'Un sort', body: ['Lancez 1 sort.'], ref: 'Tower Effects — p.32' },
            { id: 'to-7', term: 'Jeton de clan contre carte', cost: '1 jeton de clan', body: ['Défaussez 1 jeton de clan pour piocher 1 carte et gagner 1 Errance.'], tag: 'avec les clans', ref: 'Tower Effects — p.32' },
          ],
        },
        {
          title: 'Jetons de Tour III — manche 3',
          entries: [
            { id: 'to-8', term: 'Deux Aurores contre lutin', cost: '2 Aurores', body: ['Dépensez 2 Aurores pour sauver 1 lutin de Lumen et gagner 4 points.'], ref: 'Tower Effects — p.32' },
            { id: 'to-9', term: 'Aurore et Savoir contre compagnon', cost: '1 Aurore et 1 Savoir', body: ['Dépensez 1 Aurore et défaussez 1 Savoir pour jouer 1 compagnon.'], ref: 'Tower Effects — p.32' },
            { id: 'to-10', term: 'Aurore et cartes contre Force', cost: '1 Aurore et 2 cartes', body: ['Dépensez 1 Aurore et défaussez 2 cartes pour renforcer votre groupe et gagner 1 Errance.'], ref: 'Tower Effects — p.32' },
            { id: 'to-11', term: 'Carte contre cinq points', cost: '1 carte', body: ['Défaussez 1 carte pour gagner 5 points.'], ref: 'Tower Effects — p.32' },
          ],
        },
      ],
    },

    {
      id: 'clans',
      title: 'Les sept clans',
      lead: 'La variante : ce que chaque clan ajoute au jeu de base.',
      icon: 'items',
      groups: [
        {
          title: 'Ce qui change',
          entries: [
            {
              id: 'cl-regle',
              term: 'Jouer avec les clans',
              body: [
                'Les règles du jeu de base continuent de s’appliquer partout où les clans ne disent pas le contraire.',
                'Chacun choisit une carte de clan et glisse l’encart correspondant dans son plateau de clan, qui remplace le plateau de base.',
                'Le paquet de compagnons est refait : les compagnons des clans en jeu, plus ceux qui n’ont aucune appartenance.',
                'Un sort ancien par clan en jeu est posé sous les sorts standards du plateau.',
              ],
              warn: 'Chaque particularité de clan coûte 1 carte à défausser, sauf mention « gratuitement ».',
              note: 'Les capacités « à chaque fois » ne s’utilisent que si leur condition était déjà remplie au début de votre tour.',
              ref: 'Playing with Clans — pp.18-20',
            },
            {
              id: 'cl-equipement',
              term: 'Équipement et Inspiration',
              body: [
                'Un compagnon porte au plus 1 boussole et 1 objet magique en équipement, et au plus 1 inspiration.',
                'Les esprits primordiaux n’en reçoivent jamais : ils n’ont pas les cases.',
                'Un compagnon remplacé rend sa boussole et son inspiration à la réserve ; son objet magique part à la défausse des objets.',
              ],
              ref: 'Your Clan board — p.19',
            },
            {
              id: 'cl-espion',
              term: 'Espionner un clan',
              body: [
                'Votre espion peut aussi utiliser l’équipement et l’inspiration du compagnon copié.',
                'Le joueur copié gagne 2 points par marqueur utilisé.',
                'Vous pouvez choisir de n’en utiliser aucun : il ne gagne alors rien.',
              ],
              ref: 'Playing with Clans — p.19',
            },
          ],
        },
        {
          title: 'Les clans, du plus simple au plus corsé',
          entries: [
            {
              id: 'cl-nature',
              term: 'Élémentaires de la Nature',
              tag: 'difficulté 1',
              body: [
                'Particularité : inspirer un compagnon. Défaussez 1 carte, prenez le Savoir qui correspond à l’icône de la carte défaussée et posez-le sur la case Inspiration d’un compagnon.',
                'Une inspiration compte comme 1 Savoir de son type pour un sauvetage, et ne se défausse pas.',
                'Sort ancien « Étincelle de vie » : inspirez 1 de vos compagnons.',
              ],
              warn: 'Une inspiration ne compte jamais comme du Savoir pour les Menaces.',
              ref: 'The Clans — p.20',
            },
            {
              id: 'cl-oiseaux',
              term: 'Érudits Ailés',
              tag: 'difficulté 1',
              body: [
                'Particularité : écrire un almanach. Défaussez 1 carte et posez un almanach sur la case libre la plus à gauche de votre plateau de clan.',
                'Dès lors, remplir la réserve de Savoir à droite d’un almanach ne coûte aucune carte, et vous choisissez le type de Savoir.',
                'Sort ancien « Plume de la connaissance » : écrivez 1 almanach gratuitement.',
              ],
              ref: 'The Clans — p.21',
            },
            {
              id: 'cl-meowmicry',
              term: 'Meowmicry',
              tag: 'difficulté 1',
              body: [
                'Pas de particularité, pas de sort ancien, pas de compagnons à lui : rien que son esprit primordial.',
                'Celui-ci lance le même sort jusqu’à 2 fois, sort ancien compris.',
                'C’est le clan qui ajoute le moins de règles : il sert à alléger une partie à trois ou quatre.',
              ],
              ref: 'The Clans — p.26',
            },
            {
              id: 'cl-libres',
              term: 'Libres Penseurs',
              tag: 'difficulté 2',
              body: [
                'Particularité : charger un objet magique. Défaussez 1 carte, prenez un objet au hasard et posez-le sur un compagnon.',
                'Cinq effets : 1 Errance, 2 points, se déplacer de 2 sans action, étudier 1×, piocher 2 cartes.',
                'Sort ancien « Chaos créatif » : piochez 1 carte et chargez 1 objet magique gratuitement.',
              ],
              note: 'Un compagnon ne porte qu’un objet : en donner un autre défausse l’ancien.',
              ref: 'The Clans — p.22',
            },
            {
              id: 'cl-racines',
              term: 'Rebelles des Racines',
              tag: 'difficulté 2',
              body: [
                'Particularité : produire une boussole. Défaussez 1 carte et posez une boussole sur un compagnon.',
                'Une action de Tour avec un compagnon qui porte déjà une boussole donne 1 Errance de plus.',
                'Sort ancien « Force des racines » : piochez 1 carte et produisez 1 boussole.',
              ],
              note: 'C’est le seul clan dont les compagnons peuvent porter des sorts.',
              ref: 'The Clans — p.23',
            },
            {
              id: 'cl-brasseurs',
              term: 'Maîtres Brasseurs',
              tag: 'difficulté 3',
              body: [
                'Particularité : brasser une potion. Défaussez 1 carte et posez un jeton Potion sur la case la plus basse encore libre de votre casier — 5 au maximum.',
                'Les potions se boivent à l’Aube, à l’étape « piller le casier » : autant qu’on veut, dans l’ordre qu’on veut.',
                '1 Perspicacité : 2 points ou étudier 1×. 2 Lucidité : 1 Errance. 3 Vision de Lumen : 1 lutin et 1 point. 4 Vision nocturne : renforcer son groupe ou se protéger d’une Menace. 5 Prescience : 1 point et un effet au choix parmi les potions 1 à 4.',
              ],
              ref: 'The Clans — p.24 · Phase 4 : Dawn — p.15',
            },
            {
              id: 'cl-pirates',
              term: 'Pirates Fongiques',
              tag: 'difficulté 3',
              body: [
                'Particularité : approvisionner. Défaussez 1 carte, prenez la provision qui correspond à l’icône de Savoir de la carte, posez-la dans votre sous-marin et prenez son bonus.',
                'Eau : 1 Errance. Fruit : étudier 1×. Racines : 2 points ou 3 cartes.',
                'Une case du sous-marin tient 2 provisions du même type : la première forme une pile partielle, la seconde une caisse pleine.',
              ],
              warn: 'Jamais deux piles partielles du même type en même temps : on n’en recommence une qu’une fois les précédentes pleines.',
              ref: 'The Clans — p.25',
            },
          ],
        },
      ],
    },
  ],

  index: [
    {
      term: 'Portée',
      body: [
        'Le nombre maximal de pas d’un déplacement, lu sur la piste d’Errance.',
        'Vous pouvez en gaspiller, mais jamais vous arrêter en chemin pour agir puis repartir.',
      ],
      ref: 'Wayfinding track — p.11',
    },
    {
      term: 'Déplacement sans action',
      body: [
        '« Se déplacer de X pas (sans action) » : vous bougez votre figurine de X pas, mais vous ne faites PAS l’action de la case d’arrivée.',
      ],
      ref: 'Other rules — p.17',
    },
    {
      term: 'Esprit primordial',
      body: [
        'Votre figurine, et en même temps un compagnon à part entière : il occupe une case d’Énergie sur votre plateau.',
        'Il n’accepte JAMAIS de jeton de Marche — seulement un jeton d’Énergie, ou un espion.',
        'Ses deux capacités : « Piochez 3 cartes, gagnez 2 points » et « Piochez 1 carte, déplacez-vous avec portée +1 pour faire une action de forêt ». Vous en choisissez une.',
      ],
      ref: 'Primal Spirits — p.16',
    },
    {
      term: 'Jeton d’Énergie',
      body: [
        'Vous commencez avec 2, et pouvez en gagner 2 de plus par la piste de Force, la piste d’Errance ou le sous-marin.',
        'Un 5ᵉ jeton gagné en bonus se transforme en 4 points.',
      ],
      ref: 'Energy Tokens and Spies — p.16',
    },
    {
      term: 'Espion',
      body: [
        'Vous commencez avec 1, et pouvez en gagner 1 de plus par la piste de Force ou la piste d’Errance.',
        'Un 3ᵉ espion gagné en bonus se transforme en 4 points.',
      ],
      ref: 'Energy Tokens and Spies — p.16',
    },
    {
      term: 'Réserve de Savoir',
      body: [
        'Les emplacements en bas de votre plateau, sous la piste de Force. Chacun tient exactement 1 Savoir.',
        'Vous en avez 2 de débloquées au départ ; la piste de Force en ouvre d’autres, définitivement.',
      ],
      ref: 'Your Basic board — p.6',
    },
    {
      term: 'Bonus permanent',
      body: [
        'Un bonus de la piste de Force relié à une case plutôt que posé dessus.',
        'Il s’active à partir de la fois suivante où vous ferez l’action correspondante.',
        'Un bonus posé SUR la case, lui, est un bonus immédiat : vous le prenez tout de suite.',
      ],
      ref: 'Your Basic board — p.6',
    },
    {
      term: 'Étudier gratuitement',
      body: [
        'Prenez n’importe quel Savoir et posez-le selon les règles habituelles, sans défausser de carte.',
      ],
      ref: 'Study — p.16',
    },
    {
      term: 'Étudier du dessus de la pioche',
      body: [
        'Révélez 1 carte de la pioche et prenez le Savoir qui correspond à son icône.',
        'Posez-le selon les règles habituelles, puis mettez la carte à la défausse.',
      ],
      ref: 'Study — p.16',
    },
    {
      term: 'Capacité « à chaque fois »',
      body: [
        'Une capacité qui se déclenche sur une condition. Vous ne pouvez l’utiliser que si la condition était déjà remplie au début de votre tour.',
        'Y accéder en cours de tour ne suffit pas.',
      ],
      ref: 'Other rules — p.17 · The Clans — p.20',
    },
    {
      term: 'Pioche vide',
      body: ['Mélangez la défausse et reposez-la face cachée comme nouvelle pioche.'],
      ref: 'Pay, discard, draw — p.17',
    },
    {
      term: 'Payer, défausser',
      body: [
        'Ce qu’on paie ou défausse retourne à la réserve générale ; une carte va à la défausse.',
        '« Défausser 1 carte » sans précision veut dire une carte de votre main.',
      ],
      ref: 'Pay, discard, draw — p.17',
    },
    {
      term: 'Jeu de base',
      body: [
        'La partie sans les clans : tous les plateaux sont identiques, et seules les 55 cartes marquées du petit cercle entrent dans le paquet.',
        'C’est ce que le livret recommande pour une première partie, et ce que ce tutoriel déroule.',
      ],
      ref: 'Overview & Game Objective — p.3',
    },
    {
      term: 'Jeton de Tour',
      body: [
        'Les jetons posés sur les tours de la forêt. Les I/II servent aux manches 1 et 2, les III à la manche 3.',
        'Ils sont remplacés pendant le Retour qui précède la 3ᵉ manche.',
      ],
      ref: 'Return — p.15 · Tower Effects — p.32',
    },
    {
      term: 'Créature captive',
      aliases: ['Pile A', 'Pile B'],
      body: [
        'Les tuiles posées sur les cases vertes du plateau. Pile A : petites créatures. Pile B : grandes créatures.',
        'Chacune indique le Savoir qu’il faut pour la sauver, ce qu’elle rapporte, et la forme de la tuile de créature sauvée.',
        'Une grande créature demande en plus le Savoir imprimé à côté de sa case sur le plateau.',
      ],
      ref: 'Rescue Action — p.12',
    },
  ],

  /* ------------------------------------------------------------ matériel */

  components: [
    {
      id: 'plateau',
      name: 'Plateau de jeu',
      qty: '1, recto jour et verso nuit',
      glyph: 'board',
      note: 'Les deux faces sont identiques en jeu : seule l’illustration change. La forêt, les cases de créatures captives, les tours, la piste de points et les sorts standards y sont imprimés.',
      crop: { page: 2, x: 0.060, y: 0.120, w: 0.295, h: 0.150 },
    },
    {
      id: 'plateaux-base',
      name: 'Plateaux de base',
      qty: '4, au verso des plateaux de clan',
      glyph: 'board',
      note: 'Tous identiques, à l’illustration et à la couleur près. C’est le plateau du jeu de base, reconnaissable au petit cercle.',
      crop: { page: 2, x: 0.058, y: 0.710, w: 0.290, h: 0.240 },
    },
    {
      id: 'sous-marins',
      name: 'Plateaux Sous-marin',
      qty: '8, recto-verso — 4 numéros',
      glyph: 'board',
      note: 'Du 0 au 3, du plus facile au plus difficile. Tout le monde joue avec le même numéro. Le 0 est conseillé pour une première partie.',
      crop: { page: 2, x: 0.375, y: 0.742, w: 0.165, h: 0.205 },
    },
    {
      id: 'captives',
      name: 'Créatures captives',
      qty: '20 petites (A) et 24 grandes (B)',
      glyph: 'token',
      tint: '#6fae57',
      note: 'Posées sur les cases vertes du plateau. Chacune dit le Savoir qu’il faut, les points qu’elle rapporte, et la forme de la tuile qu’elle donne une fois sauvée.',
      crop: { page: 2, x: 0.498, y: 0.118, w: 0.428, h: 0.145 },
    },
    {
      id: 'sauvees',
      name: 'Créatures sauvées',
      qty: '50 tuiles',
      glyph: 'token',
      tint: '#c9a227',
      note: '13 de 2 cases, 19 de 3 cases en 2 formes, 18 de 4 cases en 5 formes. Elles se rangent dans le sous-marin.',
      crop: { page: 2, x: 0.505, y: 0.290, w: 0.440, h: 0.115 },
    },
    {
      id: 'lutins',
      name: 'Lutins de Lumen',
      qty: '45 tuiles',
      glyph: 'token',
      tint: '#d9a441',
      note: 'Des tuiles d’une seule case. Leur type et leur couleur n’ont aucune importance : elles servent à boucher les trous du sous-marin.',
      crop: { page: 2, x: 0.585, y: 0.418, w: 0.290, h: 0.040 },
    },
    {
      id: 'cartes',
      name: 'Cartes Compagnon',
      qty: '21 sans clan, 18 par clan — 108 en tout',
      glyph: 'card',
      note: 'Dans Greenwood, « carte » tout court veut toujours dire carte Compagnon. En jeu de base, seules les 55 marquées du petit cercle sont utilisées.',
      crop: { page: 2, x: 0.085, y: 0.332, w: 0.130, h: 0.125 },
    },
    {
      id: 'menaces',
      name: 'Cartes Menace',
      qty: '15',
      glyph: 'card',
      tint: '#c2452b',
      note: 'Cinq entrent en jeu par partie, révélées au fil des manches. Chacune a un déclencheur, un effet négatif et un bonus de Protection.',
      crop: { page: 2, x: 0.315, y: 0.333, w: 0.125, h: 0.125 },
    },
    {
      id: 'tours',
      name: 'Jetons de Tour',
      qty: '11 — 7 « I/II » et 4 « III »',
      glyph: 'token',
      note: 'Posés sur les tours de la forêt. Les I/II servent aux deux premières manches, les III à la troisième.',
      crop: { page: 2, x: 0.275, y: 0.473, w: 0.205, h: 0.085 },
    },
    {
      id: 'marche',
      name: 'Jetons de Marche',
      qty: '20',
      glyph: 'token',
      tint: '#6b8a3a',
      note: 'Posé sur un compagnon, il l’envoie marcher en forêt : il ne sert plus de la nuit. Jamais sur l’esprit primordial.',
      crop: { page: 2, x: 0.11, y: 0.47, w: 0.075, h: 0.085 },
    },
    {
      id: 'savoir',
      name: 'Jetons de Savoir',
      qty: '60 — 20 de chaque couleur',
      glyph: 'token',
      variants: [
        { label: 'Déjouer les pièges', qty: '20', effect: 'Le Savoir rouge. Demandé par les créatures qui sont gardées par des pièges.', tint: '#c2452b' },
        { label: 'Percer les illusions', qty: '20', effect: 'Le Savoir bleu. Demandé par les créatures tenues sous une illusion.', tint: '#3d7fb5' },
        { label: 'Briser les sorts', qty: '20', effect: 'Le Savoir jaune. Demandé par les créatures retenues par un sort.', tint: '#d9a441' },
      ],
      note: 'Rangés dans les réserves de Savoir en bas de votre plateau, une par jeton.',
      crop: { page: 2, x: 0.570, y: 0.472, w: 0.345, h: 0.085 },
    },
    {
      id: 'provisions',
      name: 'Provisions',
      qty: '36 — 12 fruits, 12 eaux, 12 racines',
      glyph: 'token',
      note: 'Du clan des Pirates Fongiques seulement. Elles se rangent dans le sous-marin, deux par case.',
      crop: { page: 2, x: 0.678, y: 0.592, w: 0.255, h: 0.080 },
    },
    {
      id: 'objets',
      name: 'Objets magiques',
      qty: '20 — 5 types',
      glyph: 'token',
      tint: '#d9a441',
      note: 'Du clan des Libres Penseurs seulement. Chaque compagnon n’en porte qu’un.',
      crop: { page: 2, x: 0.375, y: 0.592, w: 0.260, h: 0.080 },
    },
    {
      id: 'boussoles',
      name: 'Boussoles',
      qty: '20',
      glyph: 'token',
      tint: '#6fae57',
      note: 'Du clan des Rebelles des Racines seulement. Un compagnon qui en porte une gagne 1 Errance de plus aux tours.',
      crop: { page: 2, x: 0.225, y: 0.592, w: 0.105, h: 0.058 },
    },
    {
      id: 'figurines',
      name: 'Figurines d’esprit primordial',
      qty: '7, une par clan',
      glyph: 'figure',
      note: 'Votre pion dans la forêt, et votre compagnon le plus précieux. Les figurines des autres ne bloquent jamais votre déplacement.',
      crop: { page: 3, x: 0.052, y: 0.327, w: 0.330, h: 0.070 },
    },
    {
      id: 'energie',
      name: 'Jetons d’Énergie',
      qty: '4 par clan — 28 en tout',
      glyph: 'token',
      note: 'Vous en commencez avec 2 sur votre plateau. Posé sur un compagnon, il déclenche sa capacité.',
      crop: { page: 3, x: 0.085, y: 0.398, w: 0.260, h: 0.062 },
    },
    {
      id: 'espions',
      name: 'Espions',
      qty: '2 par clan — 14 en tout',
      glyph: 'token',
      note: 'Vous en commencez avec 1. Posé sur le compagnon d’un adversaire, il en copie la capacité.',
      crop: { page: 3, x: 0.085, y: 0.475, w: 0.260, h: 0.052 },
    },
    {
      id: 'marqueurs',
      name: 'Marqueurs de piste',
      qty: '4 par clan',
      glyph: 'token',
      variants: [
        { label: 'Marqueur de Force', qty: '1 par clan', effect: 'Sur la piste de Force, en bas du plateau. Il débloque réserves de Savoir, jetons et bonus permanents.', tint: '#6fae57' },
        { label: 'Marqueur d’Errance', qty: '1 par clan', effect: 'Sur la piste d’Errance, en bas du plateau de jeu. Il donne la portée de vos déplacements.', tint: '#d9a441' },
        { label: 'Marqueur d’Aurore', qty: '1 par clan', effect: 'Sur la piste d’Aurore de votre plateau. Maximum 5 ; au-delà, le surplus est perdu.', tint: '#3d7fb5' },
        { label: 'Marqueur de points', qty: '1 par clan', effect: 'Sur la piste de points du plateau de jeu. Il démarre sur la case 5.', tint: '#c2452b' },
      ],
      crop: { page: 3, x: 0.395, y: 0.327, w: 0.555, h: 0.200 },
    },
    {
      id: 'protection',
      name: 'Jetons de Protection',
      qty: '3 par clan — 21 en tout',
      glyph: 'token',
      note: 'Posé sur une carte Menace, il vous en met à l’abri et vous donne son bonus de Protection.',
      crop: { page: 3, x: 0.398, y: 0.475, w: 0.292, h: 0.052 },
    },
    {
      id: 'indicateurs',
      name: 'Indicateurs de Menace',
      qty: '6 par joueur — 24 en tout',
      glyph: 'token',
      tint: '#c2452b',
      note: 'Un pense-bête, posé à droite de votre plateau : il vous rappelle qu’un de vos gestes déclenche une Menace active.',
      crop: { page: 2, x: 0.785, y: 0.712, w: 0.155, h: 0.135 },
    },
    {
      id: 'crepuscule',
      name: 'Jetons de Crépuscule',
      qty: '1 par clan',
      glyph: 'token',
      tint: '#d9a441',
      note: 'Posé chaque manche sur l’effet de Crépuscule que vous renoncez à appliquer.',
      crop: { page: 3, x: 0.755, y: 0.478, w: 0.165, h: 0.048 },
    },
    {
      id: 'aides',
      name: 'Aides de jeu',
      qty: '4',
      glyph: 'card',
      note: 'Elles reprennent les icônes des capacités de compagnon. Le livret y renvoie dès qu’une icône n’est pas claire.',
      crop: { page: 2, x: 0.620, y: 0.702, w: 0.100, h: 0.148 },
    },
    {
      id: 'premier-joueur',
      name: 'Jeton Premier joueur',
      qty: '1',
      glyph: 'token',
      note: 'Il va à la dernière personne qui a vu une Ambrelune, puis passe à gauche à chaque Retour.',
      crop: { page: 2, x: 0.388, y: 0.208, w: 0.075, h: 0.050 },
    },
    {
      id: 'clans-mat',
      name: 'Encarts et cartes de clan',
      qty: '7 encarts, 7 cartes, 7 sorts anciens',
      glyph: 'card',
      note: 'La variante des clans. L’encart se glisse dans le plateau de clan et remplace le plateau de base.',
      crop: { page: 3, x: 0.050, y: 0.082, w: 0.480, h: 0.228 },
    },
    {
      id: 'potions',
      name: 'Casiers et potions',
      qty: '4 casiers, 20 potions',
      glyph: 'token',
      tint: '#b06fb5',
      note: 'Du clan des Maîtres Brasseurs seulement. Les potions se brassent la nuit et se boivent à l’Aube.',
      crop: { page: 2, x: 0.843, y: 0.842, w: 0.105, h: 0.115 },
    },
    {
      id: 'almanachs',
      name: 'Almanachs',
      qty: '20',
      glyph: 'token',
      tint: '#3d7fb5',
      note: 'Du clan des Érudits Ailés seulement. Un almanach rend gratuite la réserve de Savoir à sa droite.',
      crop: { page: 2, x: 0.605, y: 0.862, w: 0.145, h: 0.042 },
    },
  ],

  /* ------------------------------------------------------------ chapitres */

  chapters: [
    {
      id: 'brief',
      title: 'Avant de commencer',
      kind: 'brief',
      goal: 'Comprendre ce qu’on vient faire à Greenwood, et ce qui rapporte des points.',
      steps: [
        {
          id: 'b1',
          kind: 'info',
          title: 'Posez la tablette à côté du plateau',
          body: [
            'Vous allez installer la partie étape par étape, puis jouer votre première nuit en suivant l’écran.',
            'Une étape dit une seule chose à faire. Vous validez quand c’est fait sur la table.',
          ],
          tip: 'Le chronomètre en haut à droite tourne pendant la partie. Vous pouvez le mettre en pause ; il reprend même si vous fermez l’application.',
        },
        {
          id: 'b1b',
          kind: 'info',
          title: 'Le tutoriel est en français, les images sont en anglais',
          body: [
            'Le jeu se joue en français. Les illustrations de ce tutoriel, elles, viennent du livret anglais : le PDF français n’était pas exploitable.',
            'Le bouton VO du bandeau fait le pont. Les termes du jeu y sont soulignés ; tapez dessus et vous lisez le mot anglais tel qu’il apparaît dans l’image.',
          ],
          warn: 'Les noms français sont traduits de l’anglais, pas relevés sur l’édition française. Quelques-uns peuvent différer de votre matériel.',
          ref: 'Greenwood — Rules, livret anglais V2',
        },
        {
          id: 'b2',
          kind: 'info',
          title: 'Où vous êtes, et ce qu’on vous cache',
          crop: { page: 1, x: 0.49, y: 0.24, w: 0.46, h: 0.49 },
          body: [
            'La brochure vend Greenwood comme un paradis : forêt intacte, lac scintillant, créatures magiques à observer au clair de lune.',
            'C’est faux. Les créatures mystiques ont été enlevées à leurs habitats et sont retenues de force, exploitées par les Druides du Haut Cercle pour leurs rituels et leurs potions.',
            'Les clans rebelles appellent à l’aide : on ne renverse Greenwood que de l’intérieur, de nuit, en infiltrant le système.',
          ],
          components: ['plateau'],
          ref: 'Welcome to Greenwood — p.1',
        },
        {
          id: 'b3',
          kind: 'info',
          title: 'Ce que vous jouez',
          body: [
            'Vous êtes l’esprit primordial d’un clan. Vous rassemblez autour de vous un groupe de compagnons, et chacun est une capacité que vous pourrez déclencher.',
            'À votre tour, vous choisissez : utiliser la capacité d’un de vos compagnons, envoyer un espion copier celle d’un adversaire, ou envoyer un compagnon marcher en forêt pour y faire une action.',
            'Tout ce que vous ramassez sert à sauver des créatures captives, qui se rangent ensuite dans votre sous-marin.',
          ],
          components: ['figurines', 'cartes'],
          ref: 'Overview & Game Objective — p.3',
        },
        {
          id: 'b4',
          kind: 'info',
          title: 'Comment on gagne',
          body: [
            'Trois nuits, puis on compte. Le plus de points gagne — pas d’objectif secret, pas de condition cachée.',
            'Les points viennent des créatures sauvées, des bonus croisés sur vos pistes, et des jetons d’Énergie et espions restés inutilisés à l’Aube.',
            'Égalité : c’est le nombre de créatures sauvées qui tranche, lutins de Lumen exclus.',
          ],
          warn: 'Vos points ne descendent jamais sous 0. Une dépense qui vous y ferait passer est simplement impossible.',
          components: ['captives', 'marqueurs'],
          ref: 'Game End — p.17',
        },
        {
          id: 'b5',
          kind: 'info',
          title: 'Vos premières nuits',
          ext: true,
          extSource: 'conseils du livret et habitudes de joueurs',
          body: [
            'Jouez le jeu de base : le livret le recommande lui-même, et les clans ajoutent sept jeux de règles par-dessus.',
            'Prenez le sous-marin « 0 », le plus facile : son bonus d’achèvement se déclenche par colonne.',
            'Regardez les créatures captives du plateau avant de choisir vos actions. Ce sont elles qui disent quel Savoir vous manque.',
            'Montez la piste d’Errance tôt. Sans portée, la forêt est trop grande et vous passerez vos nuits à marcher.',
          ],
          warn: 'Les deux premiers conseils sont du livret ; les deux autres viennent de l’usage. Aucun n’est une règle.',
          ref: 'Overview & Game Objective — p.3',
        },
        {
          id: 'b6',
          kind: 'info',
          title: 'On joue le jeu de base',
          body: [
            'Greenwood se joue de deux façons : le jeu de base, où tous les plateaux sont identiques, et la variante des clans.',
            'Ce tutoriel déroule le jeu de base, puis explique la variante en fin de parcours.',
            'Le matériel du jeu de base porte un petit cercle : les plateaux et les 55 cartes qui le portent.',
          ],
          tip: 'Les sept clans sont décrits dans les aides de jeu, sous « Les sept clans » : leur particularité, leur sort ancien et ce qu’ils ajoutent.',
          components: ['plateaux-base', 'clans-mat'],
          ref: 'Overview & Game Objective — p.3',
        },
      ],
    },

    {
      id: 'materiel',
      title: 'Le matériel',
      kind: 'setup',
      goal: 'Sortir ce qu’il faut, et savoir à quoi sert chaque sorte de jeton.',
      steps: [
        {
          id: 'm1',
          kind: 'take',
          title: 'Sortez le plateau et les plateaux individuels',
          crop: { page: 2, x: 0.05, y: 0.095, w: 0.33, h: 0.19 },
          body: [
            'Le plateau de jeu est recto-verso, face jour et face nuit : à part l’illustration, les deux faces sont identiques.',
            'Chaque joueur prend un plateau de clan et le retourne sur sa face plateau de base, marquée du petit cercle.',
            'Ajoutez les plateaux Sous-marin, recto-verso eux aussi.',
          ],
          components: ['plateau', 'plateaux-base', 'sous-marins'],
          ref: 'Components — p.2',
        },
        {
          id: 'm2',
          kind: 'take',
          title: 'Les créatures et les lutins',
          crop: { page: 2, x: 0.490, y: 0.112, w: 0.460, h: 0.300 },
          body: [
            '20 créatures captives de la pile A, les petites. 24 de la pile B, les grandes.',
            '50 tuiles de créatures sauvées, de 2, 3 ou 4 cases selon la forme.',
            '45 lutins de Lumen, d’une seule case chacun.',
          ],
          components: ['captives', 'sauvees', 'lutins'],
          ref: 'Components — p.2',
        },
        {
          id: 'm3',
          kind: 'take',
          title: 'Les cartes, les menaces et les tours',
          body: [
            '21 cartes Compagnon sans appartenance de clan, et 18 par clan.',
            '15 cartes Menace. 11 jetons de Tour : 7 marqués « I/II » et 4 marqués « III ».',
            '20 jetons de Marche, et les trois couleurs de Savoir à 20 jetons chacune.',
          ],
          components: ['cartes', 'menaces', 'tours', 'marche', 'savoir'],
          ref: 'Components — p.2',
        },
        {
          id: 'm4',
          kind: 'take',
          title: 'Ce qui est à vous',
          crop: { page: 3, x: 0.045, y: 0.320, w: 0.910, h: 0.210 },
          body: [
            'Une figurine d’esprit primordial, 4 jetons d’Énergie, 2 espions, 3 jetons de Protection.',
            'Quatre marqueurs : Force, Errance, Aurore et points. Un jeton de Crépuscule.',
            'Six indicateurs de Menace, et une aide de jeu.',
          ],
          components: ['figurines', 'energie', 'espions', 'protection', 'marqueurs', 'crepuscule', 'indicateurs', 'aides'],
          ref: 'Components — pp.2-3',
        },
        {
          id: 'm5',
          kind: 'info',
          title: 'Ce qui ne sert qu’avec les clans',
          body: [
            'Boussoles, objets magiques, almanachs, potions et casiers, provisions : chacun appartient à un clan précis.',
            'En jeu de base, tout cela reste dans la boîte.',
          ],
          tip: 'Les aides de jeu disent quel clan apporte quoi, sous « Les sept clans ».',
          components: ['boussoles', 'objets', 'almanachs', 'potions', 'provisions'],
          ref: 'Playing with Clans — p.18',
        },
      ],
    },

    {
      id: 'setup-plateau',
      title: 'Mise en place : le plateau',
      kind: 'setup',
      modes: ['tuto', 'setup', 'partie'],
      goal: 'Monter la forêt, les menaces et les créatures captives.',
      steps: [
        {
          id: 'p0',
          kind: 'place',
          title: '0. Le plateau au centre, face au choix',
          body: [
            'Posez le plateau de jeu au milieu de la table, face jour ou face nuit : hors illustration, les deux sont identiques.',
            'La dernière personne à avoir vu une Ambrelune devient premier joueur et prend le jeton Premier joueur.',
          ],
          components: ['plateau', 'premier-joueur'],
          ref: 'General Setup — p.4',
        },
        {
          id: 'p1',
          kind: 'shuffle',
          title: '1. Montez le paquet de compagnons',
          body: [
            'Pour le jeu de base, n’ouvrez que le paquet marqué « Cards for the Basic game ».',
            'Si tout est déjà mélangé, reconnaissez les 55 cartes du jeu de base au petit cercle imprimé dans leur coin inférieur droit.',
            'Mélangez-les en un paquet face cachée, posé à côté du plateau, avec de la place pour une défausse face visible.',
          ],
          warn: 'Dans Greenwood, « carte » tout court veut toujours dire carte Compagnon. Les autres types sont toujours nommés.',
          components: ['cartes'],
          crop: { page: 4, x: 0.335, y: 0.175, w: 0.145, h: 0.130 },
          ref: 'Preparation of the Companion deck — p.4',
        },
        {
          id: 'p2',
          kind: 'place',
          title: '2-3. Les cinq menaces de la partie',
          body: [
            'Pour une première partie, prenez les Menaces 1 à 5 dans cet ordre.',
            'Posez la Menace 1 face visible sur l’emplacement du bas, celui de la manche I.',
            'Posez les Menaces 2 et 3 face cachée sur les deux emplacements de la manche II, et les 4 et 5 sur ceux de la manche III.',
          ],
          tip: 'Les parties suivantes se jouent avec 5 Menaces tirées au hasard, dont une seule révélée au départ.',
          components: ['menaces'],
          crop: { page: 4, x: 0.045, y: 0.555, w: 0.417, h: 0.100 },
          ref: 'General Setup — p.4',
        },
        {
          id: 'p3',
          kind: 'place',
          title: '4. Les jetons de Tour',
          body: [
            'Remettez dans la boîte le jeton de Tour « Défaussez 1 jeton de clan pour gagner 1 Errance » : il ne sert qu’avec les clans.',
            'Mélangez les jetons « I/II » face cachée, et posez-en un au hasard, face visible, sur chacune des 3 cases de tour vides du plateau.',
            'Mélangez ensuite les jetons « III » face cachée, et posez-en 3 au hasard, face cachée, sur les 2 cartes Menace de la manche III.',
          ],
          tip: 'Les jetons de Tour qui restent retournent dans la boîte.',
          components: ['tours'],
          ref: 'General Setup — p.4',
        },
        {
          id: 'p4',
          kind: 'shuffle',
          title: '5. Les créatures captives',
          body: [
            'Mélangez séparément les créatures captives A et les créatures captives B, et posez les deux piles sur les cases grises prévues.',
            'Posez ensuite 1 créature captive prise dans la bonne pile sur chaque case verte marquée A, et sur chaque case verte marquée B.',
          ],
          components: ['captives'],
          crop: { page: 4, x: 0.52, y: 0.145, w: 0.44, h: 0.49 },
          ref: 'General Setup — p.4',
        },
        {
          id: 'p5',
          kind: 'place',
          title: '6. La réserve commune',
          body: [
            'Posez à côté du plateau : les jetons de Marche, les créatures sauvées, les lutins de Lumen, les indicateurs de Menace et les jetons de Savoir.',
          ],
          components: ['marche', 'sauvees', 'lutins', 'indicateurs', 'savoir'],
          ref: 'General Setup — p.4',
        },
      ],
    },

    {
      id: 'setup-perso',
      title: 'Mise en place : votre plateau',
      kind: 'setup',
      modes: ['tuto', 'setup', 'partie'],
      goal: 'Monter son plateau de base, son sous-marin et ses marqueurs.',
      steps: [
        {
          id: 'j1',
          kind: 'take',
          title: '7-8. Votre plateau de base et votre sous-marin',
          body: [
            'Prenez un plateau de base au hasard, celui marqué du petit cercle : ils sont tous identiques, à l’illustration et à la couleur près.',
            'Posez votre plateau Sous-marin à côté.',
          ],
          warn: 'Pour une première partie, tout le monde prend le sous-marin « 0 ». Le « 1 » est le standard, le « 2 » et le « 3 » sont plus difficiles.',
          components: ['plateaux-base', 'sous-marins'],
          ref: 'Personal Setup — p.5',
        },
        {
          id: 'j2',
          kind: 'place',
          title: '9-10. Deux jetons d’Énergie et un espion',
          body: [
            'Prenez 2 jetons d’Énergie et 1 espion de la couleur imprimée sur votre plateau de base : c’est votre couleur.',
            'Posez-les sur les emplacements prévus de votre plateau.',
            'Les 2 jetons d’Énergie restants et le second espion vont dans la réserve, sur le plateau de jeu.',
          ],
          components: ['energie', 'espions'],
          ref: 'Personal Setup — p.5',
        },
        {
          id: 'j3',
          kind: 'place',
          title: '11-12. Crépuscule, Force et Aurore',
          body: [
            'Posez votre jeton de Crépuscule à côté de votre plateau, pour l’instant.',
            'Posez votre marqueur de Force sur la case de départ de la piste de Force, icône de gauche visible.',
            'Réglez votre marqueur d’Aurore sur 0.',
          ],
          components: ['crepuscule', 'marqueurs'],
          ref: 'Personal Setup — p.5',
        },
        {
          id: 'j4',
          kind: 'place',
          title: '13-15. Votre figurine et vos marqueurs sur le plateau',
          body: [
            'Posez votre figurine d’esprit primordial, à votre couleur, sur la case de départ du plateau de jeu.',
            'Posez votre marqueur d’Errance sur la case de départ de la piste d’Errance, icône de gauche visible.',
            'Posez votre marqueur de points sur la case 5 de la piste de points — celle qui est surlignée en rouge.',
          ],
          warn: 'On ne commence pas à 0 point mais à 5 : certaines menaces coûtent des points dès la première nuit.',
          components: ['figurines', 'marqueurs'],
          crop: { page: 5, x: 0.025, y: 0.145, w: 0.46, h: 0.47 },
          ref: 'Personal Setup — p.5',
        },
        {
          id: 'j5',
          kind: 'place',
          title: '16-17. Protections et indicateur de Menace',
          body: [
            'Posez vos 3 jetons de Protection sur l’emplacement prévu, à côté des Menaces.',
            'Prenez l’indicateur de Menace qui correspond au déclencheur de la Menace révélée, et posez-le à droite de votre plateau.',
          ],
          tip: 'L’indicateur ne fait rien par lui-même : c’est un pense-bête, qui vous rappelle qu’un de vos gestes a un prix cette manche.',
          components: ['protection', 'indicateurs'],
          ref: 'Personal Setup — p.5 · Threat Card Anatomy — p.7',
        },
        {
          id: 'j6',
          kind: 'action',
          title: 'Piochez 6 cartes, jouez-en une',
          body: [
            'Chaque joueur pioche 6 cartes du paquet de compagnons.',
            'Chacun en joue 1 comme compagnon, posée face visible sur un emplacement de compagnon de son plateau de base.',
            'Vous gardez les 5 autres en main : c’est votre main de départ.',
          ],
          components: ['cartes'],
          ref: 'Game Start — p.7',
        },
        {
          id: 'j7-solo',
          kind: 'place',
          title: 'En solo : le plateau de l’adversaire imaginaire',
          only: [1],
          body: [
            'Montez la partie comme pour 2 joueurs. L’adversaire imaginaire reçoit 1 plateau de base et 3 jetons d’Énergie, et rien d’autre.',
            'Il ne jouera jamais : son plateau sert uniquement de cible à vos espions.',
          ],
          tip: 'Le barème du solo est dans les aides de jeu, sous « L’enjeu et le décompte ».',
          components: ['plateaux-base', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'j8',
          kind: 'check',
          title: 'Vérifiez avant de commencer',
          body: [
            'Un compagnon joué sur chaque plateau, 5 cartes en main pour chacun.',
            '2 jetons d’Énergie et 1 espion sur chaque plateau, les autres en réserve.',
            'Une Menace face visible, les 4 autres face cachée, les jetons de Tour posés.',
            'Les créatures captives sur toutes les cases vertes, les marqueurs de points sur la case 5.',
          ],
          ref: 'Setup — pp.4-5',
        },
      ],
    },

    {
      id: 'plateau-lecture',
      title: 'Lire votre plateau',
      kind: 'play',
      goal: 'Savoir ce que chaque zone de votre plateau de base contient.',
      steps: [
        {
          id: 'l1',
          kind: 'info',
          title: 'Quatre zones, de haut en bas',
          crop: { page: 6, x: 0.055, y: 0.635, w: 0.6, h: 0.325 },
          body: [
            'En haut à gauche, les 4 effets de Crépuscule. À côté, la piste d’Aurore.',
            'Au milieu, les emplacements de jetons d’Énergie et d’espions, et les 5 emplacements de compagnons.',
            'En bas, la piste de Force et, sous elle, les réserves de Savoir.',
          ],
          components: ['plateaux-base'],
          ref: 'Your Basic board — p.6',
        },
        {
          id: 'l2',
          kind: 'info',
          title: 'La piste de Force',
          body: [
            'Chaque fois que vous renforcez votre groupe, avancez votre marqueur d’une case.',
            'Un bonus posé SUR la case est un bonus immédiat : vous le prenez tout de suite.',
            'Un bonus RELIÉ à la case est un bonus permanent : il s’active à partir de la fois suivante où vous ferez l’action correspondante.',
          ],
          warn: 'Si vous avancez de plusieurs crans d’un coup, vous prenez les bonus de toutes les cases traversées, pas seulement de la dernière.',
          tip: 'Arrivé au bout, chaque cran supplémentaire donne le bonus imprimé en fin de piste.',
          components: ['marqueurs'],
          ref: 'Your Basic board — p.6',
        },
        {
          id: 'l3',
          kind: 'info',
          title: 'Les réserves de Savoir',
          body: [
            'Chaque réserve tient exactement 1 jeton de Savoir. Vous en avez 2 de débloquées au départ.',
            'La piste de Force en ouvre d’autres : une fois ouverte, une réserve l’est pour toute la partie.',
            'Réserves toutes pleines et nouveau Savoir à ranger ? Jetez-en un pour faire de la place.',
          ],
          components: ['savoir'],
          ref: 'Your Basic board — p.6',
        },
        {
          id: 'l4',
          kind: 'info',
          title: 'La piste d’Aurore',
          body: [
            'Vous y accumulez jusqu’à 5 Aurores. Au-delà, le surplus est perdu sans compensation.',
            'Les Aurores se dépensent au Départ, la phase 2.',
          ],
          components: ['marqueurs'],
          ref: 'Your Basic board — p.6 · Phase 2 : Departure — p.9',
        },
        {
          id: 'l5',
          kind: 'info',
          title: 'Votre esprit primordial compte comme un compagnon',
          crop: { page: 6, x: 0.705, y: 0.606, w: 0.265, h: 0.169 },
          body: [
            'Ses deux capacités sont imprimées sur le plateau : « Piochez 3 cartes, gagnez 2 points » et « Piochez 1 carte, déplacez-vous avec portée +1 pour faire une action de forêt ».',
            'Vous en choisissez UNE à chaque activation, à gauche ou à droite du « ou ».',
          ],
          warn: 'Il n’accepte jamais de jeton de Marche. Seulement un jeton d’Énergie — ou l’espion d’un adversaire.',
          components: ['figurines'],
          ref: 'Primal Spirits — p.16',
        },
        {
          id: 'l6',
          kind: 'info',
          title: 'Cinq emplacements de compagnon',
          body: [
            'Si vos 5 emplacements sont pris et que vous jouez un nouveau compagnon, il remplace celui que vous voulez.',
            'Le compagnon remplacé part à la défausse avec tous ses jetons. Le jeton de Marche retourne à la réserve.',
            'Votre jeton d’Énergie et l’espion adverse qui s’y trouvaient vont sur la case « utilisé », en bas à droite du plateau de jeu : ils ne reviennent qu’à la manche suivante.',
          ],
          components: ['cartes', 'energie', 'espions'],
          ref: 'Your Basic board — p.6',
        },
      ],
    },

    {
      id: 'manche',
      title: 'La manche',
      kind: 'play',
      goal: 'Connaître les cinq temps d’une nuit, et leur ordre.',
      steps: [
        {
          id: 'n1',
          kind: 'info',
          title: 'Trois manches, cinq temps chacune',
          crop: { page: 7, x: 0.055, y: 0.618, w: 0.9, h: 0.330 },
          body: [
            'Crépuscule : tous en même temps, vous appliquez 3 des 4 effets de votre plateau.',
            'Départ : tous en même temps, vous dépensez vos Aurores en sorts ou en retraits de jetons de Marche.',
            'Nuit : chacun son tour, dans le sens horaire, jusqu’à ce que tout le monde ait passé.',
            'Aube : vous marquez vos jetons inutilisés. Puis le Retour prépare la manche suivante.',
          ],
          tip: 'Les cinq temps sont dans les aides de jeu, sous « Les cinq temps d’une manche », avec le détail de chacun.',
          ref: 'Gameplay — p.7',
        },
        {
          id: 'n2',
          kind: 'info',
          title: 'Lire une carte Compagnon',
          crop: { page: 7, x: 0.055, y: 0.055, w: 0.44, h: 0.355 },
          body: [
            'Son nom, sa capacité écrite en icônes ET en texte — les deux disent la même chose —, et l’espace d’Énergie en haut.',
            'L’espace d’Énergie porte l’icône du clan du compagnon ; sans icône, la carte n’a pas d’appartenance.',
            'En bas à gauche, l’icône de Savoir : c’est le Savoir que vous prenez quand vous défaussez cette carte pour étudier.',
          ],
          tip: 'Le petit cercle en bas à droite dit que la carte fait partie du jeu de base.',
          components: ['cartes'],
          ref: 'Companion Card Anatomy — p.7',
        },
        {
          id: 'n3',
          kind: 'info',
          title: 'Lire une carte Menace',
          crop: { page: 7, x: 0.5, y: 0.105, w: 0.45, h: 0.3 },
          body: [
            'Son numéro et son nom, son effet en icônes et en texte, et son déclencheur en bas.',
            'Le bonus de Protection, en bas à droite, est ce que vous gagnez en y posant un jeton de Protection.',
            'L’indicateur que vous posez près de votre plateau reprend le déclencheur : il vous rappelle quand y penser.',
          ],
          warn: 'Une Menace a toujours la priorité. Si vous ne pouvez pas en payer le coût, vous ne faites pas l’action du tout.',
          components: ['menaces', 'indicateurs'],
          ref: 'Threat Card Anatomy — p.7 · Threats — p.16',
        },
      ],
    },

    {
      id: 'crepuscule',
      title: 'Phase 1 : le Crépuscule',
      kind: 'play',
      goal: 'Poser son jeton de Crépuscule et appliquer les trois effets restants.',
      steps: [
        {
          id: 'c1',
          kind: 'action',
          title: 'Posez votre jeton de Crépuscule',
          body: [
            'Première manche : posez-le sur l’effet de Crépuscule que vous voulez.',
            'Manches suivantes : déplacez-le sur un AUTRE effet que celui de la manche précédente.',
          ],
          tip: 'À la troisième manche, vous pouvez le reposer sur l’effet de la première : seule la manche d’avant est interdite.',
          components: ['crepuscule'],
          ref: 'Phase 1 : Dusk — p.8',
        },
        {
          id: 'c2',
          kind: 'action',
          title: 'Appliquez les trois effets restants',
          crop: { page: 8, x: 0.055, y: 0.52, w: 0.9, h: 0.44 },
          body: [
            'Les 3 effets que votre jeton ne couvre pas, dans l’ordre que vous voulez.',
            'Vous pouvez choisir de ne pas appliquer un effet. Un effet que vous ne pouvez pas appliquer est simplement perdu.',
            'Tout le monde fait cette phase en même temps.',
          ],
          ref: 'Phase 1 : Dusk — p.8',
        },
        {
          id: 'c3',
          kind: 'info',
          title: 'Jouer 1 compagnon',
          body: [
            'Posez 1 carte de votre main face visible sur un emplacement de compagnon.',
            'Jamais sur votre esprit primordial : il occupe sa propre case.',
          ],
          warn: 'Emplacement déjà pris ? Le compagnon qui s’y trouve part à la défausse avec ses jetons, comme à l’étape « cinq emplacements ».',
          components: ['cartes'],
          ref: 'Phase 1 : Dusk — p.8',
        },
        {
          id: 'c4',
          kind: 'info',
          title: 'Générer 1 Aurore',
          body: [
            'Défaussez 1 carte de votre main et montez votre marqueur d’Aurore d’un cran.',
          ],
          warn: 'Maximum 5 Aurores. Au-delà, le surplus est perdu : inutile d’en générer une sixième.',
          components: ['marqueurs'],
          ref: 'Phase 1 : Dusk — p.8',
        },
        {
          id: 'c5',
          kind: 'info',
          title: 'Protéger votre groupe d’une Menace',
          body: [
            'Posez 1 jeton de Protection sur une Menace qui ne porte pas déjà un des vôtres.',
            'Vous gagnez aussitôt le bonus de Protection imprimé en bas à droite de cette carte.',
            'Si c’était la dernière Menace de ce déclencheur contre laquelle vous n’étiez pas protégé, rendez l’indicateur à la réserve.',
          ],
          tip: 'Plus de jetons disponibles ? Vous pouvez en déplacer un déjà posé — mais vous perdez la protection d’avant, et vous reprenez l’indicateur correspondant.',
          components: ['protection', 'menaces', 'indicateurs'],
          ref: 'Phase 1 : Dusk — p.8',
        },
        {
          id: 'c6',
          kind: 'info',
          title: 'Renforcer votre groupe',
          body: [
            'Avancez votre marqueur de Force d’une case sur la piste de Force.',
            'Prenez les bonus des cases que vous atteignez ou traversez.',
          ],
          components: ['marqueurs'],
          ref: 'Phase 1 : Dusk — p.8 · Your Basic board — p.6',
        },
      ],
    },

    {
      id: 'depart',
      title: 'Phase 2 : le Départ',
      kind: 'play',
      goal: 'Dépenser ses Aurores — ou les garder.',
      steps: [
        {
          id: 'd1',
          kind: 'info',
          title: 'Une Aurore, un geste',
          crop: { page: 9, x: 0.055, y: 0.04, w: 0.44, h: 0.22 },
          body: [
            'Pour chaque Aurore, au choix : retirer 1 jeton de Marche d’un de vos compagnons, ou lancer 1 sort.',
            'Vous pouvez enchaîner les deux, dans l’ordre que vous voulez.',
            'Tout le monde fait cette phase en même temps.',
          ],
          warn: 'Vous n’êtes PAS obligé de dépenser vos Aurores. Une Aurore gardée sert à la manche suivante.',
          components: ['marqueurs'],
          ref: 'Phase 2 : Departure — p.9',
        },
        {
          id: 'd2',
          kind: 'info',
          title: 'Retirer un jeton de Marche',
          body: [
            'Le compagnon avait marché toute la nuit précédente ; l’Aurore l’a remis sur pied.',
            'Retirez son jeton de Marche et rendez-le à la réserve : il redevient disponible.',
          ],
          warn: 'Ce n’est pas un sort. On ne peut donc le faire qu’ici, avec une Aurore, ou par la capacité d’un compagnon — jamais pendant la Nuit.',
          components: ['marche'],
          ref: 'Phase 2 : Departure — p.9',
        },
        {
          id: 'd3',
          kind: 'info',
          title: 'Les deux sorts standards',
          body: [
            'Appel à l’aide : piochez 1 carte et gagnez 1 point. Autant de fois que vous avez d’Aurores.',
            'Ouvrir l’œil : défaussez 1 carte et gagnez 1 Errance. Autant de fois aussi.',
            'Les deux sont imprimés sur le plateau de jeu : ils sont toujours disponibles.',
          ],
          components: ['plateau'],
          ref: 'Phase 2 : Departure — p.9',
        },
        {
          id: 'd4',
          kind: 'info',
          title: 'Le sort d’un de vos compagnons',
          body: [
            'Certains compagnons portent un sort dans leur capacité. Vous pouvez le lancer ici pour 1 Aurore.',
            'Le compagnon ne doit pas porter de jeton de Marche, et vous ne posez aucun jeton dessus.',
          ],
          warn: 'Chaque sort de compagnon ne se lance qu’une seule fois par phase de Départ, même si vous avez beaucoup d’Aurores.',
          components: ['cartes'],
          ref: 'Phase 2 : Departure — p.9',
        },
      ],
    },

    {
      id: 'nuit',
      title: 'Phase 3 : la Nuit',
      kind: 'play',
      goal: 'Jouer son tour : un jeton posé, une capacité déclenchée.',
      steps: [
        {
          id: 'u0-solo',
          kind: 'action',
          title: 'En solo : alimentez le plateau d’en face',
          only: [1],
          body: [
            'Avant de jouer, révélez sur le plateau de l’adversaire imaginaire autant de cartes que le numéro de la manche : 1 à la première, 2 à la deuxième, 3 à la troisième.',
            'Posez 1 jeton d’Énergie sur chacune, comme s’il les avait déjà utilisées.',
            'Ces cartes sont la seule cible de vos espions : sans elles, vos espions ne servent à rien.',
          ],
          warn: 'À faire au début de CHAQUE Nuit, pas seulement à la première. L’adversaire, lui, ne joue jamais.',
          components: ['cartes', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'u1',
          kind: 'info',
          title: 'Chacun son tour, un jeton à la fois',
          crop: { page: 10, x: 0.11, y: 0.2, w: 0.8, h: 0.115 },
          body: [
            'Dans le sens horaire, à partir du premier joueur. À votre tour, vous posez UN jeton — ou vous passez.',
            'Trois jetons possibles : un jeton d’Énergie sur un de vos compagnons, un espion sur celui d’un adversaire, un jeton de Marche pour aller en forêt.',
            'Quand tout le monde a passé, la Nuit est finie.',
          ],
          components: ['energie', 'espions', 'marche'],
          ref: 'Phase 3 : Night — p.10',
        },
        {
          id: 'u2',
          kind: 'action',
          title: 'Poser un jeton d’Énergie',
          crop: { page: 10, x: 0.515, y: 0.385, w: 0.44, h: 0.185 },
          body: [
            'Posez 1 de vos jetons d’Énergie disponibles sur l’espace d’Énergie d’un de vos compagnons — ou de votre esprit primordial.',
            'Le compagnon ne doit porter ni jeton d’Énergie ni jeton de Marche.',
            'Utilisez ensuite sa capacité.',
          ],
          warn: 'Sur l’esprit primordial, vous devez choisir UNE de ses deux options : celle de gauche ou celle de droite du « ou ».',
          components: ['energie', 'cartes'],
          ref: 'Use the ability of one of your Companions — p.10',
        },
        {
          id: 'u3',
          kind: 'info',
          title: 'Une capacité se lit par sections',
          body: [
            'Une capacité peut avoir plusieurs sections, séparées par les barres vertes au-dessus des icônes et par les puces dans le texte.',
            'Vous faites les sections dans l’ordre que vous voulez, et vous pouvez en sauter.',
            'Une section qui a un coût se paie avant d’en profiter ; une section qui pose une condition demande de la remplir.',
          ],
          warn: 'Une fois passé à une autre section, on ne revient pas en arrière. Et dans une section, on peut sauter des effets, jamais un coût ni une condition.',
          components: ['aides'],
          ref: 'Use the ability of one of your Companions — p.10',
        },
        {
          id: 'u4',
          kind: 'action',
          title: 'Poser un espion',
          crop: { page: 11, x: 0.49, y: 0.09, w: 0.46, h: 0.2 },
          body: [
            'Posez 1 espion sur un compagnon du plateau d’un AUTRE joueur, pour en utiliser la capacité.',
            'Compagnon ordinaire : il doit déjà porter un jeton d’Énergie, et pas encore d’espion — ni le vôtre ni celui d’un autre.',
            'Esprit primordial : il faut qu’un jeton d’Énergie y soit posé sans espion dessus, OU que la case espion à sa droite soit libre.',
          ],
          warn: 'Votre espion doit avoir vu la capacité à l’œuvre : un compagnon qui n’a pas encore servi cette manche ne se copie pas.',
          tip: 'Un esprit primordial accepte jusqu’à 2 espions par manche : son jeton d’Énergie, et sa case espion.',
          components: ['espions'],
          ref: 'Use the ability of someone else’s Companion — p.11',
        },
        {
          id: 'u4-solo',
          kind: 'info',
          title: 'En solo, vos espions visent le plateau d’en face',
          only: [1],
          body: [
            'Les cartes révélées sur le plateau de l’adversaire imaginaire portent déjà un jeton d’Énergie : elles sont copiables tout de suite.',
            'Son esprit primordial l’est aussi, par sa case espion.',
            'C’est tout ce que ce plateau fait de la partie : il ne joue pas, il ne marque pas, il ne vous gêne pas.',
          ],
          tip: 'À la première manche il n’y a qu’une carte en face : gardez votre espion pour un tour où elle vaut la peine.',
          components: ['espions', 'cartes'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'u5',
          kind: 'action',
          title: 'Poser un jeton de Marche',
          crop: { page: 11, x: 0.045, y: 0.715, w: 0.44, h: 0.245 },
          body: [
            'Posez 1 jeton de Marche sur un compagnon qui ne porte ni Énergie ni Marche. Le jeton se pose sur le texte de sa capacité.',
            'Déplacez ensuite votre figurine d’au plus autant de pas que votre portée.',
            'Faites enfin l’action de la case d’arrivée. Après ça, votre tour est fini.',
          ],
          warn: 'Jamais sur votre esprit primordial. Et vous ne pouvez pas terminer votre mouvement sur la case d’où vous êtes parti.',
          tip: 'Vous pouvez gaspiller des pas, mais pas vous arrêter en route pour faire autre chose puis repartir.',
          components: ['marche', 'figurines'],
          ref: 'Perform a Forest Action — p.11',
        },
        {
          id: 'u6',
          kind: 'info',
          title: 'La portée vient de la piste d’Errance',
          crop: { page: 11, x: 0.493, y: 0.590, w: 0.457, h: 0.370 },
          body: [
            'La piste d’Errance est en bas du plateau de jeu : elle dit à quelle distance vous savez vous déplacer en une fois.',
            'Les paliers de portée ne sont pas des bonus : les traverser ne donne rien.',
            'Les bonus, eux, se prennent dès qu’on les atteint ou qu’on les dépasse. La boucle de fin se reparcourt autant de fois qu’on y revient.',
          ],
          tip: 'Les autres figurines ne bloquent rien : vous les traversez, et vous pouvez finir à côté d’elles.',
          components: ['marqueurs'],
          ref: 'Wayfinding track — p.11',
        },
        {
          id: 'u7',
          kind: 'info',
          title: 'Passer',
          body: [
            'Si vous ne pouvez plus ou ne voulez plus agir, vous passez.',
            'Vous DEVEZ passer quand tous vos compagnons portent un jeton d’Énergie ou de Marche et qu’il ne vous reste aucun espion.',
            'Une fois passé, on vous saute jusqu’à la fin de la phase.',
          ],
          ref: 'Pass — p.14',
        },
      ],
    },

    {
      id: 'foret',
      title: 'Les actions de forêt',
      kind: 'play',
      goal: 'Savoir ce que donne chacune des quatre cases où l’on peut aller.',
      steps: [
        {
          id: 'f1',
          kind: 'info',
          title: 'Quatre actions, et seulement quatre',
          body: [
            'Étude : ramasser du Savoir. Sauvetage : libérer une créature captive.',
            'Lutin de Lumen : prendre une petite tuile pour le sous-marin.',
            'Tour : monter sur la piste d’Errance, et prendre l’effet du jeton posé là.',
          ],
          tip: 'Le détail des quatre est dans les aides de jeu, sous « Les actions de forêt ».',
          ref: 'Perform a Forest Action — p.12',
        },
        {
          id: 'f2',
          kind: 'action',
          title: 'Étude : du Savoir contre des cartes',
          crop: { page: 12, x: 0.045, y: 0.308, w: 0.441, h: 0.277 },
          body: [
            '« Étudier 1× » : défaussez 1 carte de votre main, et prenez le Savoir imprimé sur la carte défaussée.',
            'Posez-le sur une réserve de Savoir déjà débloquée, en bas de votre plateau.',
            'La réserve était occupée ? Le Savoir qui s’y trouvait retourne à la réserve générale.',
          ],
          warn: '« Étudier jusqu’à X » veut dire défausser X cartes, même quand ce n’est pas écrit. Sauf si c’est « gratuitement » ou « du dessus de la pioche ».',
          components: ['savoir'],
          ref: 'Study Action — p.12',
        },
        {
          id: 'f3',
          kind: 'info',
          title: 'Trois Savoirs, trois couleurs',
          body: [
            'Rouge : déjouer les pièges. Bleu : percer les illusions. Jaune : briser les sorts.',
            'Chaque créature captive dit lequel il faut, et combien.',
          ],
          components: ['savoir', 'captives'],
          ref: 'Study Action — p.12',
        },
        {
          id: 'f4',
          kind: 'action',
          title: 'Sauvetage : la raison d’être du jeu',
          crop: { page: 12, x: 0.5, y: 0.745, w: 0.455, h: 0.185 },
          body: [
            'Défaussez le nombre et le type de Savoir imprimés sur la créature captive — plus, pour une grande créature, le Savoir indiqué à côté de sa case sur le plateau.',
            'Gagnez aussitôt les points de la créature, et prenez la tuile de créature sauvée correspondante.',
            'Rangez-la dans votre sous-marin, puis prenez les bonus que la pose déclenche, dans l’ordre que vous voulez.',
            'Posez enfin la tuile de la créature captive au sommet de votre sous-marin, et remettez une nouvelle créature captive sur la case libérée.',
          ],
          warn: 'Un bonus qui en déclenche un autre se résout entièrement avant qu’on reprenne les bonus du sous-marin.',
          tip: 'Le Colibri d’Or donne une PAIRE d’oiseaux : deux tuiles à poser dans le sous-marin.',
          components: ['captives', 'sauvees', 'savoir'],
          ref: 'Rescue Action — pp.12-13',
        },
        {
          id: 'f5',
          kind: 'action',
          title: 'Lutin de Lumen : une tuile d’une case',
          crop: { page: 14, x: 0.045, y: 0.100, w: 0.440, h: 0.206 },
          body: [
            'Prenez 1 lutin de Lumen — le type et la couleur n’ont aucune importance — et rangez-le dans votre sous-marin.',
            'Prenez aussitôt les bonus que la pose déclenche.',
            'En plus, vous pouvez échanger 1 de vos Savoirs contre n’importe quel autre : retirez-en un d’une réserve, et posez celui que vous voulez à la place.',
          ],
          warn: 'Cet échange ne compte PAS comme « gagner du Savoir » : les Menaces qui se déclenchent là-dessus ne s’appliquent pas.',
          components: ['lutins', 'savoir'],
          ref: 'Lumen Sprite Action — p.14',
        },
        {
          id: 'f6',
          kind: 'action',
          title: 'Tour : monter en Errance',
          crop: { page: 14, x: 0.5, y: 0.325, w: 0.455, h: 0.27 },
          body: [
            'Vous gagnez toujours 1 Errance : l’Errance de base. Avancez votre marqueur d’une case, et prenez le bonus si vous l’atteignez.',
            'En plus, le jeton posé sur cette tour porte un effet qui lui est propre, utilisable une fois par action de Tour.',
            'Vous choisissez l’ordre : l’effet avant ou après l’Errance de base.',
          ],
          tip: 'Vous pouvez renoncer à l’Errance de base, à l’effet du jeton, ou aux deux. Un effet qui a un coût se paie d’abord.',
          components: ['tours', 'marqueurs'],
          ref: 'Tower Action — p.14',
        },
      ],
    },

    {
      id: 'sousmarin',
      title: 'Le sous-marin',
      kind: 'play',
      goal: 'Savoir poser une tuile, et ce que la pose rapporte.',
      steps: [
        {
          id: 's1',
          kind: 'info',
          title: 'Quatre règles de pose',
          crop: { page: 13, x: 0.500, y: 0.040, w: 0.455, h: 0.481 },
          body: [
            'La tuile doit entrer dans la grille sans déborder, et sans recouvrir une autre tuile, même en partie.',
            'Votre première tuile doit couvrir la case de départ marquée.',
            'Chaque tuile suivante doit toucher par au moins un côté une tuile déjà posée.',
            'Les cases inutilisables ne se couvrent jamais.',
          ],
          warn: 'Une tuile posée ne se déplace plus. Ce que vous rangez mal reste mal rangé jusqu’à la fin.',
          components: ['sous-marins'],
          ref: 'Submarine — p.13',
        },
        {
          id: 's2',
          kind: 'info',
          title: 'Bonus immédiat et bonus d’achèvement',
          crop: { page: 13, x: 0.045, y: 0.62, w: 0.44, h: 0.34 },
          body: [
            'Bonus immédiat : imprimé dans la soute, vous le gagnez dès que vous le couvrez entièrement. Un bonus réparti sur plusieurs cases demande qu’elles soient toutes couvertes.',
            'Bonus d’achèvement : il dépend du sous-marin. Par colonne pour les sous-marins 0 et 3, par diagonale pour le 1, par zone marquée pour le 2.',
          ],
          tip: 'Les cases inutilisables comptent comme couvertes pour le bonus d’achèvement : elles ne vous bloquent pas.',
          components: ['sous-marins'],
          ref: 'Submarine — p.13',
        },
        {
          id: 's3',
          kind: 'info',
          title: 'Les bonus s’enchaînent',
          body: [
            'Un bonus du sous-marin peut en déclencher un autre — un cran de Force qui fait traverser une case à bonus, par exemple.',
            'Résolvez entièrement le bonus déclenché avant de revenir aux bonus restants du sous-marin.',
          ],
          ref: 'Rescue Action — p.13',
        },
      ],
    },

    {
      id: 'aube',
      title: 'L’Aube et le Retour',
      kind: 'play',
      goal: 'Marquer ses jetons inutilisés, puis préparer la manche suivante.',
      steps: [
        {
          id: 'a0-solo',
          kind: 'action',
          title: 'En solo : videz le plateau d’en face',
          only: [1],
          body: [
            'À la fin de chaque Nuit, défaussez toutes les cartes du plateau de l’adversaire imaginaire, et reprenez les jetons d’Énergie posés dessus.',
            'Il repart vide : vous le réalimenterez au début de la Nuit suivante, avec une carte de plus.',
          ],
          components: ['cartes', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'a1',
          kind: 'action',
          title: 'Phase 4 : l’Aube',
          body: [
            'Gagnez 1 point par jeton d’Énergie que vous n’avez pas dépensé, et 1 point par espion resté inutilisé.',
            'C’est tout — sauf si le clan des Maîtres Brasseurs est en jeu, auquel cas on boit les potions ici.',
          ],
          warn: 'À la troisième manche, la partie s’arrête ici : il n’y a pas de Retour après cette Aube.',
          components: ['energie', 'espions'],
          ref: 'Phase 4 : Dawn — p.15',
        },
        {
          id: 'a2',
          kind: 'action',
          title: 'Retour, étapes 1 et 2',
          body: [
            'Reprenez tous vos jetons d’Énergie restés sur vos compagnons et sur la case « utilisé » du plateau.',
            'Récupérez vos espions chez les autres joueurs et sur la case « utilisé ». Remettez tout sur votre plateau.',
            'Avant la troisième manche seulement : retirez du plateau les jetons de Tour I/II, et distribuez au hasard sur les cases libres les jetons III posés sur les cartes Menace.',
          ],
          tip: 'Les étapes du Retour se font toutes en même temps : pas besoin de suivre l’ordre du tour.',
          components: ['energie', 'espions', 'tours'],
          ref: 'Return — p.15',
        },
        {
          id: 'a3',
          kind: 'action',
          title: 'Retour, étapes 3 à 5',
          body: [
            'Révélez 2 nouvelles cartes Menace : leurs effets deviennent actifs. Chacun prend un indicateur par déclencheur contre lequel il n’est pas protégé.',
            'Ajustez votre main : défaussez ce que vous voulez, puis piochez ou défaussez jusqu’à avoir exactement 5 cartes.',
            'Le premier joueur passe son jeton à son voisin de gauche.',
          ],
          warn: 'Si votre limite de main a été augmentée en cours de partie, ajustez au nouveau nombre, pas à 5.',
          components: ['menaces', 'indicateurs', 'cartes', 'premier-joueur'],
          ref: 'Return — p.15',
        },
      ],
    },

    {
      id: 'menaces-ch',
      title: 'Les Menaces',
      kind: 'play',
      goal: 'Savoir ce qu’une Menace interdit, et comment s’en protéger.',
      steps: [
        {
          id: 'me1',
          kind: 'info',
          title: 'Une Menace a toujours la priorité',
          body: [
            'Si vous ne pouvez pas payer le coût d’une Menace — points ou cartes — ou en remplir la condition, vous ne faites PAS l’action et vous ne prenez PAS le bonus.',
            'Vos points ne descendent jamais sous 0 : une dépense impossible rend l’action impossible.',
          ],
          components: ['menaces'],
          ref: 'Threats — p.16',
        },
        {
          id: 'me2',
          kind: 'info',
          title: 'Six déclencheurs',
          body: [
            'Utiliser un esprit primordial. Utiliser un espion. Faire une action de Sauvetage.',
            'Faire une action de Tour. Vous déplacer. Gagner du Savoir.',
            'Un indicateur posé près de votre plateau vous rappelle lesquels sont piégés cette manche.',
          ],
          tip: 'Les quinze Menaces sont dans les aides de jeu, sous « Les quinze Menaces », avec leur effet exact.',
          components: ['indicateurs'],
          ref: 'Threats — p.16',
        },
        {
          id: 'me3',
          kind: 'info',
          title: 'S’en protéger coûte un jeton',
          body: [
            'L’effet « Protéger votre groupe » du Crépuscule pose un jeton de Protection sur une Menace : vous n’en subissez plus l’effet, et vous gagnez son bonus de Protection.',
            'Vous n’avez que 3 jetons pour 5 Menaces : il faudra choisir, ou déplacer.',
          ],
          components: ['protection'],
          ref: 'Phase 1 : Dusk — p.8',
        },
      ],
    },

    {
      id: 'fin',
      title: 'La fin de la partie',
      kind: 'debrief',
      goal: 'Savoir quand on compte, et ce qu’on compte.',
      steps: [
        {
          id: 'z1',
          kind: 'info',
          title: 'Trois nuits, et c’est fini',
          body: [
            'La partie s’arrête à la fin de la phase d’Aube de la troisième manche. Il n’y a pas de Retour après celle-là.',
            'Vos points sont déjà sur la piste : vous les avez marqués au fil du jeu.',
          ],
          components: ['marqueurs'],
          ref: 'Game End — p.17',
        },
        {
          id: 'z2',
          kind: 'info',
          title: 'Le plus de points gagne',
          body: [
            'Égalité : le plus grand nombre de créatures sauvées l’emporte, les lutins de Lumen exclus.',
            'Toujours à égalité : on compte les tuiles de créatures captives empilées au sommet du sous-marin.',
            'Encore à égalité : victoire partagée.',
          ],
          components: ['captives', 'sauvees'],
          ref: 'Game End — p.17',
        },
        {
          id: 'z3-solo',
          kind: 'info',
          title: 'En solo, un barème',
          only: [1],
          body: [
            'Jusqu’à 45 points : les Druides ne sont pas particulièrement contrariés.',
            '46 à 65 : ils s’interrogent sur la disparition de quelques créatures.',
            '66 à 85 : on prend note de vos actes dans votre pays.',
            '86 à 104 : beaucoup vous imitent, avec enthousiasme.',
            '105 et plus : vous pouvez vous enorgueillir de la « Libération de Greenwood ».',
          ],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'z4',
          kind: 'info',
          title: 'Et ensuite : les clans',
          body: [
            'Sept clans, chacun avec sa particularité, son sort ancien et ses dix-huit compagnons.',
            'Les règles du jeu de base continuent de s’appliquer partout où le clan ne dit pas le contraire.',
            'Chaque particularité coûte 1 carte à défausser, sauf mention « gratuitement ».',
          ],
          tip: 'Les sept clans sont détaillés dans les aides de jeu, du plus simple au plus corsé.',
          components: ['clans-mat'],
          ref: 'Playing with Clans — pp.18-26',
        },
        {
          id: 'z5',
          kind: 'check',
          title: 'Ce que vous emportez à la table',
          body: [
            'Vous avez toutes les règles du jeu de base : la mise en place, les cinq temps, les quatre actions de forêt, le sous-marin, les Menaces et le décompte.',
            'Ce qui reste, c’est le texte des cartes : il se lit quand elles sortent.',
            'Le bouton Aides de jeu garde l’enjeu, les phases, la forêt, les Menaces, les tours et les clans sous la main ; le bouton Index cherche n’importe quel mot.',
          ],
          tip: 'Le bouton VO montre le mot anglais des illustrations : utile quand une image ne colle pas à ce que vous lisez.',
          ref: 'Glossary & Index — p.32',
        },
      ],
    },

    /* ---------------------------------------------------------------------
     * La partie guidée.
     *
     * Les autres modes enseignent ; celui-ci mène. On ne réexplique pas une
     * règle, on dit ce qu'il faut faire maintenant, et on va jusqu'au
     * décompte. Les trois manches sont écrites en entier parce que le
     * moteur est linéaire : il ne sait pas boucler, donc la Nuit est une
     * suite de tours numérotés qu'on saute dès qu'on a passé.
     * ------------------------------------------------------------------- */

    {
      id: 'pa-depart',
      title: 'Partie guidée',
      kind: 'brief',
      modes: ['partie'],
      goal: 'Savoir ce que ce mode fait à votre place, et ce qu’il attend de vous.',
      steps: [
        {
          id: 'pa0',
          kind: 'info',
          title: 'L’écran mène, vous jouez',
          body: [
            'Ce mode ne vous apprend pas les règles : il déroule une partie entière, de la boîte fermée au décompte final.',
            'À chaque écran, une chose à faire. Vous la faites sur la table, vous validez, l’écran passe à la suite.',
            'Si un point de règle vous échappe en route, le bouton Aides de jeu est là, et l’Index cherche n’importe quel mot.',
          ],
          tip: 'Première partie de votre vie ? Faites plutôt « 1re Partie » d’abord : ce mode-ci suppose que vous savez de quoi on parle.',
        },
        {
          id: 'pa0b',
          kind: 'info',
          title: 'La Nuit se saute dès que vous avez passé',
          body: [
            'Les trois Nuits sont écrites en tours numérotés — cinq à la première manche, six à la deuxième, sept à la troisième.',
            'Vous n’en userez pas forcément autant. Dès que vous avez passé, avancez sans rien faire jusqu’à l’Aube.',
          ],
          warn: 'C’est la seule chose que l’écran ne peut pas deviner à votre place : il ne sait pas combien de jetons il vous reste.',
        },
        {
          id: 'pa0c-solo',
          kind: 'info',
          title: 'En solo, un plateau en face de vous',
          only: [1],
          body: [
            'Vous montez une partie à deux. Le second plateau appartient à un adversaire imaginaire qui ne joue jamais.',
            'Il sert à une seule chose : vos espions y trouvent des compagnons à copier.',
            'L’écran vous dira quand l’alimenter et quand le vider. N’y touchez pas autrement.',
          ],
          components: ['plateaux-base'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'pa0d',
          kind: 'check',
          title: 'Installez la partie',
          body: [
            'Les écrans qui suivent montent le plateau, puis le vôtre.',
            'Ce sont les mêmes que le mode « Mise en Place » : si tout est déjà sur la table, avancez.',
          ],
        },
      ],
    },

    {
      id: 'pa-m1-crep',
      title: 'Manche 1 · Crépuscule',
      kind: 'play',
      modes: ['partie'],
      goal: 'Poser son jeton de Crépuscule et appliquer les trois effets.',
      steps: [
        {
          id: 'pa11',
          kind: 'action',
          title: 'Posez votre jeton de Crépuscule',
          body: [
            'Première manche : vous le posez où vous voulez, sur l’un des quatre effets.',
            'L’effet qu’il couvre est celui que vous n’appliquerez PAS cette manche.',
          ],
          tip: 'Beaucoup couvrent « Protéger d’une Menace » à la première manche : il n’y a qu’une Menace en jeu, et elle est encore supportable.',
          components: ['crepuscule'],
          ref: 'Phase 1 : Dusk — p.8',
        },
        {
          id: 'pa12',
          kind: 'action',
          title: 'Appliquez les trois effets restants',
          body: [
            'Jouer 1 compagnon : une carte de votre main sur un emplacement libre.',
            'Générer 1 Aurore : défaussez 1 carte, montez le marqueur d’un cran.',
            'Protéger d’une Menace : 1 jeton de Protection sur une Menace, et vous prenez son bonus tout de suite.',
            'Renforcer : avancez votre marqueur de Force d’une case, et prenez les bonus traversés.',
          ],
          warn: 'Dans l’ordre que vous voulez, et vous pouvez renoncer à un effet. Celui que couvre votre jeton, lui, est perdu d’office.',
          components: ['cartes', 'marqueurs', 'protection'],
          ref: 'Phase 1 : Dusk — p.8',
        },
        {
          id: 'pa13',
          kind: 'check',
          title: 'Avant de passer au Départ',
          body: [
            'Votre marqueur d’Aurore est-il à jour ?',
            'Si vous avez joué un compagnon, il est bien face visible sur un emplacement, sans jeton dessus.',
            'Si vous avez renforcé, avez-vous pris TOUS les bonus des cases traversées, pas seulement celui d’arrivée ?',
          ],
          ref: 'Your Basic board — p.6',
        },
      ],
    },

    {
      id: 'pa-m1-dep',
      title: 'Manche 1 · Départ',
      kind: 'play',
      modes: ['partie'],
      goal: 'Dépenser ses Aurores, ou les garder pour la nuit suivante.',
      steps: [
        {
          id: 'pa14',
          kind: 'action',
          title: 'Combien avez-vous d’Aurores ?',
          body: [
            'Lisez votre piste d’Aurore et réglez le compteur ci-dessous : c’est votre budget pour cette phase.',
            'Aucune Aurore ? Vous ne faites rien du Départ. Avancez.',
          ],
          widget: {
            kind: 'counter',
            title: 'Vos Aurores',
            min: 0,
            max: 5,
            start: 0,
            unit: 'Aurores',
          },
          warn: 'Rien ne vous oblige à les dépenser. Une Aurore gardée reste là pour la manche suivante.',
          components: ['marqueurs'],
          ref: 'Phase 2 : Departure — p.9',
        },
        {
          id: 'pa15',
          kind: 'action',
          title: 'Dépensez-les, une par une',
          body: [
            'Retirer 1 jeton de Marche d’un de vos compagnons — autant de fois que vous voulez.',
            'Appel à l’aide : 1 carte piochée et 1 point — autant de fois que vous voulez.',
            'Ouvrir l’œil : 1 carte défaussée et 1 Errance — autant de fois que vous voulez.',
            'Le sort d’un de vos compagnons sans jeton de Marche — une seule fois chacun.',
          ],
          warn: 'À la première manche vous n’avez aucun jeton de Marche à retirer : il ne reste que les sorts.',
          tip: 'Les deux sorts standards sont imprimés sur le plateau de jeu, sous les sorts anciens. Ils sont toujours disponibles.',
          components: ['plateau', 'cartes'],
          ref: 'Phase 2 : Departure — p.9',
        },
      ],
    },

    {
      id: 'pa-m1-nuit',
      title: 'Manche 1 · La Nuit',
      kind: 'play',
      modes: ['partie'],
      goal: 'Jouer vos tours jusqu’à ce que vous passiez.',
      steps: [
        {
          id: 'pa16-solo',
          kind: 'action',
          title: 'Alimentez le plateau d’en face',
          only: [1],
          body: [
            'Première manche : révélez 1 carte du paquet sur le plateau de l’adversaire imaginaire.',
            'Posez 1 jeton d’Énergie dessus, pris dans sa réserve de trois.',
          ],
          warn: 'C’est votre seule cible d’espion de la manche. Son esprit primordial en est une deuxième, par sa case espion.',
          components: ['cartes', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'pa17',
          kind: 'action',
          title: 'Tour 1 — posez un jeton, ou passez',
          body: [
            'Un jeton d’Énergie sur un de vos compagnons libres, puis sa capacité.',
            'Un espion sur un compagnon adverse déjà utilisé, puis sa capacité.',
            'Un jeton de Marche sur un compagnon libre, puis déplacement et action de forêt.',
            'Ou vous passez, et votre nuit s’arrête là.',
          ],
          widget: {
            kind: 'choice',
            title: 'Qu’est-ce que vous posez ?',
            options: [
              { label: 'Jeton d’Énergie', outcome: 'La capacité d’un de vos compagnons. Le plus direct, et vous n’en avez que deux.', tint: '#6fae57' },
              { label: 'Espion', outcome: 'La capacité d’un compagnon d’en face. Gratuit pour vous, et vous n’en avez qu’un.', tint: '#3d7fb5' },
              { label: 'Jeton de Marche', outcome: 'Le compagnon part pour la nuit, et vous allez chercher quelque chose en forêt.', tint: '#d9a441' },
              { label: 'Je passe', outcome: 'Votre nuit est finie. Avancez jusqu’à l’Aube sans rien faire des tours suivants.', tint: '#9db8a6' },
            ],
          },
          warn: 'Jamais de jeton de Marche sur votre esprit primordial. Il n’accepte que l’Énergie, ou un espion adverse.',
          components: ['energie', 'espions', 'marche'],
          ref: 'Phase 3 : Night — pp.10-14',
        },
        {
          id: 'pa18',
          kind: 'action',
          title: 'Tour 2 — posez un jeton, ou passez',
          body: [
            'Même choix : Énergie, espion, Marche, ou passer.',
            'Regardez les créatures captives du plateau avant de décider : ce sont elles qui disent quel Savoir vous manque.',
          ],
          tip: 'Votre portée est encore au minimum. La case d’Étude la plus proche vaut souvent mieux qu’un sauvetage hors d’atteinte.',
          components: ['captives', 'savoir'],
          ref: 'Phase 3 : Night — pp.10-14',
        },
        {
          id: 'pa19',
          kind: 'action',
          title: 'Tour 3 — posez un jeton, ou passez',
          body: [
            'Même choix. Pensez à la Menace révélée : si son déclencheur est l’un de vos gestes, le coût se paie avant l’action.',
            'Coût impayable ? L’action est impossible, pas seulement coûteuse.',
          ],
          components: ['menaces', 'indicateurs'],
          ref: 'Threats — p.16',
        },
        {
          id: 'pa20',
          kind: 'action',
          title: 'Tour 4 — posez un jeton, ou passez',
          body: [
            'Même choix. Si vous avez sauvé une créature, elle est déjà dans votre sous-marin et vous en avez pris les bonus.',
            'Sinon, la tuile de la créature captive se pose au sommet du sous-marin, et une nouvelle captive remplace celle que vous avez libérée.',
          ],
          components: ['sous-marins', 'sauvees'],
          ref: 'Rescue Action — pp.12-13',
        },
        {
          id: 'pa21',
          kind: 'action',
          title: 'Tour 5 — posez un jeton, ou passez',
          body: [
            'Dernier tour prévu pour cette manche. Si vous avez encore des jetons après celui-ci, continuez quand même : l’écran compte, pas la règle.',
            'Vous DEVEZ passer quand tous vos compagnons portent un jeton et qu’il ne vous reste aucun espion.',
          ],
          ref: 'Pass — p.14',
        },
      ],
    },

    {
      id: 'pa-m1-aube',
      title: 'Manche 1 · Aube et Retour',
      kind: 'play',
      modes: ['partie'],
      goal: 'Marquer ses jetons inutilisés, puis remonter la table pour la manche 2.',
      steps: [
        {
          id: 'pa22-solo',
          kind: 'action',
          title: 'Videz le plateau d’en face',
          only: [1],
          body: [
            'Défaussez la carte révélée sur le plateau de l’adversaire imaginaire, et reprenez le jeton d’Énergie posé dessus.',
          ],
          components: ['cartes', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'pa23',
          kind: 'action',
          title: 'Aube : comptez ce qui n’a pas servi',
          body: [
            '1 point par jeton d’Énergie resté sur votre plateau.',
            '1 point par espion resté sur votre plateau.',
            'Avancez votre marqueur de points d’autant.',
          ],
          components: ['energie', 'espions', 'marqueurs'],
          ref: 'Phase 4 : Dawn — p.15',
        },
        {
          id: 'pa24',
          kind: 'action',
          title: 'Retour : reprenez vos jetons',
          body: [
            'Récupérez tous vos jetons d’Énergie, sur vos compagnons comme sur la case « utilisé » du plateau de jeu.',
            'Récupérez vos espions, chez l’adversaire comme sur la case « utilisé ».',
            'Remettez tout sur les emplacements de votre plateau.',
          ],
          warn: 'Les jetons de Marche, eux, RESTENT. Ces compagnons-là sont encore partis : seule une Aurore au Départ les ramène.',
          components: ['energie', 'espions', 'marche'],
          ref: 'Return — p.15',
        },
        {
          id: 'pa25',
          kind: 'action',
          title: 'Retour : deux nouvelles Menaces',
          body: [
            'Révélez les 2 cartes Menace de la manche II. Leurs effets sont actifs à partir de maintenant.',
            'Prenez un indicateur de Menace pour chaque déclencheur contre lequel vous n’êtes pas protégé.',
          ],
          components: ['menaces', 'indicateurs'],
          ref: 'Return — p.15',
        },
        {
          id: 'pa26',
          kind: 'action',
          title: 'Retour : refaites votre main à 5 cartes',
          body: [
            'Défaussez de votre main ce que vous voulez.',
            'Puis piochez, ou défaussez encore, jusqu’à avoir exactement 5 cartes.',
          ],
          tip: 'C’est le moment de jeter les cartes dont le Savoir ne vous sert à rien : à la défausse, elles ne valent que leur icône.',
          components: ['cartes'],
          ref: 'Return — p.15',
        },
        {
          id: 'pa27-solo',
          kind: 'check',
          title: 'La table est prête pour la manche 2',
          only: [1],
          body: [
            'Vos jetons d’Énergie et votre espion sont revenus sur votre plateau.',
            'Trois Menaces sont face visible, les indicateurs sont à jour.',
            'Vous avez 5 cartes en main, et le plateau d’en face est vide.',
          ],
        },
        {
          id: 'pa27',
          kind: 'check',
          title: 'La table est prête pour la manche 2',
          only: [2, 3, 4],
          body: [
            'Chacun a repris ses jetons d’Énergie et ses espions.',
            'Trois Menaces sont face visible, les indicateurs sont à jour.',
            'Chacun a 5 cartes en main, et le jeton Premier joueur est passé à gauche.',
          ],
          components: ['premier-joueur'],
          ref: 'Return — p.15',
        },
      ],
    },

    {
      id: 'pa-m2-crep',
      title: 'Manche 2 · Crépuscule',
      kind: 'play',
      modes: ['partie'],
      goal: 'Déplacer son jeton de Crépuscule, puis appliquer les trois effets.',
      steps: [
        {
          id: 'pa28',
          kind: 'action',
          title: 'Déplacez votre jeton de Crépuscule',
          body: [
            'Il DOIT changer d’effet : vous ne pouvez pas le laisser où il était la manche dernière.',
            'L’effet qu’il couvre maintenant est celui que vous sautez cette manche.',
          ],
          warn: 'C’est la seule contrainte du Crépuscule, et c’est celle qu’on oublie le plus.',
          components: ['crepuscule'],
          ref: 'Phase 1 : Dusk — p.8',
        },
        {
          id: 'pa29',
          kind: 'action',
          title: 'Appliquez les trois effets restants',
          body: [
            'Jouer 1 compagnon. Générer 1 Aurore contre 1 carte. Protéger d’une Menace. Renforcer votre groupe.',
            'Trois Menaces sont en jeu maintenant : un jeton de Protection vaut plus cher qu’à la manche 1.',
          ],
          tip: 'Si une Menace vous bloque un geste que vous comptez répéter, protégez-vous-en : le bonus de Protection s’ajoute au confort.',
          components: ['cartes', 'marqueurs', 'protection'],
          ref: 'Phase 1 : Dusk — p.8',
        },
      ],
    },

    {
      id: 'pa-m2-dep',
      title: 'Manche 2 · Départ',
      kind: 'play',
      modes: ['partie'],
      goal: 'Libérer les compagnons partis en Marche, ou lancer des sorts.',
      steps: [
        {
          id: 'pa30',
          kind: 'action',
          title: 'Combien avez-vous d’Aurores ?',
          body: [
            'Réglez le compteur sur votre piste d’Aurore.',
            'Cette fois vous avez des jetons de Marche sur la table : chaque Aurore peut en retirer un.',
          ],
          widget: {
            kind: 'counter',
            title: 'Vos Aurores',
            min: 0,
            max: 5,
            start: 0,
            unit: 'Aurores',
          },
          warn: 'Plafond à 5 Aurores. Au-delà, ce que vous gagnez est perdu : dépensez avant de déborder.',
          components: ['marqueurs'],
          ref: 'Phase 2 : Departure — p.9',
        },
        {
          id: 'pa31',
          kind: 'action',
          title: 'Dépensez-les',
          body: [
            'Retirer 1 jeton de Marche : ce compagnon redevient utilisable cette nuit.',
            'Appel à l’aide : 1 carte et 1 point. Ouvrir l’œil : 1 carte défaussée et 1 Errance.',
            'Le sort d’un compagnon sans jeton de Marche, une fois chacun.',
          ],
          tip: 'Un compagnon libéré, c’est un jeton d’Énergie de plus à placer ce soir. C’est souvent le meilleur emploi d’une Aurore.',
          components: ['marche', 'cartes'],
          ref: 'Phase 2 : Departure — p.9',
        },
      ],
    },

    {
      id: 'pa-m2-nuit',
      title: 'Manche 2 · La Nuit',
      kind: 'play',
      modes: ['partie'],
      goal: 'Jouer vos tours jusqu’à ce que vous passiez.',
      steps: [
        {
          id: 'pa32-solo',
          kind: 'action',
          title: 'Alimentez le plateau d’en face',
          only: [1],
          body: [
            'Deuxième manche : révélez 2 cartes sur le plateau de l’adversaire imaginaire.',
            'Posez 1 jeton d’Énergie sur chacune.',
          ],
          components: ['cartes', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'pa33',
          kind: 'action',
          title: 'Tour 1 — posez un jeton, ou passez',
          body: [
            'Énergie, espion, jeton de Marche, ou passer.',
            'Vous avez plus de compagnons qu’à la manche 1 : regardez ce que chacun fait avant de choisir.',
          ],
          tip: 'Une capacité se lit par sections, séparées par des traits. Chaque section est un effet distinct, dans l’ordre.',
          components: ['energie', 'espions', 'marche'],
          ref: 'Phase 3 : Night — pp.10-14',
        },
        {
          id: 'pa34',
          kind: 'action',
          title: 'Tour 2 — posez un jeton, ou passez',
          body: [
            'Même choix. Vérifiez vos réserves de Savoir : une réserve ne tient qu’un jeton, et un Savoir gagné sans place est perdu.',
            'Débloquer une réserve se fait en montant sur la piste de Force.',
          ],
          components: ['savoir'],
          ref: 'Your Basic board — p.6',
        },
        {
          id: 'pa35',
          kind: 'action',
          title: 'Tour 3 — posez un jeton, ou passez',
          body: [
            'Même choix. Les tours de la forêt portent maintenant leurs jetons de manche II : leur effet a changé.',
            'Une action de Tour donne toujours 1 Errance de base, plus l’effet du jeton.',
          ],
          components: ['tours'],
          ref: 'Tower Action — p.14',
        },
        {
          id: 'pa36',
          kind: 'action',
          title: 'Tour 4 — posez un jeton, ou passez',
          body: [
            'Même choix. Pensez au sous-marin : une tuile doit toucher une tuile déjà posée par au moins un côté.',
            'Une zone entièrement couverte donne son bonus immédiat tout de suite.',
          ],
          components: ['sous-marins'],
          ref: 'Submarine — p.13',
        },
        {
          id: 'pa37',
          kind: 'action',
          title: 'Tour 5 — posez un jeton, ou passez',
          body: [
            'Même choix. Il vous reste peut-être un espion : les compagnons déjà utilisés des autres sont tous copiables.',
          ],
          components: ['espions'],
          ref: 'Use the ability of someone else’s Companion — p.11',
        },
        {
          id: 'pa38',
          kind: 'action',
          title: 'Tour 6 — posez un jeton, ou passez',
          body: [
            'Dernier tour prévu. S’il vous reste des jetons, continuez : la règle ne compte pas les écrans.',
            'Un jeton gardé vaut 1 point à l’Aube — ce n’est pas toujours un mauvais calcul.',
          ],
          ref: 'Pass — p.14',
        },
      ],
    },

    {
      id: 'pa-m2-aube',
      title: 'Manche 2 · Aube et Retour',
      kind: 'play',
      modes: ['partie'],
      goal: 'Compter, puis remonter la table pour la dernière manche.',
      steps: [
        {
          id: 'pa39-solo',
          kind: 'action',
          title: 'Videz le plateau d’en face',
          only: [1],
          body: [
            'Défaussez les 2 cartes révélées, reprenez les jetons d’Énergie posés dessus.',
          ],
          components: ['cartes', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'pa40',
          kind: 'action',
          title: 'Aube : comptez ce qui n’a pas servi',
          body: [
            '1 point par jeton d’Énergie inutilisé, 1 point par espion inutilisé. Avancez votre marqueur.',
          ],
          components: ['energie', 'espions', 'marqueurs'],
          ref: 'Phase 4 : Dawn — p.15',
        },
        {
          id: 'pa41',
          kind: 'action',
          title: 'Retour : jetons, puis les tours',
          body: [
            'Reprenez vos jetons d’Énergie et vos espions, partout où ils sont.',
            'Puis, parce que la manche 3 arrive : retirez du plateau tous les jetons de Tour I/II.',
            'Prenez les 4 jetons III posés sur les cartes Menace et répartissez-les au hasard sur les emplacements de tour libérés.',
          ],
          warn: 'Les jetons de Marche restent en place. Et les jetons de Tour I/II retirés retournent dans la boîte.',
          components: ['energie', 'espions', 'tours'],
          ref: 'Return — p.15',
        },
        {
          id: 'pa42',
          kind: 'action',
          title: 'Retour : Menaces et main',
          body: [
            'Révélez les 2 dernières cartes Menace : il y en a 5 en jeu pour la dernière manche.',
            'Prenez un indicateur pour chaque nouveau déclencheur contre lequel vous n’êtes pas protégé.',
            'Refaites votre main à 5 cartes.',
          ],
          components: ['menaces', 'indicateurs', 'cartes'],
          ref: 'Return — p.15',
        },
        {
          id: 'pa43',
          kind: 'check',
          title: 'La table est prête pour la dernière manche',
          body: [
            'Cinq Menaces face visible, et vos indicateurs à jour.',
            'Quatre jetons de Tour III sur le plateau, les I/II rangés.',
            'Vos jetons repris, votre main à 5 cartes.',
          ],
          tip: 'Regardez le plateau une bonne minute : c’est la dernière nuit, et ce que vous ne sauvez pas maintenant, vous ne le sauverez pas.',
        },
      ],
    },

    {
      id: 'pa-m3-crep',
      title: 'Manche 3 · Crépuscule',
      kind: 'play',
      modes: ['partie'],
      goal: 'Le dernier Crépuscule : il n’y aura pas de manche suivante.',
      steps: [
        {
          id: 'pa44',
          kind: 'action',
          title: 'Déplacez votre jeton, une dernière fois',
          body: [
            'Toujours sur un autre effet que la manche dernière.',
            'Dernière manche : une Aurore que vous ne dépenserez pas ne vaudra rien. Un compagnon joué maintenant n’aura qu’une nuit pour servir.',
          ],
          tip: 'Renforcer son groupe reste payant jusqu’au bout : les bonus de la piste de Force se prennent au passage.',
          components: ['crepuscule', 'marqueurs'],
          ref: 'Phase 1 : Dusk — p.8',
        },
        {
          id: 'pa45',
          kind: 'action',
          title: 'Appliquez les trois effets restants',
          body: [
            'Les quatre mêmes effets, moins celui que couvre votre jeton.',
            'Cinq Menaces sont actives : vérifiez vos indicateurs avant de décider quoi que ce soit.',
          ],
          components: ['indicateurs', 'protection'],
          ref: 'Phase 1 : Dusk — p.8',
        },
      ],
    },

    {
      id: 'pa-m3-dep',
      title: 'Manche 3 · Départ',
      kind: 'play',
      modes: ['partie'],
      goal: 'Vider son budget d’Aurores : elles ne valent plus rien après.',
      steps: [
        {
          id: 'pa46',
          kind: 'action',
          title: 'Dépensez tout',
          body: [
            'Réglez le compteur, puis videz-le : une Aurore gardée à la fin de la partie ne rapporte aucun point.',
            'Libérez vos compagnons en Marche, lancez vos sorts, prenez les cartes et les Errances.',
          ],
          widget: {
            kind: 'counter',
            title: 'Vos Aurores',
            min: 0,
            max: 5,
            start: 0,
            unit: 'Aurores',
          },
          warn: 'C’est le dernier Départ de la partie. Tout ce qui reste sur la piste est perdu.',
          components: ['marqueurs', 'marche'],
          ref: 'Phase 2 : Departure — p.9',
        },
      ],
    },

    {
      id: 'pa-m3-nuit',
      title: 'Manche 3 · La dernière Nuit',
      kind: 'play',
      modes: ['partie'],
      goal: 'Sauver ce qui peut encore l’être.',
      steps: [
        {
          id: 'pa47-solo',
          kind: 'action',
          title: 'Alimentez le plateau d’en face',
          only: [1],
          body: [
            'Troisième manche : révélez 3 cartes sur le plateau de l’adversaire imaginaire, 1 jeton d’Énergie sur chacune.',
            'C’est le plus grand choix d’espionnage de la partie, et le dernier.',
          ],
          components: ['cartes', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'pa48',
          kind: 'action',
          title: 'Tour 1 — posez un jeton, ou passez',
          body: [
            'Énergie, espion, jeton de Marche, ou passer.',
            'Comptez d’abord : combien de sauvetages pouvez-vous encore faire avec le Savoir que vous avez ?',
          ],
          tip: 'Un jeton d’Énergie gardé vaut 1 point. Un sauvetage en vaut davantage, et remplit le sous-marin. Le calcul penche presque toujours du côté du sauvetage.',
          components: ['savoir', 'captives'],
          ref: 'Phase 3 : Night — pp.10-14',
        },
        {
          id: 'pa49',
          kind: 'action',
          title: 'Tour 2 — posez un jeton, ou passez',
          body: [
            'Même choix. Les tours portent leurs jetons III : les effets les plus forts de la partie.',
          ],
          components: ['tours'],
          ref: 'Tower Action — p.14',
        },
        {
          id: 'pa50',
          kind: 'action',
          title: 'Tour 3 — posez un jeton, ou passez',
          body: [
            'Même choix. Le bonus d’achèvement du sous-marin se gagne à la toute fin : regardez s’il est encore atteignable.',
            'Colonne complète pour le sous-marin 0 et 3, diagonale pour le 1, zone marquée pour le 2.',
          ],
          components: ['sous-marins'],
          ref: 'Submarine — p.13',
        },
        {
          id: 'pa51',
          kind: 'action',
          title: 'Tour 4 — posez un jeton, ou passez',
          body: [
            'Même choix. Un lutin de Lumen bouche un trou d’une case et échange un Savoir gratuitement.',
            'Cet échange ne compte pas comme « gagner du Savoir » : aucune Menace ne s’y déclenche.',
          ],
          components: ['lutins'],
          ref: 'Lumen Sprite Action — p.14',
        },
        {
          id: 'pa52',
          kind: 'action',
          title: 'Tour 5 — posez un jeton, ou passez',
          body: [
            'Même choix. Si vous gardez des jetons, ils vaudront 1 point chacun dans un instant.',
          ],
          ref: 'Phase 3 : Night — pp.10-14',
        },
        {
          id: 'pa53',
          kind: 'action',
          title: 'Tour 6 — posez un jeton, ou passez',
          body: [
            'Même choix. Vérifiez une dernière fois les créatures captives à votre portée.',
          ],
          components: ['captives'],
          ref: 'Rescue Action — p.12',
        },
        {
          id: 'pa54',
          kind: 'action',
          title: 'Tour 7 — posez un jeton, ou passez',
          body: [
            'Dernier tour prévu de la partie. S’il vous reste de quoi jouer, jouez.',
            'Quand vous n’avez plus rien à poser, vous DEVEZ passer.',
          ],
          ref: 'Pass — p.14',
        },
      ],
    },

    {
      id: 'pa-fin',
      title: 'Le décompte',
      kind: 'debrief',
      modes: ['partie'],
      goal: 'Compter les derniers points et désigner le vainqueur.',
      steps: [
        {
          id: 'pa55-solo',
          kind: 'action',
          title: 'Videz le plateau d’en face',
          only: [1],
          body: [
            'Défaussez les 3 cartes révélées et reprenez les jetons d’Énergie.',
            'Ce plateau a fini son office.',
          ],
          components: ['cartes', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'pa56',
          kind: 'action',
          title: 'Dernière Aube',
          body: [
            '1 point par jeton d’Énergie inutilisé, 1 point par espion inutilisé.',
            'Avancez votre marqueur une dernière fois.',
          ],
          warn: 'Il n’y a pas de Retour après celle-ci. La partie s’arrête ici.',
          components: ['energie', 'espions', 'marqueurs'],
          ref: 'Game End — p.17',
        },
        {
          id: 'pa57',
          kind: 'action',
          title: 'Le bonus d’achèvement du sous-marin',
          body: [
            'Regardez votre sous-marin : si sa condition est remplie, prenez le bonus imprimé.',
            'Sous-marin 0 et 3 : une colonne entièrement couverte. Sous-marin 1 : une diagonale. Sous-marin 2 : la zone marquée.',
          ],
          components: ['sous-marins'],
          ref: 'Submarine — p.13',
        },
        {
          id: 'pa58-solo',
          kind: 'check',
          title: 'Votre score',
          only: [1],
          body: [
            'Jusqu’à 45 : les Druides ne sont pas particulièrement contrariés.',
            '46 à 65 : ils s’interrogent sur la disparition de quelques créatures.',
            '66 à 85 : on prend note de vos actes dans votre pays.',
            '86 à 104 : beaucoup vous imitent, avec enthousiasme.',
            '105 et plus : vous pouvez vous enorgueillir de la « Libération de Greenwood ».',
          ],
          tip: 'Pour viser plus haut : montez la piste de Force tôt, débloquez vos réserves de Savoir, et ne laissez jamais une Aurore se perdre au plafond.',
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'pa58',
          kind: 'check',
          title: 'Qui gagne',
          only: [2, 3, 4],
          body: [
            'Le plus de points l’emporte.',
            'Égalité : le plus de créatures sauvées, les lutins de Lumen exclus.',
            'Toujours égalité : le plus de tuiles de créatures captives au sommet du sous-marin. Sinon, victoire partagée.',
          ],
          components: ['sauvees', 'captives'],
          ref: 'Game End — p.17',
        },
        {
          id: 'pa59',
          kind: 'info',
          title: 'La prochaine fois',
          body: [
            'Vous venez de jouer une partie entière du jeu de base. La suite, ce sont les clans : sept particularités, sept sorts anciens, et dix-huit compagnons chacun.',
            'Les sept sont décrits dans les aides de jeu, du plus simple au plus corsé. Les Élémentaires de la Nature sont faits pour une première fois.',
          ],
          tip: 'Changez aussi de sous-marin : le 0 est le plus facile, les autres demandent de poser vos tuiles autrement.',
          components: ['clans-mat', 'sous-marins'],
          ref: 'Playing with Clans — pp.18-26',
        },
      ],
    },

    {
      id: 'rp',
      title: 'Reprendre la partie',
      kind: 'setup',
      modes: ['reprise'],
      goal: 'Remonter une partie laissée en plan.',
      steps: [
        {
          id: 'rp1',
          kind: 'info',
          title: 'Greenwood n’a pas de sauvegarde',
          body: [
            'Rien n’est prévu pour ranger une partie en cours : tout se lit sur la table, et tout doit y rester.',
            'Ce rappel sert à vérifier que rien n’a bougé, dans l’ordre où ça compte.',
          ],
        },
        {
          id: 'rp2',
          kind: 'check',
          title: 'La manche et le premier joueur',
          body: [
            'Quelle manche ? Comptez les Menaces face visible : 1 à la première manche, 3 à la deuxième, 5 à la troisième.',
            'Les jetons de Tour disent la même chose : I/II aux deux premières manches, III à la troisième.',
            'Qui a le jeton Premier joueur ?',
          ],
          components: ['menaces', 'tours', 'premier-joueur'],
        },
        {
          id: 'rp3',
          kind: 'check',
          title: 'Chaque plateau individuel',
          body: [
            'Les jetons d’Énergie et les espions posés sur les compagnons, à qui ils sont, et ceux qui restent disponibles.',
            'Les jetons de Marche : ces compagnons-là ne servent plus cette nuit.',
            'Le jeton de Crépuscule, les marqueurs de Force et d’Aurore, les réserves de Savoir remplies.',
          ],
          components: ['energie', 'espions', 'marche', 'crepuscule', 'savoir'],
        },
        {
          id: 'rp4',
          kind: 'check',
          title: 'Le plateau de jeu',
          body: [
            'Les figurines dans la forêt, les marqueurs d’Errance et de points.',
            'Les créatures captives encore en place, et les cases vides.',
            'Les jetons de Protection posés sur les Menaces, et les indicateurs près de chaque plateau.',
          ],
          components: ['figurines', 'marqueurs', 'captives', 'protection', 'indicateurs'],
        },
        {
          id: 'rp4-solo',
          kind: 'check',
          title: 'En solo : le plateau d’en face',
          only: [1],
          body: [
            'Combien de cartes y sont révélées ? Une à la première manche, deux à la deuxième, trois à la troisième : c’est un autre moyen de retrouver où vous en êtes.',
            'Chacune doit porter un jeton d’Énergie. Celles où il manque sont celles que vos espions ont déjà copiées.',
          ],
          components: ['cartes', 'energie'],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'rp5',
          kind: 'check',
          title: 'Les mains, et à qui le tour',
          body: [
            'Chacun doit avoir sa main, et personne ne doit l’avoir mélangée avec la défausse.',
            'Qui a déjà passé ? Un joueur qui a passé ne rejoue plus de la nuit.',
            'Reprenez au joueur suivant dans le sens horaire.',
          ],
          components: ['cartes'],
        },
      ],
    },

    {
      id: 'r-manche',
      title: 'La manche',
      kind: 'play',
      modes: ['recap'],
      goal: 'Retrouver l’ordre d’une nuit et ce que chaque jeton permet.',
      steps: [
        {
          id: 'rr0',
          kind: 'info',
          title: 'Ce qu’on cherche à faire',
          body: [
            'Trois nuits, puis le plus de points gagne. Pas d’objectif secret.',
            'Les points viennent des créatures sauvées, des bonus croisés sur vos pistes, et des jetons restés inutilisés à l’Aube.',
            'Tout ce que vous ramassez — le Savoir surtout — sert à sauver des créatures et à remplir le sous-marin.',
          ],
          ref: 'Game End — p.17',
        },
        {
          id: 'rr1',
          kind: 'info',
          title: 'Crépuscule, Départ',
          body: [
            'Crépuscule, tous en même temps : posez votre jeton sur un autre effet que la manche d’avant, puis appliquez les 3 restants.',
            'Les 4 effets : jouer 1 compagnon, générer 1 Aurore contre 1 carte, protéger son groupe d’une Menace, renforcer son groupe.',
            'Départ, tous en même temps : chaque Aurore retire 1 jeton de Marche ou lance 1 sort. Rien ne vous oblige à les dépenser.',
          ],
          ref: 'Phases 1-2 — pp.8-9',
        },
        {
          id: 'rr1-solo',
          kind: 'info',
          title: 'En solo, les deux gestes à ne pas oublier',
          only: [1],
          body: [
            'Au début de chaque Nuit : révélez sur le plateau d’en face autant de cartes que le numéro de la manche, et posez 1 jeton d’Énergie sur chacune.',
            'À la fin de chaque Nuit : défaussez-les toutes et reprenez les jetons.',
            'Entre les deux, ce plateau ne fait rien d’autre que servir de cible à vos espions.',
          ],
          ref: 'Solo Rules — p.17',
        },
        {
          id: 'rr2',
          kind: 'info',
          title: 'Nuit : un jeton par tour',
          body: [
            'Jeton d’Énergie : la capacité d’un de vos compagnons. Espion : celle d’un compagnon adverse déjà utilisé.',
            'Jeton de Marche : le compagnon part marcher, vous bougez de votre portée et faites l’action d’arrivée.',
            'Passer est définitif. Quand tout le monde a passé, c’est l’Aube.',
          ],
          ref: 'Phase 3 : Night — pp.10-14',
        },
        {
          id: 'rr3',
          kind: 'info',
          title: 'Les quatre actions de forêt',
          body: [
            'Étude : défaussez 1 carte, prenez son Savoir, rangez-le dans une réserve débloquée.',
            'Sauvetage : défaussez le Savoir demandé, prenez les points et la tuile, rangez-la dans le sous-marin.',
            'Lutin : 1 tuile d’une case, plus un échange de Savoir gratuit.',
            'Tour : 1 Errance de base, plus l’effet du jeton de cette tour.',
          ],
          ref: 'Forest Actions — pp.12-14',
        },
        {
          id: 'rr4',
          kind: 'info',
          title: 'Le sous-marin',
          body: [
            'Première tuile sur la case de départ ; chaque suivante doit toucher une tuile posée par au moins un côté.',
            'Jamais de débordement, jamais de recouvrement, jamais de case inutilisable couverte.',
            'Bonus immédiat dès qu’il est entièrement couvert ; bonus d’achèvement selon la forme de votre sous-marin.',
          ],
          ref: 'Submarine — p.13',
        },
        {
          id: 'rr5',
          kind: 'info',
          title: 'Aube et Retour',
          body: [
            'Aube : 1 point par jeton d’Énergie et par espion inutilisé. À la 3ᵉ manche, la partie s’arrête ici.',
            'Retour : reprenez Énergie et espions, remplacez les jetons de Tour avant la 3ᵉ manche, révélez 2 Menaces, ajustez à 5 cartes, passez le jeton Premier joueur à gauche.',
          ],
          ref: 'Phase 4 et Return — p.15',
        },
        {
          id: 'rr6',
          kind: 'info',
          title: 'Les pièges à ne pas oublier',
          body: [
            'Une Menace a toujours la priorité : coût impayable, action impossible.',
            'Maximum 5 Aurores ; le surplus est perdu.',
            'Jamais de jeton de Marche sur l’esprit primordial.',
            'Une réserve de Savoir ne tient qu’un jeton : il faut jeter pour faire de la place.',
          ],
          ref: 'Threats — p.16 · Your Basic board — p.6',
        },
      ],
    },
  ],
}
