import type { Tutorial } from '../engine/types'

export const mageknight: Tutorial = {
  "id": "mageknight",
  "title": "Mage Knight Ultimate",
  "tagline": "Première reconnaissance · Au-delà du portail",
  "contentVersion": "1.0.0",
  "publisher": "WizKids · Intrafin",
  "author": "Vlaada Chvátil",
  "minutes": 180,
  "players": {
    "min": 1,
    "max": 1,
    "recommended": 1,
    "labels": {
      "1": "Solo"
    }
  },
  "source": {
    "pdf": "d1-mage-knight-jeu-de-plateau-regle.pdf",
    "assetId": "mageknight",
    "pageOffset": 0,
    "credit": "Mage Knight Board Game, Vlaada Chvátil © WizKids. Illustrations du Guide du jeu pas à pas fourni, certaines cartes illustrées en anglais. Règles Ultimate p. 15, 17 et 19. Règles solo du livret de règles, scénario Première reconnaissance. Usage privé."
  },
  "theme": {
    "bg": "#101c22",
    "bg2": "#172931",
    "bg3": "#203841",
    "stroke": "#50666a",
    "strokeSoft": "#30464c",
    "fg": "#fff6e3",
    "fgDim": "#d4dfdc",
    "fgFaint": "#a8bebb",
    "accent": "#ffcd80",
    "accent2": "#80d5c6",
    "accentInk": "#19252b"
  },
  "cover": {
    "page": 1,
    "x": 0.14,
    "y": 0.0194,
    "w": 0.7229,
    "h": 0.1656
  },
  "scope": {
    "covered": [
      "L’enjeu du scénario : trouver la cité avant la fin de la deuxième nuit",
      "La mise en place de Première reconnaissance en solo, boîte Ultimate VF",
      "Le territoire de départ, l’orientation des tuiles et l’installation des sites",
      "Le tour complet : début, déplacement, action, fin de tour et pioche",
      "Le joueur fantôme, son paquet et ce qu’il décide à votre place",
      "Explorer : prix d’entrée, patrouilles, découverte d’une tuile, retrait forcé",
      "Les quatorze sites du scénario, de la mine de cristal à la cité",
      "Recruter, activer, piller, soigner, épuiser une unité",
      "Le combat en quatre temps : tir, parade, dégâts, riposte",
      "Les dix pouvoirs ennemis, résistances élémentaires comprises",
      "La Renommée, la Réputation et les niveaux pairs et impairs",
      "Les cartes couchées, la Source, le mana, les cristaux, Sorts et Artefacts",
      "Le changement de manche, les tactiques et les quatre manches du scénario",
      "Le décompte solo et les réalisations qui comptent",
      "Le rappel des règles et la reprise après une pause entre deux tours",
      "Le tour, les sites, le combat, les ennemis, la progression et le butin en aides consultables en partie"
    ],
    "skipped": [
      "Les extensions et les cartes promotionnelles",
      "Les scénarios de conquête de cité, coopératifs et compétitifs",
      "Le texte de chaque Action avancée, Sort et Artefact, qui se lit quand la carte sort",
      "Les autres héros et les compétences qui leur sont propres"
    ]
  },
  "brief": {
    "pitch": [
      "De l’autre côté du portail, les routes de l’Empire atlante ont disparu avec les cartes. Le Conseil du Néant veut savoir où se trouve la cité. Vous avez jusqu’à la fin de la deuxième nuit."
    ],
    "win": [
      "Révélez la tuile de la cité avant la fin de la quatrième manche. Sa découverte déclenche la fin de partie. Vous restez hors de ses murs."
    ],
    "doing": [
      "Avec les mêmes cinq cartes, vous allez payer la route, convaincre des recrues et vous défendre. Celle que vous dépensez pour franchir une colline risque de vous manquer au pied du rempart."
    ],
    "traps": [
      "Une pioche vide ne se remélange pas en cours de manche.",
      "Le fantôme mesure le temps. Il ne se déplace jamais."
    ],
    "first": [
      "Repérez la clairière et la mine. Choisissez votre route après avoir vu vos cartes."
    ]
  },
  "components": [
    {
      "id": "depart",
      "glyph": "tile",
      "name": "Départ A",
      "qty": "1",
      "note": "Le portail touche le littoral.",
      "crop": {
        "page": 3,
        "x": 0.0571,
        "y": 0.7688,
        "w": 0.2643,
        "h": 0.2
      }
    },
    {
      "id": "bord",
      "glyph": "tile",
      "name": "Tuiles Campagne",
      "qty": "8",
      "note": "Dos vert, numéros 1 à 8.",
      "crop": {
        "page": 3,
        "x": 0.6714,
        "y": 0.7591,
        "w": 0.2871,
        "h": 0.2118
      }
    },
    {
      "id": "joint",
      "glyph": "tile",
      "name": "Tuiles centrales",
      "qty": "3",
      "note": "Dos brun, dont une cité.",
      "crop": {
        "page": 3,
        "x": 0.4029,
        "y": 0.7645,
        "w": 0.1943,
        "h": 0.0699
      }
    },
    {
      "id": "pions",
      "glyph": "token",
      "name": "Ennemis",
      "qty": "6 piles",
      "note": "Orques verts, draconiens rouges, forteresses grises, tours violettes, monstres bruns, citadins blancs à écarter.",
      "crop": {
        "page": 4,
        "x": 0.3529,
        "y": 0.0753,
        "w": 0.5257,
        "h": 0.0527
      },
      "variants": [
        {
          "label": "Fortifié",
          "effect": "Seul le Siège peut le tuer avant la parade. Dans une tour ou forteresse il devient doublement fortifié, donc aucun tir. En attaque finale, toutes vos attaques restent valables.",
          "crop": {
            "page": 11,
            "x": 0.5529,
            "y": 0.8183,
            "w": 0.0986,
            "h": 0.0731
          }
        },
        {
          "label": "Vif",
          "effect": "Doublez la Parade nécessaire. Une attaque de 3 demande 6 Parade et cause seulement 3 dégâts si elle passe.",
          "crop": {
            "page": 11,
            "x": 0.8643,
            "y": 0.3075,
            "w": 0.0943,
            "h": 0.072
          }
        },
        {
          "label": "Brutal",
          "effect": "Doublez les dégâts si le coup passe. Attaque 4 demande 4 Parade, sinon 8 dégâts.",
          "crop": {
            "page": 11,
            "x": 0.8643,
            "y": 0.3946,
            "w": 0.0943,
            "h": 0.0731
          }
        },
        {
          "label": "Toxique",
          "effect": "Pour chaque Blessure prise en main, ajoutez aussi une Blessure à la défausse. Une troupe blessée reçoit deux Blessures.",
          "crop": {
            "page": 11,
            "x": 0.8643,
            "y": 0.4785,
            "w": 0.0943,
            "h": 0.0742
          }
        },
        {
          "label": "Paralysie",
          "effect": "Détruisez toute unité blessée par ce coup. À la première Blessure du héros reçue de ce coup, défausse ses cartes non Blessure en main.",
          "crop": {
            "page": 11,
            "x": 0.8643,
            "y": 0.6075,
            "w": 0.0943,
            "h": 0.0742
          }
        },
        {
          "label": "Invocation",
          "effect": "Au début des parades, tirez un brun pour remplacer l’invocateur pendant Parade et Dégâts. Défaussez le brun sans gain puis attaque l’invocateur initial.",
          "crop": {
            "page": 11,
            "x": 0.8643,
            "y": 0.743,
            "w": 0.0943,
            "h": 0.0742
          }
        },
        {
          "label": "Résistance",
          "effect": "Additionnez les attaques du type résisté, divisez par deux en arrondissant vers le bas. Ajoutez le reste à pleine valeur. Face à une résistance physique, 5 physiques et 2 de feu valent 4.",
          "crop": {
            "page": 11,
            "x": 0.8643,
            "y": 0.0742,
            "w": 0.0943,
            "h": 0.072
          }
        }
      ]
    },
    {
      "id": "ruine",
      "glyph": "token",
      "name": "Ruines",
      "qty": "1 pile",
      "note": "Hexagones jaunes.",
      "crop": {
        "page": 4,
        "x": 0.6714,
        "y": 0.1419,
        "w": 0.0686,
        "h": 0.0516
      }
    },
    {
      "id": "piste",
      "glyph": "board",
      "name": "Renommée et Réputation",
      "qty": "1",
      "note": "Deux marqueurs distincts.",
      "crop": {
        "page": 6,
        "x": 0.0629,
        "y": 0.0624,
        "w": 0.2557,
        "h": 0.1527
      }
    },
    {
      "id": "jour",
      "glyph": "board",
      "name": "Jour et Nuit",
      "qty": "1",
      "note": "Le coût est celui de la case où vous entrez.",
      "crop": {
        "page": 6,
        "x": 0.0571,
        "y": 0.3387,
        "w": 0.2686,
        "h": 0.1065
      },
      "variants": [
        {
          "label": "Prix d’entrée",
          "effect": "Plaine 2, colline 3, terrain accidenté 4, marais 5. Forêt 3 de jour et 5 de nuit. Désert 5 de jour et 3 de nuit. Lac et montagne infranchissables sans effet spécial. Sur un site, regardez le terrain sous le symbole. Payez chaque case en entrant.",
          "crop": {
            "page": 6,
            "x": 0.0571,
            "y": 0.3387,
            "w": 0.2686,
            "h": 0.1065
          }
        },
        {
          "label": "Source",
          "effect": "Un dé par tour sauf texte contraire. Jour, or remplace une couleur de base, noir inutilisable. Nuit, or inutilisable et noir réservé aux effets qui le demandent. Relancez uniquement les dés utilisés à la fin du tour.",
          "crop": {
            "page": 6,
            "x": 0.6771,
            "y": 0.7409,
            "w": 0.27,
            "h": 0.1097
          }
        }
      ]
    },
    {
      "id": "des",
      "glyph": "die",
      "name": "Dés de mana",
      "qty": "3",
      "note": "La Source est commune. Les dés supplémentaires servent aux jets de récompense.",
      "crop": {
        "page": 6,
        "x": 0.6771,
        "y": 0.7409,
        "w": 0.27,
        "h": 0.1097
      }
    },
    {
      "id": "mana",
      "glyph": "token",
      "name": "Cristaux",
      "qty": "4 couleurs",
      "note": "Sur la fiche, ils se conservent. Hors de la fiche, le mana expire.",
      "crop": {
        "page": 6,
        "x": 0.0414,
        "y": 0.872,
        "w": 0.0814,
        "h": 0.0688
      },
      "variants": [
        {
          "label": "Mana ou cristal",
          "effect": "Jeton dans votre zone de jeu, mana à utiliser ce tour. Sur votre carte Héros, cristal conservé, trois maximum par couleur. Dépensez-le pour obtenir un mana de cette couleur. Ni or ni noir ne se stockent.",
          "crop": {
            "page": 6,
            "x": 0.0414,
            "y": 0.872,
            "w": 0.0814,
            "h": 0.0688
          }
        },
        {
          "label": "Cristal aléatoire",
          "effect": "Lancez un dé de réserve par cristal. Couleur de base, prenez cette couleur. Or, choisissez. Noir, gagnez 1 Renommée à la place. Ne modifiez pas la Source.",
          "crop": {
            "page": 6,
            "x": 0.0414,
            "y": 0.872,
            "w": 0.0814,
            "h": 0.0688
          }
        }
      ]
    },
    {
      "id": "unite",
      "glyph": "card",
      "name": "Unités régulières",
      "qty": "3 visibles",
      "note": "Dos argent. Le doré reste en boîte.",
      "crop": {
        "page": 4,
        "x": 0.0414,
        "y": 0.6989,
        "w": 0.1657,
        "h": 0.1204
      },
      "variants": [
        {
          "label": "Recrutement",
          "effect": "Vérifiez le symbole du lieu, payez le prix en haut à gauche. Placez un commandement libre au-dessus de la recrue prête. À défaut, renvoyez une unité, même blessée ou épuisée. Ne complétez pas l’offre avant le changement de manche.",
          "crop": {
            "page": 9,
            "x": 0.1843,
            "y": 0.8065,
            "w": 0.1586,
            "h": 0.1634
          }
        },
        {
          "label": "Activer une unité",
          "effect": "Choisissez une ligne au moment opportun, payez son éventuel mana et posez le commandement sur la carte. Épuisée, elle peut encore encaisser. Blessée, elle ne peut ni agir ni encaisser. Le soin ne la redresse pas.",
          "crop": {
            "page": 9,
            "x": 0.1843,
            "y": 0.8065,
            "w": 0.1586,
            "h": 0.1634
          }
        },
        {
          "label": "Unité résistante",
          "effect": "Si elle résiste au coup, retirez d’abord son armure sans la blesser. S’il reste des dégâts, blessez-la puis retirez encore son armure. Même indemne elle ne peut plus recevoir de dégâts de ce combat.",
          "crop": {
            "page": 9,
            "x": 0.1843,
            "y": 0.8065,
            "w": 0.1586,
            "h": 0.1634
          }
        }
      ]
    },
    {
      "id": "tact",
      "glyph": "card",
      "name": "Tactiques",
      "qty": "6 + 6",
      "note": "Deux paquets, jour et nuit.",
      "crop": {
        "page": 4,
        "x": 0.3514,
        "y": 0.6763,
        "w": 0.1643,
        "h": 0.1172
      },
      "variants": [
        {
          "label": "Joueur fantôme",
          "effect": "Vide au départ de son tour ? Il annonce, vous jouez une dernière fois. Sinon, retournez 3 cartes ou ce qui reste. Pour la couleur de la troisième, retournez une carte par cristal correspondant. Aucun enchaînement. Il garde ses cristaux. Si vous annoncez vous-même, vous ne rejouez plus.",
          "crop": {
            "page": 5,
            "x": 0.0414,
            "y": 0.2849,
            "w": 0.1029,
            "h": 0.1054
          }
        },
        {
          "label": "Changer de manche",
          "effect": "Retirez les deux tactiques utilisées. Retournez le plateau et relancez les trois dés, au moins deux de base. Renouvelez les trois unités et les cartes de monastères. Offres ouvertes uniquement. Action du bas au fantôme, Sort du bas sous son paquet et cristal correspondant au fantôme. Complétez par le haut. Réactivez les unités et compétences, gardez les blessures. Remélangez chaque jeu séparément, pioche, choisissez avant le fantôme. À l’aube révélez les ruines et garnisons adjacentes concernées.",
          "crop": {
            "page": 4,
            "x": 0.3514,
            "y": 0.6763,
            "w": 0.1643,
            "h": 0.1172
          }
        }
      ]
    },
    {
      "id": "avance",
      "glyph": "card",
      "name": "Actions avancées",
      "qty": "16",
      "note": "Sélection d’initiation du guide.",
      "crop": {
        "page": 4,
        "x": 0.3514,
        "y": 0.2591,
        "w": 0.1086,
        "h": 0.114
      }
    },
    {
      "id": "sort",
      "glyph": "card",
      "name": "Sorts",
      "qty": "16",
      "note": "Jeu de base hors sorts compétitifs.",
      "crop": {
        "page": 4,
        "x": 0.3514,
        "y": 0.4785,
        "w": 0.1086,
        "h": 0.1151
      }
    },
    {
      "id": "arte",
      "glyph": "card",
      "name": "Artefacts",
      "qty": "1 pile",
      "note": "Cadre doré.",
      "crop": {
        "page": 4,
        "x": 0.6629,
        "y": 0.2591,
        "w": 0.1086,
        "h": 0.114
      }
    },
    {
      "id": "plaie",
      "glyph": "card",
      "name": "Blessures",
      "qty": "1 pile",
      "note": "Fond rouge, goutte de sang.",
      "crop": {
        "page": 4,
        "x": 0.6629,
        "y": 0.3903,
        "w": 0.1086,
        "h": 0.1151
      }
    },
    {
      "id": "site",
      "glyph": "card",
      "name": "Descriptions de site",
      "qty": "1 série",
      "note": "Sortez une fiche à chaque nouveau symbole.",
      "crop": {
        "page": 4,
        "x": 0.3529,
        "y": 0.8194,
        "w": 0.1471,
        "h": 0.0839
      },
      "variants": [
        {
          "label": "Mine de cristal",
          "effect": "Fin de tour joué sur place, même au repos, gagnez un cristal de la couleur du lieu. Si plusieurs couleurs, choisissez-en une. Maximum trois par couleur.",
          "crop": {
            "page": 13,
            "x": 0.0414,
            "y": 0.0624,
            "w": 0.1743,
            "h": 0.043
          }
        },
        {
          "label": "Clairière magique",
          "effect": "Fin du tour, retirez une Blessure de votre main ou défausse vers la réserve. Aucune unité soignée ainsi. Au début du tour suivant sur place, gagnez un mana or de jour ou noir de nuit.",
          "crop": {
            "page": 12,
            "x": 0.0414,
            "y": 0.8645,
            "w": 0.1757,
            "h": 0.0677
          }
        },
        {
          "label": "3 · Forteresse",
          "effect": "Placez une garnison grise. Appliquez « Assaut ». Une fois conquise, vous pouvez y recruter les unités au symbole correspondant lors d’une interaction ultérieure. Sur ou à côté d’une de vos forteresses, augmentez votre limite de main du nombre total de forteresses que vous contrôlez.",
          "crop": {
            "page": 13,
            "x": 0.0414,
            "y": 0.7237,
            "w": 0.1757,
            "h": 0.0978
          }
        },
        {
          "label": "4 · Tour de mage",
          "effect": "Garnison violette. Ouvrez si nécessaire une colonne de trois Sorts. Appliquez « Assaut ». Victoire, choisissez gratuitement un Sort en fin de tour. Plus tard sur la tour conquise, recrutez les unités compatibles ou achetez un Sort pour 7 Influence et un mana de sa couleur. Placez-le sur votre pioche et complétez l’offre.",
          "crop": {
            "page": 14,
            "x": 0.0414,
            "y": 0.243,
            "w": 0.1757,
            "h": 0.0989
          }
        },
        {
          "label": "5 · Monastère",
          "effect": "Ajoutez une Action avancée face visible à côté des unités par monastère intact découvert. Dans tout monastère, recrutez, achetez du Soin à 2 Influence le point ou une de ces actions à 6 Influence. Placez l’action achetée sur votre pioche puis remplacez-la dans la rangée. Les trois cartes de progression restent séparées.",
          "crop": {
            "page": 15,
            "x": 0.0414,
            "y": 0.0613,
            "w": 0.1757,
            "h": 0.1011
          }
        },
        {
          "label": "6 · Tanière",
          "effect": "Posez un brun caché. Vous pouvez traverser le site librement. Sur place, consacrez une action à le révéler et le combattre avec vos troupes. Échec, le même monstre reste visible. Victoire, posez votre bouclier et gagnez deux cristaux aléatoires en fin de tour.",
          "crop": {
            "page": 15,
            "x": 0.0414,
            "y": 0.5763,
            "w": 0.1757,
            "h": 0.1032
          }
        },
        {
          "label": "7 · Donjon",
          "effect": "Rien à poser à la découverte. Sur place, une action pour tirer un brun et le combattre seul. Il fait nuit à l’intérieur, même le jour. Pas d’unité, pas d’or. Défaussez le monstre en cas d’échec. Première victoire, marquez et lancez un dé. Or ou noir donne un Sort, toute couleur de base donne un Artefact. Une nouvelle visite ne rapporte que la Renommée du monstre.",
          "crop": {
            "page": 15,
            "x": 0.0414,
            "y": 0.7828,
            "w": 0.1757,
            "h": 0.1011
          }
        },
        {
          "label": "8 · Ruines",
          "effect": "Posez un jaune, visible le jour, caché la nuit jusqu’à l’entrée ou au matin. Sur place, dépensez une action. Autel, payez les trois manas indiqués ensemble pour 7 Renommée. Sinon tirez et combattez tous les ennemis indiqués. Les survivants restent visibles. Après réussite, marquez le lieu et prenez en fin de tour les récompenses dessinées.",
          "crop": {
            "page": 16,
            "x": 0.0414,
            "y": 0.0613,
            "w": 0.1757,
            "h": 0.0989
          }
        },
        {
          "label": "Tombeau",
          "effect": "Comme un donjon, sans unités, de nuit. Tirez un rouge à chaque tentative. Première victoire, marquez et gagnez à la fois un Sort et un Artefact.",
          "crop": {
            "page": 15,
            "x": 0.0414,
            "y": 0.7828,
            "w": 0.1757,
            "h": 0.1011
          }
        },
        {
          "label": "Frayère",
          "effect": "Placez deux bruns cachés. Sur place, consacrez une action à les combattre ensemble. Si un seul meurt, le survivant reste et vous remplacez le vaincu par un nouveau brun caché. Si les deux tombent dans le même combat, marquez et gagnez un Artefact et trois cristaux aléatoires.",
          "crop": {
            "page": 4,
            "x": 0.3629,
            "y": 0.1409,
            "w": 0.07,
            "h": 0.0527
          }
        },
        {
          "label": "Village et Réputation",
          "effect": "Sur place, choisissez une interaction. Totalisez l’Influence puis appliquez une fois votre modificateur. La croix interdit de négocier. Achetez autant de services compatibles que votre total le permet. Le surplus est perdu.",
          "crop": {
            "page": 9,
            "x": 0.0429,
            "y": 0.3731,
            "w": 0.1771,
            "h": 0.0978
          }
        }
      ]
    },
    {
      "id": "score",
      "glyph": "card",
      "name": "Décompte",
      "qty": "1",
      "note": "Face Réalisations.",
      "crop": {
        "page": 4,
        "x": 0.6629,
        "y": 0.8409,
        "w": 0.1071,
        "h": 0.1161
      }
    },
    {
      "id": "fiche",
      "glyph": "card",
      "name": "Cartes Héros",
      "qty": "2",
      "note": "Les trois points ne servent qu’au fantôme.",
      "crop": {
        "page": 5,
        "x": 0.0414,
        "y": 0.2849,
        "w": 0.1029,
        "h": 0.1054
      }
    },
    {
      "id": "fig",
      "glyph": "figure",
      "name": "Figurine",
      "qty": "1",
      "note": "Vous seul entres sur la carte.",
      "crop": {
        "page": 5,
        "x": 0.0529,
        "y": 0.4226,
        "w": 0.0486,
        "h": 0.071
      }
    },
    {
      "id": "ordre",
      "glyph": "marker",
      "name": "Ordre de jeu",
      "qty": "2",
      "note": "Un par héros.",
      "crop": {
        "page": 5,
        "x": 0.0557,
        "y": 0.5151,
        "w": 0.0657,
        "h": 0.0462
      }
    },
    {
      "id": "comp",
      "glyph": "token",
      "name": "Compétences",
      "qty": "2 séries",
      "note": "Gardez les deux fiches descriptives.",
      "crop": {
        "page": 5,
        "x": 0.6629,
        "y": 0.0796,
        "w": 0.1,
        "h": 0.0559
      },
      "variants": [
        {
          "label": "Apprendre du fantôme",
          "effect": "À un gain de compétence ultérieur, vous pouvez choisir une compétence étrangère déjà en commun à la place des deux nouvelles. Déposez alors vos deux jetons en commun et prenez obligatoirement l’Action du bas. Vous ne pouvez pas reprendre votre propre blason dans l’offre commune. Ajoutez ensuite un nouveau jeton du fantôme.",
          "crop": {
            "page": 5,
            "x": 0.6629,
            "y": 0.0796,
            "w": 0.1,
            "h": 0.0559
          }
        },
        {
          "label": "Utiliser une compétence",
          "effect": "En solo, appliquez les effets personnels de la compétence coopérative blanche. Le fantôme ne joue aucun effet. Lisez sa ligne sur la fiche du héros propriétaire. Flèche de retournement, une fois par manche puis face cachée. Sans symbole restrictif, une fois par tour au moment indiqué.",
          "crop": {
            "page": 5,
            "x": 0.6629,
            "y": 0.0796,
            "w": 0.1,
            "h": 0.0559
          }
        }
      ]
    },
    {
      "id": "niveau",
      "glyph": "token",
      "name": "Niveaux",
      "qty": "6",
      "note": "Cinq valeurs doubles et un commandement initial.",
      "crop": {
        "page": 5,
        "x": 0.3514,
        "y": 0.2118,
        "w": 0.1157,
        "h": 0.0645
      },
      "variants": [
        {
          "label": "Niveau pair · 2, 4, 6, 8, 10",
          "effect": "À la fin du tour, après les récompenses, résolvez chaque ligne franchie. Au premier niveau pair, ouvrez trois Actions avancées en colonne. Révélez deux de vos compétences. Choisissez-en une, placez l’autre en commun et prenez une des trois Actions. Placez-la sur votre pioche. Faites descendre les autres et complétez par le haut. Révélez ensuite une compétence du fantôme en commun.",
          "crop": {
            "page": 17,
            "x": 0.17,
            "y": 0.3333,
            "w": 0.0743,
            "h": 0.2839
          }
        },
        {
          "label": "Niveau impair · 3, 5, 7, 9",
          "effect": "Retournez votre octogone supérieur et faites-en un nouveau commandement. Lisez la nouvelle armure à gauche et la nouvelle limite de main à droite. Appliquez-les dès maintenant.",
          "crop": {
            "page": 5,
            "x": 0.3514,
            "y": 0.2118,
            "w": 0.1157,
            "h": 0.0645
          }
        }
      ]
    },
    {
      "id": "bouclier",
      "glyph": "marker",
      "name": "Boucliers",
      "qty": "1 série",
      "note": "Réserve pour les pistes et les lieux.",
      "crop": {
        "page": 5,
        "x": 0.3514,
        "y": 0.4806,
        "w": 0.0529,
        "h": 0.0495
      }
    },
    {
      "id": "action",
      "glyph": "card",
      "name": "Actions de base",
      "qty": "2 × 16",
      "note": "Triez par blason en haut à droite.",
      "crop": {
        "page": 4,
        "x": 0.0443,
        "y": 0.4527,
        "w": 0.1071,
        "h": 0.1161
      },
      "variants": [
        {
          "label": "Carte couchée",
          "effect": "Toute carte de votre main sauf Blessure peut fournir 1 Mouvement, Influence, Parade physique ou Attaque physique ordinaire à la place de son texte. Jamais de Soin, Distance ou Siège.",
          "crop": {
            "page": 8,
            "x": 0.0414,
            "y": 0.1645,
            "w": 0.2957,
            "h": 0.1129
          }
        },
        {
          "label": "Lancer un Sort",
          "effect": "Effet de base, payez la couleur du Sort, même de jour. Effet puissant, uniquement la nuit, payez cette couleur et un noir. Un Sort joué rejoint normalement la défausse.",
          "crop": {
            "page": 4,
            "x": 0.3514,
            "y": 0.4785,
            "w": 0.1086,
            "h": 0.1151
          }
        }
      ]
    }
  ],
  "chapters": [
    {
      "id": "seuil",
      "title": "La mission",
      "goal": "Trouver la cité avant la fin de la deuxième nuit.",
      "modes": [
        "tuto"
      ],
      "kind": "brief",
      "steps": [
        {
          "id": "seuil-1",
          "title": "Au-delà du portail",
          "body": [
            "Vous arrivez par la côte, tout en bas de l’image. Là-haut, dans le blanc du parchemin, il y a une cité. Même vous, qui allez poser les tuiles, vous ignorez à quelle distance elle se trouve.",
            "Le Conseil du Néant vous envoie en éclaireur. Vous avez deux jours et deux nuits. Si vous voyez les remparts avant la fin de la seconde nuit, vous pouvez rentrer avec leur emplacement."
          ],
          "kind": "info",
          "crop": {
            "page": 3,
            "x": 0.6714,
            "y": 0.7591,
            "w": 0.2871,
            "h": 0.2118
          },
          "ref": "Guide · p. 3"
        },
        {
          "id": "seuil-2",
          "title": "Ce que coûte un détour",
          "body": [
            "Imaginez que vous arrivez près d’un village. Une troupe y vend ses services. Vous pouvez vous payer son aide ou traverser la forêt avant la nuit. Vous avez les cartes pour l’un des deux.",
            "Si vous recrutez, la troupe sera encore là demain. Si vous avancez, vous saurez enfin ce qu’il y a derrière la forêt. Voilà le genre de décision que vous allez prendre."
          ],
          "kind": "info",
          "crop": {
            "page": 9,
            "x": 0.1843,
            "y": 0.8065,
            "w": 0.1586,
            "h": 0.1634
          },
          "ref": "Guide · p. 9"
        },
        {
          "id": "seuil-3",
          "title": "Deux pioches, deux façons de manquer de temps",
          "body": [
            "À chaque tour, vous allez dépenser des cartes et en reprendre.",
            "Quand votre pioche sera vide, il faudra finir avec ce que vous avez en main. Votre adversaire, lui, ne possède ni armée ni territoire.",
            "Ce joueur fantôme retourne simplement des cartes de son propre paquet.",
            "Quand il n’en a plus au début de son tour, vous n’avez droit qu’à un dernier tour. Voilà pourquoi une halte de trop peut vous coûter la nuit."
          ],
          "kind": "info",
          "crop": {
            "page": 5,
            "x": 0.0414,
            "y": 0.2849,
            "w": 0.1029,
            "h": 0.1054
          },
          "ref": "Guide · p. 5"
        },
        {
          "id": "seuil-4",
          "title": "Le rythme de la table",
          "body": [
            "Une manche, c’est un jour ou une nuit entière. Un tour, c’est le temps de faire quelques pas et d’agir une fois.",
            "Vous jouerez plusieurs tours dans chacune des quatre manches. Le scénario solo Ultimate ajoute la seconde nuit au parcours classique.",
            "Après l’installation, suivez le premier tour. Puis restez sur « À vous de jouer » aussi longtemps que nécessaire. Les aides s’ouvrent au moment où un symbole apparaît."
          ],
          "kind": "info",
          "crop": {
            "page": 6,
            "x": 0.0571,
            "y": 0.3387,
            "w": 0.2686,
            "h": 0.1065
          },
          "ref": "Guide · p. 6"
        }
      ]
    },
    {
      "id": "carte",
      "title": "Dessiner la côte",
      "goal": "Assembler le territoire de départ sans voir la cité.",
      "modes": [
        "tuto",
        "setup"
      ],
      "kind": "setup",
      "steps": [
        {
          "id": "carte-1",
          "title": "Libérez de la place devant vous",
          "body": [
            "Installez-vous au bord court de la table. La carte va grandir en éventail en s’éloignant de vous.",
            "Réservez un côté pour les offres de cartes et l’autre pour le fantôme. Gardez devant vous la largeur de cinq cartes pour jouer.",
            "Dans Ultimate, utilisez le jeu de base.",
            "Laissez de côté les éléments spécifiques de La Légion perdue, Krang et Les Ombres de Tezla, les cartes bonus et les tuiles supplémentaires.",
            "Conservez les compétences coopératives blanches des héros."
          ],
          "kind": "place",
          "crop": {
            "page": 3,
            "x": 0.0686,
            "y": 0.029,
            "w": 0.86,
            "h": 0.4774
          },
          "ref": "Guide · p. 3",
          "tip": "Le schéma montre une table à plusieurs. Pour les quantités, suivez les écrans solo."
        },
        {
          "id": "carte-2",
          "title": "La mer dans votre dos",
          "body": [
            "Prenez la tuile de départ, face A visible. Placez le littoral vers vous et la pointe de terre vers le milieu de la table. Le petit portail blanc est votre point d’arrivée."
          ],
          "kind": "place",
          "crop": {
            "page": 3,
            "x": 0.0571,
            "y": 0.7688,
            "w": 0.2643,
            "h": 0.2
          },
          "ref": "Guide · p. 3",
          "components": [
            "depart"
          ]
        },
        {
          "id": "carte-3",
          "title": "Cachez la cité",
          "body": [
            "Parmi les tuiles brunes de base, séparez celles qui portent une cité des autres.",
            "Retournez les deux groupes. Tirez une cité et deux sans cité. Mélangez ces trois tuiles ensemble, dos visibles. Rangez les autres."
          ],
          "kind": "shuffle",
          "crop": {
            "page": 3,
            "x": 0.6714,
            "y": 0.7591,
            "w": 0.2871,
            "h": 0.2118
          },
          "ref": "Guide · p. 3",
          "components": [
            "joint"
          ]
        },
        {
          "id": "carte-4",
          "title": "Préparez une découverte à la fois",
          "body": [
            "Prenez les huit tuiles vertes numérotées de 1 à 8. Empilez-les sans les mélanger, 1 au sommet, 8 en dessous. Posez ce paquet sur les trois brunes.",
            "Quand vous aurez traversé la campagne, chaque tuile pourra être la dernière."
          ],
          "kind": "place",
          "crop": {
            "page": 3,
            "x": 0.4029,
            "y": 0.7645,
            "w": 0.1943,
            "h": 0.0699
          },
          "ref": "Guide · p. 3",
          "components": [
            "bord",
            "joint"
          ]
        },
        {
          "id": "carte-5",
          "title": "Ouvrez les deux premières tuiles",
          "body": [
            "Placez la 1 à gauche du portail et la 2 à droite, comme sur le dessin. Orientez leurs numéros dans le sens du A. Les fragments aux coins forment des cercles ou des étoiles.",
            "Vérifiez le lac en haut à gauche et la mine à droite du portail. Il reste six vertes puis trois brunes."
          ],
          "kind": "place",
          "crop": {
            "page": 3,
            "x": 0.0571,
            "y": 0.7688,
            "w": 0.2643,
            "h": 0.2
          },
          "ref": "Guide · p. 3",
          "components": [
            "depart",
            "bord"
          ],
          "warn": "Les deux premières sont déjà comprises dans les huit. Aucun point pour ces deux poses."
        },
        {
          "id": "carte-6",
          "title": "Triez les adversaires",
          "body": [
            "Séparez les jetons ronds par dos et mélangez chaque couleur à part, face cachée.",
            "Gardez vert, gris, violet, brun et rouge. Rangez les blancs avec les cités à défendre. Mélangez séparément les hexagones jaunes des ruines."
          ],
          "kind": "shuffle",
          "crop": {
            "page": 4,
            "x": 0.3529,
            "y": 0.0753,
            "w": 0.5257,
            "h": 0.0527
          },
          "ref": "Guide · p. 4",
          "components": [
            "pions",
            "ruine"
          ]
        },
        {
          "id": "carte-7",
          "title": "Deux patrouilles sur la route",
          "body": [
            "Sur chacun des deux petits couperets, posez un jeton vert face visible. Ces orques restent sur leur case. C’est votre trajet qui peut les pousser à attaquer.",
            "Mettez à portée de main les fiches Village, Mine de cristal, Clairière magique et Orques maraudeurs. Laissez les autres ensemble."
          ],
          "kind": "place",
          "crop": {
            "page": 4,
            "x": 0.3657,
            "y": 0.0785,
            "w": 0.0671,
            "h": 0.0495
          },
          "ref": "Guide · p. 4",
          "components": [
            "pions",
            "site"
          ]
        }
      ]
    },
    {
      "id": "reserve",
      "title": "Le marché et la Source",
      "goal": "Séparer les ressources disponibles de celles à découvrir.",
      "modes": [
        "tuto",
        "setup"
      ],
      "kind": "setup",
      "steps": [
        {
          "id": "reserve-1",
          "title": "Installez les deux pistes",
          "body": [
            "Posez le plateau de Renommée à côté de la carte. La grande piste mesure vos exploits. La bande courbe, votre Réputation, dit ce que les habitants pensent de vous.",
            "Vous pouvez gagner une bataille et perdre leur estime. On suivra les deux séparément."
          ],
          "kind": "place",
          "crop": {
            "page": 6,
            "x": 0.0629,
            "y": 0.0624,
            "w": 0.2557,
            "h": 0.1527
          },
          "ref": "Guide · p. 6",
          "components": [
            "piste"
          ]
        },
        {
          "id": "reserve-2",
          "title": "Faites lever le jour",
          "body": [
            "Posez le plateau Jour face claire visible. À gauche, les terrains donnent le prix d’un pas. À droite, les dés fourniront la magie disponible ce tour-ci.",
            "Séparez les six Tactiques de jour des six de nuit. Étalez celles de jour."
          ],
          "kind": "place",
          "crop": {
            "page": 6,
            "x": 0.0571,
            "y": 0.3387,
            "w": 0.2686,
            "h": 0.1065
          },
          "ref": "Guide · p. 6",
          "components": [
            "jour",
            "tact"
          ]
        },
        {
          "id": "reserve-3",
          "title": "Lancez trois dés",
          "body": [
            "Placez trois dés dans la Source. Il faut au moins deux couleurs de base parmi les trois résultats. Rouge, bleu, vert et blanc comptent, même en double.",
            "Si vous en avez moins de deux, relancez ensemble tous les dés or et noirs. Recommencez si nécessaire. Écartez les dés noirs dans la partie sombre."
          ],
          "kind": "action",
          "crop": {
            "page": 6,
            "x": 0.6771,
            "y": 0.7409,
            "w": 0.27,
            "h": 0.1097
          },
          "ref": "Guide · p. 6",
          "components": [
            "des",
            "mana"
          ],
          "warn": "Cette vérification a lieu uniquement au début de chaque manche. Le fantôme ne compte ni pour les dés ni pour les unités."
        },
        {
          "id": "reserve-4",
          "title": "Qui acceptera de vous suivre ?",
          "body": [
            "Mélangez les unités régulières à dos argenté. Retournez trois cartes côte à côte. Cherchez une petite maison dans les lieux de recrutement, sur le bord gauche.",
            "Si aucune ne peut être engagée au village, remélangez les trois avec le paquet et recommencez. Rangez les unités dorées pour toute cette mission."
          ],
          "kind": "shuffle",
          "crop": {
            "page": 4,
            "x": 0.0414,
            "y": 0.6989,
            "w": 0.1657,
            "h": 0.1204
          },
          "ref": "Guide · p. 4",
          "components": [
            "unite"
          ]
        },
        {
          "id": "reserve-5",
          "title": "Réservez une colonne pour vos progrès",
          "body": [
            "Isolez les Actions avancées de base numérotées 65 à 80 dans Ultimate (1 à 16 si votre série recommence à 1). Mélangez-les face cachée. Laissez de quoi aligner trois cartes sous ce paquet.",
            "Cette colonne s’ouvrira au premier gain de niveau de compétence."
          ],
          "kind": "shuffle",
          "crop": {
            "page": 4,
            "x": 0.3514,
            "y": 0.2591,
            "w": 0.1086,
            "h": 0.114
          },
          "ref": "Guide · p. 4",
          "components": [
            "avance"
          ]
        },
        {
          "id": "reserve-6",
          "title": "Une deuxième colonne pour la magie",
          "body": [
            "Prenez les Sorts de base 93 à 108. Écartez les quatre compétitifs 109 à 112.",
            "Si la série repart à 1, gardez les seize premiers. Mélangez face cachée et réservez trois emplacements sous la pile. On les révélera à la première tour de mage."
          ],
          "kind": "shuffle",
          "crop": {
            "page": 4,
            "x": 0.3514,
            "y": 0.4785,
            "w": 0.1086,
            "h": 0.1151
          },
          "ref": "Guide · p. 4",
          "components": [
            "sort"
          ]
        },
        {
          "id": "reserve-7",
          "title": "Le butin et les coups reçus",
          "body": [
            "Mélangez les Artefacts face cachée. À côté, posez les Blessures face visible. Gardez la carte de décompte à proximité et les cristaux de couleur en réserve."
          ],
          "kind": "place",
          "crop": {
            "page": 4,
            "x": 0.6629,
            "y": 0.2591,
            "w": 0.1086,
            "h": 0.114
          },
          "ref": "Guide · p. 4",
          "components": [
            "arte",
            "plaie",
            "score",
            "mana"
          ]
        }
      ]
    },
    {
      "id": "camp",
      "title": "Deux héros, une figurine",
      "goal": "Préparer votre main et le compte à rebours.",
      "modes": [
        "tuto",
        "setup"
      ],
      "kind": "setup",
      "steps": [
        {
          "id": "camp-1",
          "title": "Prenez le blason qui vous plaît",
          "body": [
            "Choisissez parmi Arythea, Goldyx, Norowas et Tovak. Si vous hésitez, prenez Tovak. Sa souplesse en défense est précieuse quand on apprend les combats.",
            "Rassemblez sa figurine, sa carte Héros, ses boucliers et son jeton d’ordre. Posez la figurine devant vous, encore hors du plateau."
          ],
          "kind": "take",
          "crop": {
            "page": 5,
            "x": 0.0543,
            "y": 0.0634,
            "w": 0.2743,
            "h": 0.0645
          },
          "ref": "Guide · p. 5",
          "components": [
            "fiche",
            "fig",
            "bouclier",
            "ordre"
          ]
        },
        {
          "id": "camp-2",
          "title": "Marquez votre départ",
          "body": [
            "Placez un petit bouclier sur le 0 de Renommée, un autre au centre de la Réputation, sur la case neutre. Gardez le reste près de vous.",
            "Votre inventaire sur la carte Héros reste vide, malgré les trois points de couleur."
          ],
          "kind": "place",
          "crop": {
            "page": 6,
            "x": 0.0629,
            "y": 0.0624,
            "w": 0.2557,
            "h": 0.1527
          },
          "ref": "Guide · p. 6",
          "components": [
            "bouclier",
            "piste",
            "fiche"
          ]
        },
        {
          "id": "camp-3",
          "title": "Lisez les deux grands chiffres",
          "body": [
            "Empilez les cinq octogones numérotés sur votre héros. Le 9–10 au fond, le 1–2 visible. Les deux grands nombres indiquent votre armure, 2, et votre limite de main, 5.",
            "Posez le sixième, blason visible, devant votre première place d’unité. C’est votre premier commandement. Vous pouvez déjà engager une troupe."
          ],
          "kind": "place",
          "crop": {
            "page": 5,
            "x": 0.3514,
            "y": 0.2118,
            "w": 0.1157,
            "h": 0.0645
          },
          "ref": "Guide · p. 5",
          "components": [
            "niveau"
          ]
        },
        {
          "id": "camp-4",
          "title": "Les compétences à venir",
          "body": [
            "Parmi vos onze compétences Ultimate, écartez celle au symbole interactif noir.",
            "Gardez la coopérative blanche et sa fiche descriptive. Mélangez vos dix jetons face cachée. Réservez une zone commune à côté."
          ],
          "kind": "shuffle",
          "crop": {
            "page": 5,
            "x": 0.6629,
            "y": 0.0796,
            "w": 0.1,
            "h": 0.0559
          },
          "ref": "Guide · p. 5",
          "components": [
            "comp"
          ]
        },
        {
          "id": "camp-5",
          "title": "Vérifiez les seize blasons",
          "body": [
            "Réunissez les seize Actions de base portant votre symbole en haut à droite. La série Ultimate de chaque héros inclut deux cartes personnelles. Gardez-les dans les seize.",
            "Mélangez, posez la pioche à gauche et laissez une place à droite pour la défausse. Piochez cinq cartes."
          ],
          "kind": "shuffle",
          "crop": {
            "page": 5,
            "x": 0.0371,
            "y": 0.6161,
            "w": 0.92,
            "h": 0.3462
          },
          "ref": "Guide · p. 5",
          "components": [
            "action"
          ]
        },
        {
          "id": "camp-6",
          "title": "Donnez une horloge au Conseil",
          "body": [
            "Tirez au hasard un autre héros de base. Prenez sa carte, son jeton d’ordre et ses seize Actions mélangées.",
            "Formez aussi une pile avec ses dix compétences mélangées, symbole blanc conservé et noir écarté comme pour vous, sa fiche à côté.",
            "Placez sur sa carte un cristal par point imprimé, doublons compris. Exemple avec Goldyx, deux verts et un bleu. Ne lui distribue aucune main."
          ],
          "kind": "place",
          "crop": {
            "page": 5,
            "x": 0.0414,
            "y": 0.2849,
            "w": 0.1029,
            "h": 0.1054
          },
          "ref": "Livret de règles · Joueur fantôme et compétences en solo",
          "components": [
            "fiche",
            "ordre",
            "action",
            "mana",
            "comp"
          ]
        },
        {
          "id": "camp-7",
          "title": "Avant d’ouvrir le portail",
          "body": [
            "Sur la carte, trois tuiles et deux patrouilles. Dans les offres, trois unités et aucune carte de sort ou d’action avancée visible. Dans la Source, trois dés.",
            "Devant vous, cinq cartes en main, onze en pioche et aucun cristal. En face, seize cartes et trois cristaux."
          ],
          "kind": "check",
          "crop": {
            "page": 3,
            "x": 0.0571,
            "y": 0.7688,
            "w": 0.2643,
            "h": 0.2
          },
          "ref": "Guide · p. 3"
        },
        {
          "id": "camp-8",
          "title": "Choisissez votre tactique avant lui",
          "body": [
            "Lisez les cartes Jour. Le petit numéro joue en premier.",
            "Pour une première sortie, la 5 permet de piocher deux cartes immédiatement. Prenez-la si vous voulez davantage de choix, et appliquez son texte.",
            "Tirez au hasard une des cinq autres pour le fantôme. Ignorez son texte. Alignez vos jetons d’ordre, plus petit numéro en haut. Mettez les tactiques inutilisées de côté pour le prochain jour."
          ],
          "kind": "take",
          "crop": {
            "page": 4,
            "x": 0.3514,
            "y": 0.6763,
            "w": 0.1643,
            "h": 0.1172
          },
          "ref": "Guide · p. 4",
          "components": [
            "tact",
            "ordre"
          ],
          "warn": "Ne joue encore aucun tour. Repérez simplement qui commence."
        }
      ]
    },
    {
      "id": "matin",
      "title": "Le premier pas",
      "goal": "Jouer votre premier tour avec ce que vous avez pioché.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "matin-1",
          "title": "Qui ouvre la marche ?",
          "body": [
            "Regardez le jeton du haut. Pendant la manche, le fantôme joue une fois entre deux de vos tours. Si vous avez l’initiative, il attendra que vous ayez fini."
          ],
          "kind": "action",
          "crop": {
            "page": 5,
            "x": 0.0557,
            "y": 0.5151,
            "w": 0.0657,
            "h": 0.0462
          },
          "ref": "Guide · p. 5",
          "widget": {
            "kind": "choice",
            "title": "Qui commence ?",
            "options": [
              {
                "label": "Moi",
                "outcome": "Passez directement au portail. Vous verrez son premier tour après votre pioche."
              },
              {
                "label": "Le fantôme",
                "outcome": "Retournez trois cartes de sa pioche sur sa défausse. Regardez la couleur de la troisième. Retournez en plus une carte par cristal de cette couleur sur sa fiche. Arrêtez-vous là. Les cristaux restent en place. À vous."
              }
            ]
          }
        },
        {
          "id": "matin-2",
          "title": "Posez le héros sur le portail",
          "body": [
            "Vous y arrivez gratuitement. Pointez la forêt juste au-dessus. Le plateau Jour demande 3 pour y entrer. La plaine à sa gauche coûte 2.",
            "Repérez maintenant une carte qui donne du Mouvement. Si vous n’en voyez aucune, laissez votre main ouverte. Vous pouvez quand même avancer."
          ],
          "kind": "action",
          "crop": {
            "page": 8,
            "x": 0.0414,
            "y": 0.7366,
            "w": 0.2986,
            "h": 0.2086
          },
          "ref": "Guide · p. 8",
          "components": [
            "fig",
            "jour"
          ]
        },
        {
          "id": "matin-3",
          "title": "Lisez une seule des deux lignes",
          "body": [
            "Sous l’image, sur une Action de base, l’effet du haut est gratuit. Pour jouer celui du bas à la place, payez le mana dessiné à côté. Une carte ne fournit qu’un effet.",
            "Par exemple, une Marche ordinaire donne 2 Mouvement. Avec du vert, elle en donne 4. Dans la forêt à 3, il resterait un point."
          ],
          "kind": "action",
          "crop": {
            "page": 7,
            "x": 0.1843,
            "y": 0.6785,
            "w": 0.1543,
            "h": 0.1656
          },
          "ref": "Guide · p. 7",
          "tip": "Sur l’exemple illustré, le même choix permet de soigner ou de piocher. Lisez les deux options de votre propre carte."
        },
        {
          "id": "matin-4",
          "title": "Si la carte propose deux actions",
          "body": [
            "Le mot « ou » vous oblige à choisir. Si une carte indique Attaque 2 ou Parade 2, elle pourra arrêter un coup ou le rendre. Pour les deux, il faudra une seconde carte.",
            "Sur vos cartes, repérez maintenant une paire qui ferait 4 Mouvement. S’il vous manque un point, gardez la main telle quelle. On va le chercher."
          ],
          "kind": "info",
          "crop": {
            "page": 7,
            "x": 0.7671,
            "y": 0.7796,
            "w": 0.1943,
            "h": 0.1505
          },
          "ref": "Guide · p. 7"
        },
        {
          "id": "matin-5",
          "title": "Faites glisser le dé vers la carte",
          "body": [
            "Pour essayer la ligne renforcée, rapprochez un dé de la bonne couleur. De jour, l’or peut remplacer une couleur de base. Le noir ne sert pas au soleil.",
            "Vous pouvez prendre normalement un seul dé de la Source pendant tout votre tour. Si vous comptez le dépenser sur la route, il ne sera plus là pour le combat."
          ],
          "kind": "action",
          "crop": {
            "page": 6,
            "x": 0.6771,
            "y": 0.7409,
            "w": 0.27,
            "h": 0.1097
          },
          "ref": "Guide · p. 6",
          "tip": "Un cristal dépensé rejoint la réserve et donnez un mana de sa couleur. Vous pouvez en utiliser plusieurs en plus du dé."
        },
        {
          "id": "matin-6",
          "title": "Quand il manque un point",
          "body": [
            "Tournez une carte de votre main d’un quart de tour. Ignorez entièrement son texte. Elle vaut maintenant 1 Mouvement. Vous pouvez en coucher plusieurs.",
            "Plus tard, ce même geste donnera au choix 1 Influence, 1 Parade physique ou 1 Attaque physique ordinaire. Une Blessure ne donne rien."
          ],
          "kind": "action",
          "crop": {
            "page": 8,
            "x": 0.0414,
            "y": 0.1645,
            "w": 0.2957,
            "h": 0.1129
          },
          "ref": "Guide · p. 8",
          "widget": {
            "kind": "choice",
            "title": "Marche à 2 et une carte couchée. Où pouvez-vous aller ?",
            "options": [
              {
                "label": "Dans la forêt",
                "outcome": "Oui. 2 + 1 paient exactement les 3 de la forêt."
              },
              {
                "label": "Sur la mine en deux pas",
                "outcome": "La plaine coûte 2 puis la colline 3. Il manque 2. Essayez plutôt la ligne renforcée de Marche et une carte couchée."
              }
            ]
          }
        },
        {
          "id": "matin-7",
          "title": "Regardez au-delà du premier pas",
          "body": [
            "À droite, le chemin jaune traverse une plaine puis grimpe à la mine. Coût total 5. Vous y trouveras un cristal vert.",
            "À gauche, le rouge traverse deux plaines avant la clairière en forêt. Coût total 7. Vous commencerez le prochain tour avec du mana."
          ],
          "kind": "action",
          "crop": {
            "page": 8,
            "x": 0.0414,
            "y": 0.7366,
            "w": 0.2986,
            "h": 0.2086
          },
          "ref": "Guide · p. 8",
          "tip": "Si vous préférez recruter, la plaine centrale au-dessus de la forêt mène au village. Regardez déjà le prix de l’unité qui vous plaît."
        },
        {
          "id": "matin-8",
          "title": "Essayez votre trajet, cartes sur table",
          "body": [
            "Faites une colonne avec les cartes que vous comptez jouer. Déplacez un doigt, sans bouger la figurine. À chaque pas, retirez le coût du terrain d’arrivée. La case de départ ne coûte rien.",
            "Un pas doit être payé en entier. Vous pouvez jouer une carte supplémentaire en route."
          ],
          "kind": "action",
          "crop": {
            "page": 7,
            "x": 0.7671,
            "y": 0.7796,
            "w": 0.1943,
            "h": 0.1505
          },
          "ref": "Guide · p. 7",
          "widget": {
            "kind": "choice",
            "title": "Combien pouvez-vous dépenser sans sacrifier une bonne carte ?",
            "options": [
              {
                "label": "2 à 4",
                "outcome": "Visez la première plaine du trajet jaune pour préparer la mine. Avec 4, les deux plaines du rouge ouvrent la clairière."
              },
              {
                "label": "5 ou 6",
                "outcome": "La mine est à portée. Gardez vos autres cartes pour le prochain tour."
              },
              {
                "label": "7 ou plus",
                "outcome": "La clairière est accessible. Si elle vous coûte toute votre main, comparez avec une halte à la mine."
              }
            ]
          }
        },
        {
          "id": "matin-9",
          "title": "Vérifiez les deux couperets",
          "body": [
            "Vous pouvez arriver à côté d’un orque. Si votre pas suivant part d’une case voisine et arrive sur une autre case voisine du même orque, il vous attaque à l’arrivée. Le mouvement s’arrête.",
            "Sur le dessin, le petit trajet rouge longe la patrouille. Le jaune s’en approche sans la provoquer. Ne marchez jamais sur son jeton."
          ],
          "kind": "action",
          "crop": {
            "page": 8,
            "x": 0.6643,
            "y": 0.4849,
            "w": 0.29,
            "h": 0.2097
          },
          "ref": "Guide · p. 8",
          "warn": "Si vous le provoques, le combat devient votre action. Ouvrez « Combat » avant de jouer la moindre autre carte."
        },
        {
          "id": "matin-10",
          "title": "Avancez pour de bon",
          "body": [
            "Posez vos cartes, prenez le dé retenu et déplacez votre figurine. Laissez les dépenses visibles.",
            "Vous pouvez encore avancer ou explorer. Dès que vous combattez, visitez un site d’aventure ou négociez, le voyage est terminé pour ce tour. Les points non dépensés seront perdus."
          ],
          "kind": "action",
          "crop": {
            "page": 8,
            "x": 0.0414,
            "y": 0.7366,
            "w": 0.2986,
            "h": 0.2086
          },
          "ref": "Guide · p. 8"
        },
        {
          "id": "matin-11",
          "title": "Que voyez-vous sous vos pieds ?",
          "body": [
            "Une action est facultative.",
            "Une mine et une clairière vous feront profiter du lieu en fin de tour sans action. Si vous avez croisé un village ou voulez défier un orque voisin, utilisez les aides maintenant."
          ],
          "kind": "action",
          "crop": {
            "page": 3,
            "x": 0.0571,
            "y": 0.7688,
            "w": 0.2643,
            "h": 0.2
          },
          "ref": "Guide · p. 3",
          "widget": {
            "kind": "choice",
            "title": "Où avez-vous fait halte ?",
            "options": [
              {
                "label": "Mine ou clairière",
                "outcome": "Attendez le rangement pour en tirer le bénéfice. Vous pouvez simplement vous arrêter."
              },
              {
                "label": "Village",
                "outcome": "Consultez « Recruter et soigner ». Vous pouvez aussi garder vos cartes pour négocier au prochain tour."
              },
              {
                "label": "Terrain libre",
                "outcome": "Rien à payer. Si vous touchez un bord libre, vous pouvez encore explorer pour 2. Lisez « Explorer » avant de retourner la tuile."
              }
            ]
          }
        },
        {
          "id": "matin-12",
          "title": "Fermez le premier tour",
          "body": [
            "Relancez uniquement le dé utilisé et rendez-le à la Source.",
            "Mettez les cartes jouées dans votre défausse, les jetons de mana temporaires dans la réserve. Conservez les cartes non jouées et les cristaux de votre fiche.",
            "Sur la mine, prenez maintenant un cristal de sa couleur. Sur la clairière, retirez une Blessure de votre main ou défausse si vous en avez une."
          ],
          "kind": "action",
          "crop": {
            "page": 13,
            "x": 0.0414,
            "y": 0.0624,
            "w": 0.1743,
            "h": 0.043
          },
          "ref": "Guide · p. 13",
          "tip": "À chaque fin de tour sur la mine, même sans bouger, vous pouvez gagner un cristal. Maximum trois de chaque couleur."
        },
        {
          "id": "matin-13",
          "title": "Refaites votre main",
          "body": [
            "Avant de piocher, vous pouvez défausser les cartes non Blessure qui vous gênent. Gardez de quoi atteindre votre prochain objectif. Puis pioche jusqu’à cinq, en comptant les Blessures.",
            "Vous avez encore six cartes ? Gardez-les, sans piocher. Votre pioche est vide ? Arrêtez-vous, la défausse attend la manche suivante."
          ],
          "kind": "action",
          "crop": {
            "page": 5,
            "x": 0.0371,
            "y": 0.6161,
            "w": 0.92,
            "h": 0.3462
          },
          "ref": "Guide · p. 5",
          "warn": "Pendant un tour joué, au moins une carte doit être jouée ou défaussée si vous avez commencé avec des cartes."
        },
        {
          "id": "matin-14",
          "title": "La réponse du fantôme",
          "body": [
            "Retournez les trois prochaines cartes de sa pioche. S’il en reste moins, retournez tout.",
            "Comptez ses cristaux de la couleur de la troisième carte, si vous l’avez retournée. Défaussez autant de cartes supplémentaires, dans la limite de sa pioche.",
            "Une seule vérification de couleur. Il garde ses cristaux. Il n’utilise aucun dé."
          ],
          "kind": "action",
          "crop": {
            "page": 5,
            "x": 0.0414,
            "y": 0.2849,
            "w": 0.1029,
            "h": 0.1054
          },
          "ref": "Livret de règles · Tour du joueur fantôme",
          "widget": {
            "kind": "choice",
            "title": "Goldyx a deux verts et un bleu. La troisième carte est verte, la quatrième bleue.",
            "options": [
              {
                "label": "Je retourne cinq cartes au total",
                "outcome": "Exact. Trois cartes, puis les deux du vert. La quatrième ne relance rien."
              },
              {
                "label": "Je continue avec le bleu",
                "outcome": "Arrêtez-vous à cinq. Seule la troisième carte déclenche le supplément."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "suite",
      "title": "Du deuxième tour à la première découverte",
      "goal": "Trouver une prise sur la carte.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "suite-1",
          "title": "Partez de votre position réelle",
          "body": [
            "Si vous commencez dans une clairière, prenez un mana or temporaire le jour, noir la nuit. Il disparaîtra à la fin de ce tour. Sur la mine, vous avez déjà reçu votre cristal.",
            "Regardez la pioche du fantôme. S’il lui reste six cartes, deux passages suffiront probablement à la vider. Qu’aimeriez-vous avoir fait d’ici là ?"
          ],
          "kind": "action",
          "crop": {
            "page": 12,
            "x": 0.0414,
            "y": 0.8645,
            "w": 0.1757,
            "h": 0.0677
          },
          "ref": "Guide · p. 12"
        },
        {
          "id": "suite-2",
          "title": "Trouvez le bord le plus proche",
          "body": [
            "Sur le dessin, choisissez un point coloré.",
            "Il désigne une case depuis laquelle vous pouvez découvrir la grande tuile de la même couleur. Il faut que votre case touche l’emplacement vide par un côté.",
            "Depuis la mine, visez par exemple le flanc droit. Depuis la clairière, regardez la lisière gauche. Si vous êtes loin du bord, rapprochez-vous en gardant 2 Mouvement."
          ],
          "kind": "action",
          "crop": {
            "page": 9,
            "x": 0.0543,
            "y": 0.0312,
            "w": 0.2814,
            "h": 0.2086
          },
          "ref": "Guide · p. 9"
        },
        {
          "id": "suite-3",
          "title": "Vérifiez que la tuile tiendra",
          "body": [
            "Restez entre les deux lignes du littoral prolongées.",
            "Une verte doit toucher deux tuiles déjà posées, ou en toucher une qui en touche elle-même au moins deux. Une brune doit toujours toucher directement deux tuiles.",
            "Depuis votre case, annoncez quel vide vous remplissez avant de regarder la tuile."
          ],
          "kind": "action",
          "crop": {
            "page": 3,
            "x": 0.6714,
            "y": 0.7591,
            "w": 0.2871,
            "h": 0.2118
          },
          "ref": "Livret de règles · Mouvement, exploration et limites du plateau"
        },
        {
          "id": "suite-4",
          "title": "Si vous n’avez pas les deux points",
          "body": [
            "Terminez normalement votre tour et faites jouer le fantôme. Revenez ici au tour suivant. N’avance sur la piste que lorsque la tuile est réellement posée.",
            "Si vous préférez recruter ou combattre avant, les deux leçons suivantes se lisent dans l’ordre de vos rencontres."
          ],
          "kind": "info",
          "crop": {
            "page": 9,
            "x": 0.0543,
            "y": 0.0312,
            "w": 0.2814,
            "h": 0.2086
          },
          "ref": "Guide · p. 9"
        },
        {
          "id": "suite-5",
          "title": "Payez 2, retournez et gagnez 1",
          "body": [
            "Dépensez 2 Mouvement et posez la tuile du dessus. Alignez les numéros. Votre figurine reste sur sa case. Avancez votre bouclier de 1 Renommée, un privilège de cette mission.",
            "Placez les rencontres indiquées. Pour la tuile 3, installez un ennemi gris sur la forteresse. De jour, révélez-le dès que vous êtes à côté. Sinon il reste caché."
          ],
          "kind": "action",
          "crop": {
            "page": 3,
            "x": 0.4029,
            "y": 0.7645,
            "w": 0.1943,
            "h": 0.0699
          },
          "ref": "Guide · p. 3",
          "warn": "Vous pouvez encore marcher ou explorer. Après une révélation, les dépenses qui vous ont permis de voir cette information sont acquises."
        },
        {
          "id": "suite-6",
          "title": "Le premier rempart",
          "body": [
            "Si vous n’avez pas encore révélé la tuile 3, gardez cette étape pour plus tard. La forteresse offre un choix. La contourner ne coûte que du temps.",
            "La prendre vous permettra de piocher une carte de plus si vous finissez à proximité. Mais l’assaut fait perdre 1 Réputation, même en cas de victoire.",
            "Pour le moment, comparez l’armure de la garnison, si elle est visible, à celle des orques. Si vous voulez entrer, consultez « Assaut » puis « Combat »."
          ],
          "kind": "info",
          "crop": {
            "page": 13,
            "x": 0.0414,
            "y": 0.7237,
            "w": 0.1757,
            "h": 0.0978
          },
          "ref": "Guide · p. 13"
        }
      ]
    },
    {
      "id": "village",
      "title": "Une halte au village",
      "goal": "Lire si vous passez près des maisons. Sinon passez au chapitre suivant.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "village-1",
          "title": "Faites vos comptes avant d’entrer",
          "body": [
            "Pointez une unité avec l’icône du village. Le gros chiffre en haut à gauche est son prix, le petit à droite son niveau. Ici les paysans demandent 4 Influence.",
            "Réservez les cartes nécessaires avant de payer la route. Si vous devez dépenser votre dernière carte d’Influence pour arriver, vous pourrez encore négocier au tour suivant."
          ],
          "kind": "action",
          "crop": {
            "page": 9,
            "x": 0.1843,
            "y": 0.8065,
            "w": 0.1586,
            "h": 0.1634
          },
          "ref": "Guide · p. 9"
        },
        {
          "id": "village-2",
          "title": "Parlez au village",
          "body": [
            "Une fois sur la case, choisissez l’interaction comme action.",
            "Additionnez vos effets d’Influence et vos cartes couchées. Appliquez une seule fois le modificateur de Réputation. Sur la croix, aucune interaction possible.",
            "Dépensez ce total dans les services du village.",
            "Vérifiez la maison sur le bord gauche de la recrue puis payez son prix. Chaque point de Soin coûte 3 Influence. Vous pouvez combiner les achats."
          ],
          "kind": "action",
          "crop": {
            "page": 9,
            "x": 0.0429,
            "y": 0.3731,
            "w": 0.1771,
            "h": 0.0978
          },
          "ref": "Guide · p. 9",
          "widget": {
            "kind": "choice",
            "title": "Vous avez Influence 3, une carte couchée et une Réputation de +1.",
            "options": [
              {
                "label": "Je paie 4 et gardez 1 pour demain",
                "outcome": "Vous payez les paysans, mais le point restant disparaît à la fin de cette interaction. Redressez et reprenez la carte couchée si vous n’avez encore rien révélé."
              },
              {
                "label": "Je garde la carte couchée",
                "outcome": "Oui. 3 + 1 de Réputation suffisent. La carte reste disponible pour votre prochain tour."
              }
            ]
          }
        },
        {
          "id": "village-3",
          "title": "Installez votre recrue",
          "body": [
            "Prenez la carte choisie. Laissez le trou dans l’offre jusqu’à la prochaine manche. Posez votre commandement au-dessus de la recrue. Elle est prête.",
            "Pour utiliser une de ses capacités, choisissez une ligne, payez le mana indiqué si nécessaire et glissez le commandement sur la carte. Elle est épuisée jusqu’à son prochain redressement."
          ],
          "kind": "action",
          "crop": {
            "page": 9,
            "x": 0.1843,
            "y": 0.8065,
            "w": 0.1586,
            "h": 0.1634
          },
          "ref": "Guide · p. 9",
          "tip": "Si vous employez les paysans pour marcher, ils ne pourront plus parer ensuite. Une troupe épuisée et indemne peut encore encaisser."
        }
      ]
    },
    {
      "id": "bataille",
      "title": "Le premier orque",
      "goal": "Suivre ce chapitre au premier combat, ou faire l’essai sur l’image.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "bataille-1",
          "title": "Lisez le jeton de haut en bas",
          "body": [
            "Observez l’orque illustré. En haut, son armure de 3. À gauche, son attaque de 4. En bas, 4 Renommée pour vous si vous le battez. Le crâne rouge le rend brutal.",
            "Trouvez ces trois nombres sur votre ennemi. Cherchez son symbole dans « Pouvoirs ennemis ». Si vous faites l’exercice sans combattre, ne changez rien à votre table."
          ],
          "kind": "action",
          "crop": {
            "page": 10,
            "x": 0.1929,
            "y": 0.2839,
            "w": 0.1486,
            "h": 0.1118
          },
          "ref": "Guide · p. 10"
        },
        {
          "id": "bataille-2",
          "title": "Préparez votre riposte avant de défier",
          "body": [
            "Depuis une case voisine, défier l’orque utilise votre action. Vous ne vous déplacez pas sur lui. Si vous l’avez provoqué en chemin, vous devez déjà combattre.",
            "Mettez d’abord de côté de quoi égaler son armure. Il serait dommage de bloquer son coup à la perfection, puis de repartir sans avoir égratigné le moindre orque."
          ],
          "kind": "action",
          "crop": {
            "page": 10,
            "x": 0.1929,
            "y": 0.2839,
            "w": 0.1486,
            "h": 0.1118
          },
          "ref": "Guide · p. 10"
        },
        {
          "id": "bataille-3",
          "title": "1 · Pouvez-vous le tuer avant son coup ?",
          "body": [
            "Seules les attaques à Distance ou de Siège tirent maintenant. Additionnez-les. Si vous atteignez l’armure, la cible tombe, passez au bilan. Sinon gardez vos cartes pour la riposte.",
            "Une carte couchée n’ajoute rien au tir. Un tir insuffisant n’entame pas l’armure."
          ],
          "kind": "action",
          "crop": {
            "page": 10,
            "x": 0.6671,
            "y": 0.4946,
            "w": 0.2914,
            "h": 0.1312
          },
          "ref": "Guide · p. 10",
          "widget": {
            "kind": "choice",
            "title": "Vous avez Distance 2 et une carte ordinaire contre armure 3.",
            "options": [
              {
                "label": "Je tire pour 2",
                "outcome": "Il restera à battre une armure de 3. Gardez ce tir."
              },
              {
                "label": "J’attends",
                "outcome": "À la dernière phase, Distance 2 et une carte couchée pour 1 feront bien 3."
              }
            ]
          }
        },
        {
          "id": "bataille-4",
          "title": "2 · Pouvez-vous arrêter tout le coup ?",
          "body": [
            "Contre le brutal illustré, il faut 4 Parade. Si vous les fournissez, aucun dégât. À 3 Parade, le coup passe en entier. Rangez vos cartes de parade pour autre chose dans ce cas.",
            "Brutal double seulement les dégâts non parés. Vif fait l’inverse, il double le seuil de parade sans doubler les dégâts."
          ],
          "kind": "action",
          "crop": {
            "page": 11,
            "x": 0.8643,
            "y": 0.3946,
            "w": 0.0943,
            "h": 0.0731
          },
          "ref": "Guide · p. 11"
        },
        {
          "id": "bataille-5",
          "title": "3 · Qui encaisse ?",
          "body": [
            "Si le coup passe, calculez les dégâts. Vous pouvez d’abord désigner une unité indemne, même épuisée.",
            "Posez une Blessure sur elle et enlevez son armure au total. Répétez avec une autre unité si besoin.",
            "Pour le reste, divisez par votre armure et arrondissez au supérieur. Prenez autant de Blessures en main. Une unité blessée ne peut plus agir ni encaisser."
          ],
          "kind": "action",
          "crop": {
            "page": 12,
            "x": 0.0871,
            "y": 0.1215,
            "w": 0.8571,
            "h": 0.2194
          },
          "ref": "Guide · p. 12",
          "tip": "Exemple ordinaire, 4 dégâts. Une unité d’armure 3 en absorbe 3. Il reste 1, donc une Blessure en main malgré votre armure de 2."
        },
        {
          "id": "bataille-6",
          "title": "Mesurez le risque",
          "body": [
            "Sur notre brutal, laisser passer 4 produit 8 dégâts. Avec une armure de 2 et sans unité, vous prenez quatre Blessures. Elles occupent quatre places lors de votre prochaine pioche.",
            "Si le héros subit pendant ce combat autant de Blessures que sa limite de main non modifiée, il est K.-O.",
            "Défaussez toutes vos cartes non Blessure en main. Vos unités valides peuvent encore agir."
          ],
          "kind": "action",
          "crop": {
            "page": 4,
            "x": 0.6629,
            "y": 0.3903,
            "w": 0.1086,
            "h": 0.1151
          },
          "ref": "Guide · p. 4",
          "widget": {
            "kind": "choice",
            "title": "Avant un défi volontaire, vous avez 3 Parade, 3 Attaque et une carte libre.",
            "options": [
              {
                "label": "Je couche la carte en Parade",
                "outcome": "4 Parade et 3 Attaque. Aucun dégât, puis l’orque tombe."
              },
              {
                "label": "Je couche la carte en Attaque",
                "outcome": "4 Attaque suffiraient, mais vous subiriez huit dégâts. Les 3 Attaque initiales suffisent déjà."
              }
            ]
          }
        },
        {
          "id": "bataille-7",
          "title": "4 · Rends le coup",
          "body": [
            "Additionnez Attaque, Distance et Siège encore disponibles, plus 1 par carte couchée. Comparez à l’armure entière après résistances. À égalité ou au-dessus, vous l’emportez.",
            "Si vous échouez, le combat est terminé. L’orque reste intact. Vous restez sur votre case, avec les Blessures reçues. Aucun second échange automatique."
          ],
          "kind": "action",
          "crop": {
            "page": 12,
            "x": 0.0871,
            "y": 0.1215,
            "w": 0.8571,
            "h": 0.2194
          },
          "ref": "Guide · p. 12"
        },
        {
          "id": "bataille-8",
          "title": "Après la poussière",
          "body": [
            "Si vous avez vaincu un orque errant, retirez son jeton, gagnez la Renommée du bas et avancez votre Réputation d’une case vers le positif. Vous ne prenez pas sa place.",
            "Si votre bouclier de Renommée change de ligne, résous la montée en fin de tour avant la pioche. Si vous ne faisiez que l’exercice, reprenez votre main intacte."
          ],
          "kind": "check",
          "crop": {
            "page": 6,
            "x": 0.0629,
            "y": 0.0624,
            "w": 0.2557,
            "h": 0.1527
          },
          "ref": "Guide · p. 6"
        }
      ]
    },
    {
      "id": "palier",
      "title": "Trois points de Renommée",
      "goal": "À lire lorsque votre bouclier passe sur la deuxième ligne.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "palier-1",
          "title": "Arrêtez-vous avant de piocher",
          "body": [
            "Votre premier niveau arrive à 3 Renommée, que ces points viennent des tuiles ou d’un combat.",
            "Terminez d’abord vos actions et prenez votre butin. Puis retournez trois Actions avancées en colonne. Laissez les cartes du monastère à leur place.",
            "Si vous êtes encore à 0, 1 ou 2, passez directement au chapitre suivant. Revenez ici à votre premier changement de ligne."
          ],
          "kind": "action",
          "crop": {
            "page": 17,
            "x": 0.17,
            "y": 0.3333,
            "w": 0.0743,
            "h": 0.2839
          },
          "ref": "Guide · p. 17"
        },
        {
          "id": "palier-2",
          "title": "Voici ce que vous avez appris",
          "body": [
            "Retournez deux compétences de votre pile et lisez leurs effets sur la fiche. Gardez-en une devant vous.",
            "Déposez l’autre dans la zone commune. Choisissez ensuite une des trois Actions avancées et posez-la sur votre pioche.",
            "Si deux cartes vous plaisent autant, pensez au prochain tour. Celle que vous prenez arrive immédiatement si vous avez une place dans votre main."
          ],
          "kind": "action",
          "crop": {
            "page": 5,
            "x": 0.6629,
            "y": 0.0796,
            "w": 0.1,
            "h": 0.0559
          },
          "ref": "Guide · p. 5"
        },
        {
          "id": "palier-3",
          "title": "Ce que le fantôme laisse derrière lui",
          "body": [
            "Descendez les cartes restantes, complétez par le haut et révélez une compétence du fantôme en commun.",
            "Vous pourrez la choisir à un prochain niveau pair, mais il faudra alors prendre l’Action du bas.",
            "Votre octogone 1–2 reste en place. Au niveau 3, vous le retourneras pour commander une deuxième unité. Terminez maintenant votre pioche."
          ],
          "kind": "action",
          "crop": {
            "page": 5,
            "x": 0.3514,
            "y": 0.2118,
            "w": 0.1157,
            "h": 0.0645
          },
          "ref": "Guide · p. 5"
        }
      ]
    },
    {
      "id": "route",
      "title": "À vous de jouer",
      "goal": "Revenez ici après chaque détour. Avancez au chapitre suivant à la fin du jour.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "route-1",
          "title": "Un tour à la fois",
          "body": [
            "Vérifiez les pioches au début du tour de leur propriétaire.",
            "Si la vôtre est vide, vous pouvez encore jouer votre main ou annoncer la fin et renoncer au tour. Si votre main et votre pioche sont vides, annoncez-la.",
            "Sinon prenez le mana de clairière éventuel. Choisissez votre objectif. Ouvrez l’aide correspondante puis revenez ici."
          ],
          "kind": "action",
          "crop": {
            "page": 9,
            "x": 0.0543,
            "y": 0.0312,
            "w": 0.2814,
            "h": 0.2086
          },
          "ref": "Guide · p. 9",
          "widget": {
            "kind": "choice",
            "title": "De quoi avez-vous besoin ?",
            "options": [
              {
                "label": "Explorer plus loin",
                "outcome": "Marchez vers un bord. Réservez 2 pour explorer. Consultez « Explorer » puis le numéro de la tuile dans « Sites »."
              },
              {
                "label": "Une troupe ou des soins",
                "outcome": "Entrez au village ou au monastère et interagissez. Pour un repos, renoncez au déplacement et à l’action. Voir « Recruter et soigner »."
              },
              {
                "label": "De la Renommée",
                "outcome": "Comparez votre main à un orque voisin. Lisez « Combat ». Le premier niveau arrive à 3 Renommée."
              }
            ]
          }
        },
        {
          "id": "route-2",
          "title": "Rangez, progressez et piochez",
          "body": [
            "Relancez le dé utilisé. Défaussez les cartes jouées et rendez le mana temporaire. Appliquez la mine ou la clairière.",
            "Prenez ensuite vos récompenses puis vos niveaux, dans cet ordre. Consultez « Progresser » dès que vous changez de ligne.",
            "Écartez les cartes non Blessure dont vous ne voulez plus. Complétez votre main sans remélanger. Si c’était votre dernier tour, passez au bilan de manche ou de mission."
          ],
          "kind": "action",
          "crop": {
            "page": 6,
            "x": 0.0629,
            "y": 0.0624,
            "w": 0.2557,
            "h": 0.1527
          },
          "ref": "Guide · p. 6"
        },
        {
          "id": "route-3",
          "title": "Le fantôme a-t-il encore une pioche ?",
          "body": [
            "S’il reste des cartes au début de son tour, retournez trois cartes puis le supplément de la troisième couleur. S’il termine sa pioche, il attend son prochain passage pour annoncer la fin.",
            "Si elle était déjà vide au début de son tour, jouez un dernier tour puis arrêtez la manche. Si vous avez annoncé vous-même, il n’y a plus de tour pour vous."
          ],
          "kind": "action",
          "crop": {
            "page": 5,
            "x": 0.0414,
            "y": 0.2849,
            "w": 0.1029,
            "h": 0.1054
          },
          "ref": "Guide · p. 5",
          "widget": {
            "kind": "choice",
            "title": "Où en êtes-vous ?",
            "options": [
              {
                "label": "La manche continue",
                "outcome": "Revenez à « Un tour à la fois ». Recommencez autant de fois que nécessaire."
              },
              {
                "label": "La manche est terminée",
                "outcome": "Après le premier jour ou la première nuit, reprenez « Le soleil tombe ». Après le deuxième jour, allez à « La deuxième nuit ». Après la deuxième nuit, allez au bilan."
              },
              {
                "label": "La cité est visible",
                "outcome": "Allez directement à « En vue des remparts ». Ne commencez aucune nouvelle manche."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "nuit",
      "title": "Le soleil tombe",
      "goal": "Répéter ces quatre gestes à chaque changement de manche.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "nuit-1",
          "title": "Retirez les deux tactiques jouées",
          "body": [
            "Écartez définitivement votre tactique et celle du fantôme. Retournez le plateau.",
            "Relancez les trois dés et recommencez les or et noirs ensemble si moins de deux dés montrent des couleurs de base.",
            "De nuit, mettez les ors à l’écart. À l’aube, mettez les noirs à l’écart."
          ],
          "kind": "action",
          "crop": {
            "page": 6,
            "x": 0.0571,
            "y": 0.3387,
            "w": 0.2686,
            "h": 0.1065
          },
          "ref": "Guide · p. 6"
        },
        {
          "id": "nuit-2",
          "title": "Changez les recrues",
          "body": [
            "Glissez les unités encore proposées sous le paquet argent.",
            "Remettez sous leur pioche les Actions avancées proposées dans cette rangée. Révélez trois unités régulières et ajoutez une Action avancée par monastère intact visible.",
            "Les unités déjà chez vous restent, même blessées. Replacez les commandements au-dessus et réactivez les compétences dépensées pour la manche."
          ],
          "kind": "action",
          "crop": {
            "page": 4,
            "x": 0.0414,
            "y": 0.6989,
            "w": 0.1657,
            "h": 0.1204
          },
          "ref": "Guide · p. 4"
        },
        {
          "id": "nuit-3",
          "title": "Faites vieillir les deux colonnes",
          "body": [
            "Pour la colonne des Actions avancées déjà ouverte, donnez la carte du bas au fantôme.",
            "Pour celle des Sorts déjà ouverte, glissez le sort du bas sous son paquet et donnez au fantôme un cristal de cette couleur, même au-delà de trois.",
            "Descendez les cartes restantes, puis complétez par le haut. Laissez fermées les offres encore inconnues."
          ],
          "kind": "action",
          "crop": {
            "page": 17,
            "x": 0.17,
            "y": 0.3333,
            "w": 0.0743,
            "h": 0.2839
          },
          "ref": "Guide · p. 17",
          "tip": "La carte du monastère appartient à la rangée des unités. Elle ne va jamais au fantôme lors de ce renouvellement."
        },
        {
          "id": "nuit-4",
          "title": "Reformez les deux pioches",
          "body": [
            "Mélangez séparément toutes les cartes du fantôme et toutes vos cartes, main et défausse comprises.",
            "Vos Blessures non soignées reviennent avec elles. Laissez en place les unités et les cristaux.",
            "Piochez jusqu’à votre limite actuelle, bonus de forteresse éventuel compris.",
            "Choisissez une tactique de la nouvelle période, puis tirez-en une autre au hasard pour le fantôme. Replacez les jetons dans l’ordre croissant."
          ],
          "kind": "action",
          "crop": {
            "page": 5,
            "x": 0.0371,
            "y": 0.6161,
            "w": 0.92,
            "h": 0.3462
          },
          "ref": "Guide · p. 5"
        },
        {
          "id": "nuit-5",
          "title": "Ce que change la nuit",
          "body": [
            "La forêt passe de 3 à 5. Le désert passe de 5 à 3. L’or est inutilisable. Le noir permet l’effet puissant d’un Sort en plus de sa couleur. Il ne remplace jamais une couleur de base.",
            "Les garnisons cachées ne se révèlent plus à votre approche. Les ruines découvertes restent cachées jusqu’à votre visite ou au matin. Ce que vous aviez révélé reste visible."
          ],
          "kind": "info",
          "crop": {
            "page": 6,
            "x": 0.0571,
            "y": 0.3387,
            "w": 0.2686,
            "h": 0.1065
          },
          "ref": "Guide · p. 6"
        },
        {
          "id": "nuit-6",
          "title": "Qui commence cette manche ?",
          "body": [
            "Reprenez les jetons d’ordre. Si le fantôme a le plus petit numéro, faites son premier passage avant de jouer. Dans le cas contraire, attendez la fin de votre tour.",
            "À l’aube, passez directement au chapitre « Le deuxième jour ». À la tombée de la seconde nuit, allez à « La deuxième nuit »."
          ],
          "kind": "check",
          "crop": {
            "page": 5,
            "x": 0.0557,
            "y": 0.5151,
            "w": 0.0657,
            "h": 0.0462
          },
          "ref": "Guide · p. 5"
        },
        {
          "id": "nuit-7",
          "title": "Jouez la première nuit",
          "body": [
            "Comptez les tuiles vertes qui restent. Cherchez un bord où une seule halte permet deux explorations. Chaque révélation coûte 2. Une forêt à 5 peut attendre le matin.",
            "Reprenez la boucle « À vous de jouer » ou gardez l’aide « Tour et fantôme » ouverte. À la fin de la nuit, répétez les étapes de changement de manche, puis passez à l’aube."
          ],
          "kind": "action",
          "crop": {
            "page": 3,
            "x": 0.6714,
            "y": 0.7591,
            "w": 0.2871,
            "h": 0.2118
          },
          "ref": "Guide · p. 3"
        }
      ]
    },
    {
      "id": "aube",
      "title": "Le deuxième jour",
      "goal": "Aménager une place pour les tuiles brunes.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "aube-1",
          "title": "Ouvrez les yeux sur le terrain",
          "body": [
            "Révélez les ruines encore cachées et les défenseurs des tours et forteresses qui vous sont adjacentes.",
            "Les forêts coûtent à nouveau 3. Retrouvez les quatre tactiques Jour encore disponibles si vous n’avez pas déjà fait votre choix.",
            "Regardez le dos de la prochaine tuile. Si elle est brune, cherchez un creux entre deux tuiles. Une pointe isolée ne suffit plus."
          ],
          "kind": "action",
          "crop": {
            "page": 3,
            "x": 0.6714,
            "y": 0.7591,
            "w": 0.2871,
            "h": 0.2118
          },
          "ref": "Guide · p. 3"
        },
        {
          "id": "aube-2",
          "title": "Combien de pas avant la cité ?",
          "body": [
            "Avec trois brunes restantes, il vous faudra entre 2 et 6 Mouvement pour les révélations seules.",
            "Ajoutez les pas nécessaires pour changer de bord. N’oubliez pas qu’explorer ne déplace jamais votre héros.",
            "Rejouez la boucle du tour. À chaque brune sans cité, installez ses sites et continuez. Si le jour se termine sans cité, préparez la dernière nuit."
          ],
          "kind": "action",
          "crop": {
            "page": 9,
            "x": 0.0543,
            "y": 0.0312,
            "w": 0.2814,
            "h": 0.2086
          },
          "ref": "Guide · p. 9",
          "tip": "Si vous hésitez à engager un combat, posez de côté les cartes qui paieraient la prochaine découverte. Ce qui reste est votre vrai budget pour le détour."
        }
      ]
    },
    {
      "id": "ultime",
      "title": "La deuxième nuit",
      "goal": "Finir la reconnaissance avant l’aube.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "ultime-1",
          "title": "Un dernier changement de manche",
          "body": [
            "Si vous venez de finir le deuxième jour, retirez vos deux tactiques et retournez le plateau.",
            "Reprenez les gestes du chapitre « Le soleil tombe » ou ouvrez l’aide « Changer de manche ». Sélectionnez parmi les quatre tactiques de nuit restantes.",
            "Comptez combien de cartes le fantôme a en pioche après le mélange. Regardez ensuite quelle couleur domine sur sa fiche. Quand elle sort en troisième position, le temps file."
          ],
          "kind": "action",
          "crop": {
            "page": 4,
            "x": 0.3514,
            "y": 0.6763,
            "w": 0.1643,
            "h": 0.1172
          },
          "ref": "Guide · p. 4"
        },
        {
          "id": "ultime-2",
          "title": "Gardez une issue",
          "body": [
            "Cherchez une case depuis laquelle vous pouvez poser deux tuiles brunes à la suite.",
            "Comptez deux points de Mouvement par découverte. Vérifiez chaque contact à mesure, la première peut ouvrir la seconde.",
            "Ne longez pas un dragon au dernier pas. La provocation vous ferait perdre le mouvement que vous aviez réservé."
          ],
          "kind": "action",
          "crop": {
            "page": 9,
            "x": 0.0543,
            "y": 0.0312,
            "w": 0.2814,
            "h": 0.2086
          },
          "ref": "Guide · p. 9"
        },
        {
          "id": "ultime-3",
          "title": "Jusqu’à la dernière carte",
          "body": [
            "Reprenez « À vous de jouer ».",
            "Tant que votre paquet est vide mais que vous avez encore une main, vous pouvez choisir de jouer. Quand le fantôme annonce la fin, il ne vous reste qu’un seul tour.",
            "Si vous pouvez révéler la cité durant ce dernier tour, la mission est remplie. Terminez ce tour sans en ajouter un autre."
          ],
          "kind": "action",
          "crop": {
            "page": 3,
            "x": 0.6714,
            "y": 0.7591,
            "w": 0.2871,
            "h": 0.2118
          },
          "ref": "Guide · p. 3"
        }
      ]
    },
    {
      "id": "retour",
      "title": "En vue des remparts",
      "goal": "Fermer la mission et compter ce que vous rapportez.",
      "modes": [
        "tuto",
        "partie"
      ],
      "kind": "debrief",
      "steps": [
        {
          "id": "retour-1",
          "title": "La cité est-elle apparue ?",
          "body": [
            "Une tuile avec cité vaut aussi 1 Renommée. Vous pouvez poser la figurine correspondante comme repère. La case reste interdite.",
            "Si la cité n’est pas apparue avant la fin de la deuxième nuit, la mission a échoué. Faites quand même votre décompte."
          ],
          "kind": "action",
          "crop": {
            "page": 3,
            "x": 0.6714,
            "y": 0.7591,
            "w": 0.2871,
            "h": 0.2118
          },
          "ref": "Guide p. 18 · Livret, Première reconnaissance et fin solo",
          "widget": {
            "kind": "choice",
            "title": "Quand avez-vous vu la cité ?",
            "options": [
              {
                "label": "Pendant un tour ordinaire",
                "outcome": "Achevez ce tour puis jouez votre ultime tour, sans tour du fantôme. Si la manche se termine avant, arrêtez la partie."
              },
              {
                "label": "Pendant mon dernier tour annoncé",
                "outcome": "Achevez ce tour. La fin de manche met fin à la partie. Aucun tour supplémentaire."
              },
              {
                "label": "Je ne l’ai pas trouvée",
                "outcome": "Notez combien de tuiles vous avez révélées. Au prochain essai, cherchez les positions qui ouvrent deux explorations."
              }
            ]
          }
        },
        {
          "id": "retour-2",
          "title": "Regardez le chemin parcouru",
          "body": [
            "Avant de ranger, retrouvez le portail. Suivez votre route du doigt. Où avez-vous passé le plus de tours ?",
            "Si une forêt vous a retenu toute la nuit, vous savez déjà ce que vous voudrez traverser avant le prochain coucher de soleil.",
            "Rassemblez votre main, votre pioche et votre défausse. Conservez les marqueurs sur la carte pour le calcul."
          ],
          "kind": "check",
          "crop": {
            "page": 3,
            "x": 0.0571,
            "y": 0.7688,
            "w": 0.2643,
            "h": 0.2
          },
          "ref": "Guide · p. 3"
        },
        {
          "id": "retour-3",
          "title": "Ce que vous rapportez",
          "body": [
            "Partez de votre Renommée. Ajoutez 2 par Sort, 1 par Action avancée, 2 par Artefact et 1 par paire de cristaux encore sur votre fiche, couleurs confondues.",
            "Ajoutez le niveau de chaque unité. Pour une blessée, divisez son niveau par deux et arrondissez vers le bas."
          ],
          "kind": "action",
          "crop": {
            "page": 4,
            "x": 0.6629,
            "y": 0.8409,
            "w": 0.1071,
            "h": 0.1161
          },
          "ref": "Guide · p. 4"
        },
        {
          "id": "retour-4",
          "title": "Ce que vous laissez derrière vous",
          "body": [
            "Ajoutez 2 par forteresse, tour de mage ou monastère incendié marqué et 2 par site d’aventure marqué. Retirez 2 par Blessure dans vos cartes. Ignorez celles des unités ici.",
            "En solo, aucun titre de majorité. Le fantôme n’a pas de score. La découverte de la cité décide de la réussite, le total mesure votre parcours."
          ],
          "kind": "action",
          "crop": {
            "page": 4,
            "x": 0.6629,
            "y": 0.8409,
            "w": 0.1071,
            "h": 0.1161
          },
          "ref": "Guide · p. 4",
          "tip": "Exemple avec 14 Renommée, 1 Sort, 2 Actions avancées, 3 cristaux, une unité saine de niveau II, une tour et 1 Blessure. Total 14 + 2 + 2 + 1 + 2 + 2 − 2 = 21."
        },
        {
          "id": "retour-5",
          "title": "Le prochain départ",
          "body": [
            "Pour rejouer cette reconnaissance, ouvrez « Mise en place ».",
            "Pour passer à la Conquête solo, gardez vos réflexes de tour et changez de fiche de scénario. Vous aurez six manches pour prendre deux cités, niveaux 5 et 8.",
            "Cette fois les découvertes ne rapporteront plus de Renommée automatique. Il faudra apprendre les assauts de cité et le décompte de conquête."
          ],
          "kind": "info",
          "crop": {
            "page": 6,
            "x": 0.0571,
            "y": 0.3387,
            "w": 0.2686,
            "h": 0.1065
          },
          "ref": "Guide · p. 6"
        }
      ]
    },
    {
      "id": "memo",
      "title": "Rappel des règles",
      "goal": "Les gestes essentiels de Première reconnaissance.",
      "modes": [
        "recap"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "memo-1",
          "title": "Tour normal",
          "body": [
            "Déplacement et explorations facultatifs, puis au plus une action. Interaction, combat ou aventure. Repos à la place de tout cela.",
            "Effets spéciaux selon le texte. Soins hors combat. Une carte au moins jouée ou défaussée si vous avez commencé avec une main non vide."
          ],
          "kind": "info",
          "crop": {
            "page": 7,
            "x": 0.7671,
            "y": 0.7796,
            "w": 0.1943,
            "h": 0.1505
          },
          "ref": "Guide · p. 7"
        },
        {
          "id": "memo-2",
          "title": "Découvrir une tuile",
          "body": [
            "Depuis une case qui touche le vide choisi, restez entre les prolongements de la côte. Verte contre deux tuiles ou contre une tuile qui en touche déjà deux. Brune contre au moins deux tuiles.",
            "Payez avant de voir, orientez comme A, installez les sites, gagnez 1 Renommée. Vous restez sur place et pouvez continuer."
          ],
          "kind": "info",
          "crop": {
            "page": 9,
            "x": 0.0543,
            "y": 0.0312,
            "w": 0.2814,
            "h": 0.2086
          },
          "ref": "Guide · p. 9"
        },
        {
          "id": "memo-3",
          "title": "Village et Réputation",
          "body": [
            "Sur place, choisissez une interaction. Totalisez l’Influence puis appliquez une fois votre modificateur.",
            "La croix interdit de négocier. Achetez autant de services compatibles que votre total le permet. Le surplus est perdu."
          ],
          "kind": "info",
          "crop": {
            "page": 9,
            "x": 0.0429,
            "y": 0.3731,
            "w": 0.1771,
            "h": 0.0978
          },
          "ref": "Guide · p. 9"
        },
        {
          "id": "memo-4",
          "title": "2 · Parade",
          "body": [
            "Distance et Siège, puis Parade entière par ennemi, puis dégâts aux unités et au héros, enfin riposte contre l’armure entière. Les cartes couchées ne tirent pas."
          ],
          "kind": "info",
          "crop": {
            "page": 11,
            "x": 0.8643,
            "y": 0.3075,
            "w": 0.0943,
            "h": 0.072
          },
          "ref": "Guide · p. 11"
        },
        {
          "id": "memo-5",
          "title": "Fin du tour",
          "body": [
            "Relancez les dés utilisés. Vérifiez que votre case est légale. Défaussez les cartes jouées, rendez le mana temporaire. Appliquez votre lieu, réclamez le butin puis les niveaux.",
            "Défausse libre des non-Blessures. Piochez jusqu’à votre limite sans recycler. Ne réduisez pas une main déjà trop grande."
          ],
          "kind": "info",
          "crop": {
            "page": 5,
            "x": 0.0371,
            "y": 0.6161,
            "w": 0.92,
            "h": 0.3462
          },
          "ref": "Guide · p. 5"
        },
        {
          "id": "memo-6",
          "title": "Niveau pair · 2, 4, 6, 8, 10",
          "body": [
            "À la fin du tour, après les récompenses, résolvez chaque ligne franchie. Au premier niveau pair, ouvrez trois Actions avancées en colonne. Révélez deux de vos compétences.",
            "Choisissez-en une, placez l’autre en commun et prenez une des trois Actions. Placez-la sur votre pioche.",
            "Faites descendre les autres et complétez par le haut. Révélez ensuite une compétence du fantôme en commun."
          ],
          "kind": "info",
          "crop": {
            "page": 17,
            "x": 0.17,
            "y": 0.3333,
            "w": 0.0743,
            "h": 0.2839
          },
          "ref": "Guide · p. 17"
        },
        {
          "id": "memo-7",
          "title": "Joueur fantôme",
          "body": [
            "Vide au départ de son tour ? Il annonce, vous jouez une dernière fois. Sinon, retournez 3 cartes ou ce qui reste.",
            "Pour la couleur de la troisième, retournez une carte par cristal correspondant. Aucun enchaînement. Il garde ses cristaux.",
            "Si vous annoncez vous-même, vous ne rejouez plus."
          ],
          "kind": "info",
          "crop": {
            "page": 5,
            "x": 0.0414,
            "y": 0.2849,
            "w": 0.1029,
            "h": 0.1054
          },
          "ref": "Livret de règles · Joueur fantôme"
        },
        {
          "id": "memo-8",
          "title": "Changer de manche",
          "body": [
            "Retirez les deux tactiques utilisées. Retournez le plateau et relancez les trois dés, au moins deux de base. Renouvelez les trois unités et les cartes de monastères.",
            "Offres ouvertes uniquement. Action du bas au fantôme, Sort du bas sous son paquet et cristal correspondant au fantôme. Complétez par le haut.",
            "Réactivez les unités et compétences, gardez les blessures.",
            "Remélangez chaque jeu séparément, pioche, choisissez avant le fantôme. À l’aube révélez les ruines et garnisons adjacentes concernées."
          ],
          "kind": "info",
          "crop": {
            "page": 4,
            "x": 0.3514,
            "y": 0.6763,
            "w": 0.1643,
            "h": 0.1172
          },
          "ref": "Guide · p. 17–18 et règles solo"
        },
        {
          "id": "memo-9",
          "title": "Cité",
          "body": [
            "Gagnez le point de découverte. N’entre pas.",
            "Terminez ce tour puis jouez au maximum un dernier tour si la manche le permet. Si la fin de manche était déjà annoncée, terminez seulement le tour en cours."
          ],
          "kind": "info",
          "crop": {
            "page": 3,
            "x": 0.6714,
            "y": 0.7591,
            "w": 0.2871,
            "h": 0.2118
          },
          "ref": "Guide · p. 16 et 18"
        },
        {
          "id": "memo-10",
          "title": "Réalisations",
          "body": [
            "Renommée + 2 par Sort + 1 par Action avancée + 2 par Artefact + 1 par paire de cristaux. Ajoutez les niveaux des unités, chacun réduit de moitié arrondie en dessous si blessé.",
            "Ajoutez 2 par lieu marqué, conquête ou aventure. Retirez 2 par Blessure personnelle. Aucun titre ni bonus de conquête de cité."
          ],
          "kind": "info",
          "crop": {
            "page": 4,
            "x": 0.6629,
            "y": 0.8409,
            "w": 0.1071,
            "h": 0.1161
          },
          "ref": "Guide · p. 4"
        }
      ]
    },
    {
      "id": "pause",
      "title": "Retrouver sa partie",
      "goal": "Reprendre après une pause entre deux tours.",
      "modes": [
        "reprise"
      ],
      "kind": "play",
      "steps": [
        {
          "id": "pause-1",
          "title": "À qui de jouer ?",
          "body": [
            "Replacez le plateau sur la bonne face et retrouvez les deux tactiques.",
            "Si vous avez arrêté juste après avoir refait votre main, jouez le fantôme une fois. Si vous avez déjà retourné ses cartes, reprenez directement votre tour.",
            "Si la fin était annoncée, ne donnez aucun tour supplémentaire au fantôme."
          ],
          "kind": "check",
          "crop": {
            "page": 5,
            "x": 0.0557,
            "y": 0.5151,
            "w": 0.0657,
            "h": 0.0462
          },
          "ref": "Guide · p. 5"
        },
        {
          "id": "pause-2",
          "title": "Relisez la table",
          "body": [
            "Repérez position, blessures, commandements, compétences retournées et cristaux. Comptez les deux pioches sans les mélanger. Vérifiez le dos de la prochaine tuile.",
            "Ouvrez « Partie guidée » au chapitre « À vous de jouer ». Pour la prochaine pause, prenez une photo et notez la manche, le prochain joueur et une éventuelle annonce de fin."
          ],
          "kind": "check",
          "crop": {
            "page": 5,
            "x": 0.0371,
            "y": 0.6161,
            "w": 0.92,
            "h": 0.3462
          },
          "ref": "Guide · p. 5"
        }
      ]
    }
  ],
  "aids": [
    {
      "id": "rythme",
      "title": "Tour et fantôme",
      "icon": "moments",
      "groups": [
        {
          "entries": [
            {
              "id": "debut",
              "term": "Début de votre tour",
              "body": [
                "Pioche vide ? Annoncez la fin à la place du tour, ou jouez encore avec votre main. Si main et pioche sont vides, vous devez arrêter. Une annonce ne rapporte aucun avantage du terrain.",
                "En clairière au début d’un tour joué, prenez un mana or de jour ou noir de nuit."
              ],
              "crop": {
                "page": 12,
                "x": 0.0414,
                "y": 0.8645,
                "w": 0.1757,
                "h": 0.0677
              },
              "ref": "Guide · p. 12",
              "aliases": [
                "main vide",
                "fin de round"
              ]
            },
            {
              "id": "normal",
              "term": "Tour normal",
              "body": [
                "Déplacement et explorations facultatifs, puis au plus une action. Interaction, combat ou aventure. Repos à la place de tout cela.",
                "Effets spéciaux selon le texte. Soins hors combat. Une carte au moins jouée ou défaussée si vous avez commencé avec une main non vide."
              ],
              "crop": {
                "page": 7,
                "x": 0.7671,
                "y": 0.7796,
                "w": 0.1943,
                "h": 0.1505
              },
              "ref": "Guide · p. 7",
              "aliases": [
                "action obligatoire",
                "passer"
              ]
            },
            {
              "id": "fin",
              "term": "Fin du tour",
              "body": [
                "Relancez les dés utilisés. Vérifiez que votre case est légale. Défaussez les cartes jouées, rendez le mana temporaire. Appliquez votre lieu, réclamez le butin puis les niveaux.",
                "Défausse libre des non-Blessures. Piochez jusqu’à votre limite sans recycler. Ne réduisez pas une main déjà trop grande."
              ],
              "crop": {
                "page": 5,
                "x": 0.0371,
                "y": 0.6161,
                "w": 0.92,
                "h": 0.3462
              },
              "ref": "Guide · p. 5",
              "aliases": [
                "piocher",
                "défausser",
                "refaire sa main"
              ]
            },
            {
              "id": "dummy",
              "term": "Joueur fantôme",
              "body": [
                "Vide au départ de son tour ? Il annonce, vous jouez une dernière fois. Sinon, retournez 3 cartes ou ce qui reste.",
                "Pour la couleur de la troisième, retournez une carte par cristal correspondant. Aucun enchaînement. Il garde ses cristaux.",
                "Si vous annoncez vous-même, vous ne rejouez plus."
              ],
              "crop": {
                "page": 5,
                "x": 0.0414,
                "y": 0.2849,
                "w": 0.1029,
                "h": 0.1054
              },
              "ref": "Livret de règles · Joueur fantôme",
              "aliases": [
                "chronomètre",
                "adversaire",
                "dummy",
                "automate"
              ]
            },
            {
              "id": "manche",
              "term": "Changer de manche",
              "body": [
                "Retirez les deux tactiques utilisées. Retournez le plateau et relancez les trois dés, au moins deux de base. Renouvelez les trois unités et les cartes de monastères.",
                "Offres ouvertes uniquement. Action du bas au fantôme, Sort du bas sous son paquet et cristal correspondant au fantôme. Complétez par le haut.",
                "Réactivez les unités et compétences, gardez les blessures.",
                "Remélangez chaque jeu séparément, pioche, choisissez avant le fantôme. À l’aube révélez les ruines et garnisons adjacentes concernées."
              ],
              "crop": {
                "page": 4,
                "x": 0.3514,
                "y": 0.6763,
                "w": 0.1643,
                "h": 0.1172
              },
              "ref": "Guide · p. 17–18 et règles solo",
              "aliases": [
                "jour",
                "nuit",
                "aube",
                "renouvellement"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "voyage",
      "title": "Explorer",
      "icon": "rooms",
      "groups": [
        {
          "entries": [
            {
              "id": "prix",
              "term": "Prix d’entrée",
              "body": [
                "Plaine 2, colline 3, terrain accidenté 4, marais 5. Forêt 3 de jour et 5 de nuit. Désert 5 de jour et 3 de nuit. Lac et montagne infranchissables sans effet spécial.",
                "Sur un site, regardez le terrain sous le symbole. Payez chaque case en entrant."
              ],
              "crop": {
                "page": 6,
                "x": 0.0571,
                "y": 0.3387,
                "w": 0.2686,
                "h": 0.1065
              },
              "ref": "Guide · p. 6",
              "aliases": [
                "mouvement",
                "coût",
                "forêt",
                "désert",
                "eau",
                "montagne",
                "friche"
              ]
            },
            {
              "id": "pas",
              "term": "Patrouille",
              "body": [
                "Impossible de marcher sur un ennemi errant. Un pas entre deux cases voisines du même ennemi le provoque. Arrêtez-vous sur la seconde et combattez. Une simple arrivée à côté est sûre.",
                "En cas de doute, pointez les deux cases. Touchent-elles toutes les deux le même jeton ?"
              ],
              "crop": {
                "page": 8,
                "x": 0.6643,
                "y": 0.4849,
                "w": 0.29,
                "h": 0.2097
              },
              "ref": "Guide · p. 8",
              "aliases": [
                "provocation",
                "orques",
                "adjacent"
              ]
            },
            {
              "id": "tuile",
              "term": "Découvrir une tuile",
              "body": [
                "Depuis une case qui touche le vide choisi, restez entre les prolongements de la côte. Verte contre deux tuiles ou contre une tuile qui en touche déjà deux. Brune contre au moins deux tuiles.",
                "Payez avant de voir, orientez comme A, installez les sites, gagnez 1 Renommée. Vous restez sur place et pouvez continuer."
              ],
              "crop": {
                "page": 9,
                "x": 0.0543,
                "y": 0.0312,
                "w": 0.2814,
                "h": 0.2086
              },
              "ref": "Guide · p. 9",
              "cost": "2 Mouvement",
              "aliases": [
                "révéler",
                "exploration",
                "limites",
                "brune",
                "centrale"
              ]
            },
            {
              "id": "revenir",
              "term": "Revenir sur un choix",
              "body": [
                "Recomposez votre tour tant que vous n’avez rien appris de nouveau. Une pioche, un dé lancé, une garnison dévoilée ou une tuile retournée verrouille ce qui a permis la découverte."
              ],
              "crop": {
                "page": 3,
                "x": 0.4029,
                "y": 0.7645,
                "w": 0.1943,
                "h": 0.0699
              },
              "ref": "Guide · p. 13"
            },
            {
              "id": "repli",
              "term": "Retrait forcé",
              "body": [
                "Si vous finissez sur une case interdite, retracez vos pas jusqu’à la première case sûre.",
                "Prenez une Blessure en main par pas de ce retrait forcé. Le simple retour après un assaut raté vers sa case de départ sûre est gratuit."
              ],
              "ref": "Livret de règles · Fin du tour"
            }
          ]
        }
      ]
    },
    {
      "id": "lieux",
      "title": "Sites · de la côte à la cité",
      "icon": "rooms",
      "groups": [
        {
          "entries": [
            {
              "id": "cristal",
              "term": "Mine de cristal",
              "body": [
                "Fin de tour joué sur place, même au repos, gagnez un cristal de la couleur du lieu. Si plusieurs couleurs, choisissez-en une. Maximum trois par couleur."
              ],
              "crop": {
                "page": 13,
                "x": 0.0414,
                "y": 0.0624,
                "w": 0.1743,
                "h": 0.043
              },
              "ref": "Guide · p. 13"
            },
            {
              "id": "clairiere",
              "term": "Clairière magique",
              "body": [
                "Fin du tour, retirez une Blessure de votre main ou défausse vers la réserve. Aucune unité soignée ainsi. Au début du tour suivant sur place, gagnez un mana or de jour ou noir de nuit."
              ],
              "crop": {
                "page": 12,
                "x": 0.0414,
                "y": 0.8645,
                "w": 0.1757,
                "h": 0.0677
              },
              "ref": "Guide · p. 12"
            },
            {
              "id": "assaut",
              "term": "Assaut d’un site fortifié",
              "body": [
                "Posez la garnison face cachée. Révélez-la dès que vous êtes adjacent de jour, ou à l’assaut.",
                "Payez le terrain pour entrer, perdez 1 Réputation. Le combat est obligatoire. Seul le Siège peut tirer sur le défenseur fortifié.",
                "Victoire, marquez le lieu avec un bouclier.",
                "Échec, laissez le défenseur révélé et revenez à la case précédente. Si un errant est provoqué, combats les deux. Seul le défenseur décide de la conquête."
              ],
              "crop": {
                "page": 11,
                "x": 0.5529,
                "y": 0.8183,
                "w": 0.0986,
                "h": 0.0731
              },
              "ref": "Guide · p. 11",
              "aliases": [
                "garnison",
                "remparts",
                "siège"
              ]
            },
            {
              "id": "trois",
              "term": "3 · Forteresse",
              "body": [
                "Placez une garnison grise. Appliquez « Assaut ». Une fois conquise, vous pouvez y recruter les unités au symbole correspondant lors d’une interaction ultérieure.",
                "Sur ou à côté d’une de vos forteresses, augmentez votre limite de main du nombre total de forteresses que vous contrôlez."
              ],
              "crop": {
                "page": 13,
                "x": 0.0414,
                "y": 0.7237,
                "w": 0.1757,
                "h": 0.0978
              },
              "ref": "Guide · p. 13",
              "aliases": [
                "château",
                "donjon fortifié"
              ]
            },
            {
              "id": "quatre",
              "term": "4 · Tour de mage",
              "body": [
                "Garnison violette. Ouvrez si nécessaire une colonne de trois Sorts. Appliquez « Assaut ». Victoire, choisissez gratuitement un Sort en fin de tour.",
                "Plus tard sur la tour conquise, recrutez les unités compatibles ou achetez un Sort pour 7 Influence et un mana de sa couleur. Placez-le sur votre pioche et complétez l’offre."
              ],
              "crop": {
                "page": 14,
                "x": 0.0414,
                "y": 0.243,
                "w": 0.1757,
                "h": 0.0989
              },
              "ref": "Guide · p. 14",
              "aliases": [
                "mage",
                "sortilège"
              ]
            },
            {
              "id": "cinq",
              "term": "5 · Monastère",
              "body": [
                "Ajoutez une Action avancée face visible à côté des unités par monastère intact découvert.",
                "Dans tout monastère, recrutez, achetez du Soin à 2 Influence le point ou une de ces actions à 6 Influence.",
                "Placez l’action achetée sur votre pioche puis remplacez-la dans la rangée. Les trois cartes de progression restent séparées."
              ],
              "crop": {
                "page": 15,
                "x": 0.0414,
                "y": 0.0613,
                "w": 0.1757,
                "h": 0.1011
              },
              "ref": "Guide · p. 15",
              "aliases": [
                "apprentissage",
                "formation"
              ]
            },
            {
              "id": "feu",
              "term": "Incendier un monastère",
              "body": [
                "Sur place, au lieu de négocier, perdez 3 Réputation. Combattez un violet sans fortification ni aide des unités.",
                "Échec, défausse cet ennemi. Succès, marquez les décombres, retirez une Action de la rangée des unités vers le dessous du paquet et gagnez un Artefact."
              ],
              "crop": {
                "page": 15,
                "x": 0.0414,
                "y": 0.0613,
                "w": 0.1757,
                "h": 0.1011
              },
              "ref": "Guide · p. 15",
              "aliases": [
                "brûler",
                "pillage monastère"
              ]
            },
            {
              "id": "six",
              "term": "6 · Tanière",
              "body": [
                "Posez un brun caché. Vous pouvez traverser le site librement. Sur place, consacrez une action à le révéler et le combattre avec vos troupes. Échec, le même monstre reste visible.",
                "Victoire, posez votre bouclier et gagnez deux cristaux aléatoires en fin de tour."
              ],
              "crop": {
                "page": 15,
                "x": 0.0414,
                "y": 0.5763,
                "w": 0.1757,
                "h": 0.1032
              },
              "ref": "Guide · p. 15",
              "aliases": [
                "antre",
                "monstre"
              ]
            },
            {
              "id": "sept",
              "term": "7 · Donjon",
              "body": [
                "Rien à poser à la découverte. Sur place, une action pour tirer un brun et le combattre seul.",
                "Il fait nuit à l’intérieur, même le jour. Pas d’unité, pas d’or. Défaussez le monstre en cas d’échec.",
                "Première victoire, marquez et lancez un dé. Or ou noir donne un Sort, toute couleur de base donne un Artefact. Une nouvelle visite ne rapporte que la Renommée du monstre."
              ],
              "crop": {
                "page": 15,
                "x": 0.0414,
                "y": 0.7828,
                "w": 0.1757,
                "h": 0.1011
              },
              "ref": "Guide · p. 15"
            },
            {
              "id": "huit",
              "term": "8 · Ruines",
              "body": [
                "Posez un jaune, visible le jour, caché la nuit jusqu’à l’entrée ou au matin. Sur place, dépensez une action.",
                "Autel, payez les trois manas indiqués ensemble pour 7 Renommée. Sinon tirez et combattez tous les ennemis indiqués.",
                "Les survivants restent visibles. Après réussite, marquez le lieu et prenez en fin de tour les récompenses dessinées."
              ],
              "crop": {
                "page": 16,
                "x": 0.0414,
                "y": 0.0613,
                "w": 0.1757,
                "h": 0.0989
              },
              "ref": "Guide · p. 16",
              "aliases": [
                "autel",
                "ruines antiques"
              ]
            },
            {
              "id": "rouge",
              "term": "Draconien",
              "body": [
                "Posez un rouge visible. Comme un orque, il peut être défié ou provoqué. Sa défaite donne +2 Réputation et la Renommée imprimée. Aucun bouclier sur sa case."
              ],
              "crop": {
                "page": 4,
                "x": 0.3529,
                "y": 0.0753,
                "w": 0.5257,
                "h": 0.0527
              },
              "ref": "Guide · p. 4",
              "aliases": [
                "dragon",
                "draconum"
              ]
            },
            {
              "id": "tombe",
              "term": "Tombeau",
              "body": [
                "Comme un donjon, sans unités, de nuit. Tirez un rouge à chaque tentative. Première victoire, marquez et gagnez à la fois un Sort et un Artefact."
              ],
              "crop": {
                "page": 15,
                "x": 0.0414,
                "y": 0.7828,
                "w": 0.1757,
                "h": 0.1011
              },
              "ref": "Fiche Tombeau · Guide p. 16"
            },
            {
              "id": "frayere",
              "term": "Frayère",
              "body": [
                "Placez deux bruns cachés. Sur place, consacrez une action à les combattre ensemble. Si un seul meurt, le survivant reste et vous remplacez le vaincu par un nouveau brun caché.",
                "Si les deux tombent dans le même combat, marquez et gagnez un Artefact et trois cristaux aléatoires."
              ],
              "crop": {
                "page": 4,
                "x": 0.3629,
                "y": 0.1409,
                "w": 0.07,
                "h": 0.0527
              },
              "ref": "Fiche Frayère · Guide p. 16",
              "aliases": [
                "nid",
                "zone de reproduction"
              ]
            },
            {
              "id": "cite",
              "term": "Cité",
              "body": [
                "Gagnez le point de découverte. N’entre pas.",
                "Terminez ce tour puis jouez au maximum un dernier tour si la manche le permet. Si la fin de manche était déjà annoncée, terminez seulement le tour en cours."
              ],
              "crop": {
                "page": 3,
                "x": 0.6714,
                "y": 0.7591,
                "w": 0.2871,
                "h": 0.2118
              },
              "ref": "Guide · p. 16 et 18",
              "aliases": [
                "ville",
                "victoire",
                "fin de partie"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "bourse",
      "title": "Recruter et soigner",
      "icon": "items",
      "groups": [
        {
          "entries": [
            {
              "id": "achat",
              "term": "Village et Réputation",
              "body": [
                "Sur place, choisissez une interaction. Totalisez l’Influence puis appliquez une fois votre modificateur.",
                "La croix interdit de négocier. Achetez autant de services compatibles que votre total le permet. Le surplus est perdu."
              ],
              "crop": {
                "page": 9,
                "x": 0.0429,
                "y": 0.3731,
                "w": 0.1771,
                "h": 0.0978
              },
              "ref": "Guide · p. 9",
              "aliases": [
                "commerce",
                "négociation",
                "influence"
              ]
            },
            {
              "id": "troupe",
              "term": "Recrutement",
              "body": [
                "Vérifiez le symbole du lieu, payez le prix en haut à gauche.",
                "Placez un commandement libre au-dessus de la recrue prête. À défaut, renvoyez une unité, même blessée ou épuisée. Ne complétez pas l’offre avant le changement de manche."
              ],
              "crop": {
                "page": 9,
                "x": 0.1843,
                "y": 0.8065,
                "w": 0.1586,
                "h": 0.1634
              },
              "ref": "Guide · p. 9",
              "aliases": [
                "commandement",
                "renvoyer",
                "unité"
              ]
            },
            {
              "id": "active",
              "term": "Activer une unité",
              "body": [
                "Choisissez une ligne au moment opportun, payez son éventuel mana et posez le commandement sur la carte.",
                "Épuisée, elle peut encore encaisser. Blessée, elle ne peut ni agir ni encaisser. Le soin ne la redresse pas."
              ],
              "crop": {
                "page": 9,
                "x": 0.1843,
                "y": 0.8065,
                "w": 0.1586,
                "h": 0.1634
              },
              "ref": "Guide · p. 9",
              "aliases": [
                "épuisée",
                "prête"
              ]
            },
            {
              "id": "piller",
              "term": "Piller un village",
              "body": [
                "Une fois entre deux de vos tours si vous êtes au village, vous pouvez perdre 1 Réputation pour piocher deux cartes immédiatement, même au-delà de votre limite.",
                "Faites-le après avoir refait votre main."
              ],
              "crop": {
                "page": 9,
                "x": 0.0429,
                "y": 0.3731,
                "w": 0.1771,
                "h": 0.0978
              },
              "ref": "Guide · p. 9",
              "aliases": [
                "pillage"
              ]
            },
            {
              "id": "soins",
              "term": "Soin",
              "body": [
                "Hors combat, 1 Soin retire une Blessure de votre main vers la réserve. Pour retirer une Blessure d’unité, payez son niveau entier en points de Soin. Répétez pour une seconde Blessure.",
                "En interaction, 1 Soin coûte 3 Influence au village ou 2 au monastère. Seule une règle spéciale comme la clairière permet de soigner dans la défausse."
              ],
              "crop": {
                "page": 4,
                "x": 0.6629,
                "y": 0.3903,
                "w": 0.1086,
                "h": 0.1151
              },
              "ref": "Guide · p. 4",
              "aliases": [
                "guérir",
                "blessé"
              ]
            },
            {
              "id": "repos",
              "term": "Repos ou épuisement",
              "body": [
                "À la place du tour normal, défaussez une carte non Blessure et autant de Blessures que vous voulez. Si votre main ne contient que des Blessures, défaussez une seule Blessure.",
                "Aucun déplacement ni interaction. Effets spéciaux et soins possibles hors combat, bénéfice du lieu en fin de tour. Les cartes défaussées reviendront."
              ],
              "crop": {
                "page": 4,
                "x": 0.6629,
                "y": 0.3903,
                "w": 0.1086,
                "h": 0.1151
              },
              "ref": "Guide · p. 4",
              "aliases": [
                "récupération lente",
                "main bloquée"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "armes",
      "title": "Combat",
      "icon": "combat",
      "groups": [
        {
          "entries": [
            {
              "id": "lire",
              "term": "Lire le jeton",
              "body": [
                "Haut = armure à vaincre. Gauche = attaque à parer. Bas = Renommée. Vérifiez les pouvoirs avant de dépenser quoi que ce soit."
              ],
              "crop": {
                "page": 10,
                "x": 0.1929,
                "y": 0.2839,
                "w": 0.1486,
                "h": 0.1118
              },
              "ref": "Guide · p. 10"
            },
            {
              "id": "distance",
              "term": "1 · Distance et Siège",
              "body": [
                "Atteignez l’armure en une attaque. Pas de carte couchée. Fortifié, Siège seul. Doublement fortifié, aucun tir. Tout ennemi éliminé rapporte sa Renommée et ne frappe plus."
              ],
              "crop": {
                "page": 10,
                "x": 0.6671,
                "y": 0.4946,
                "w": 0.2914,
                "h": 0.1312
              },
              "ref": "Guide · p. 10",
              "aliases": [
                "tir",
                "phase à distance"
              ]
            },
            {
              "id": "parade",
              "term": "2 · Parade",
              "body": [
                "Parez chaque ennemi survivant séparément. Atteignez son attaque après modificateurs ou subissez tout. Les cartes couchées valent 1 Parade physique. Aucun excédent reporté."
              ],
              "crop": {
                "page": 11,
                "x": 0.8643,
                "y": 0.3075,
                "w": 0.0943,
                "h": 0.072
              },
              "ref": "Guide · p. 11",
              "aliases": [
                "bloquer",
                "blocage"
              ]
            },
            {
              "id": "degats",
              "term": "3 · Dégâts",
              "body": [
                "Pour chaque attaque non bloquée, assignez d’abord aux unités indemnes choisies. Une seule attribution par unité et par combat. Une Blessure sur la troupe retire son armure de dégâts.",
                "Le héros prend le reste. Une Blessure en main par tranche d’armure entamée, calcul séparé pour chaque ennemi. Deux coups de 1 font deux Blessures même avec 3 Armure."
              ],
              "crop": {
                "page": 12,
                "x": 0.0871,
                "y": 0.1215,
                "w": 0.8571,
                "h": 0.2194
              },
              "ref": "Guide · p. 12",
              "aliases": [
                "encaisser",
                "attribution",
                "armure"
              ]
            },
            {
              "id": "riposte",
              "term": "4 · Attaque",
              "body": [
                "Additionnez les attaques disponibles, y compris Distance et Siège, et les cartes couchées pour 1 physique. Égalez ou dépassez l’armure entière. Pas de deuxième échange.",
                "Prenez la Renommée de chaque vaincu. Orque errant +1 Réputation, dragon errant +2. Les gardes et monstres de site ne donnent pas ces bonus."
              ],
              "crop": {
                "page": 10,
                "x": 0.1929,
                "y": 0.2839,
                "w": 0.1486,
                "h": 0.1118
              },
              "ref": "Guide · p. 10",
              "aliases": [
                "mêlée",
                "riposte"
              ]
            },
            {
              "id": "groupe",
              "term": "Plusieurs ennemis",
              "body": [
                "Attaquez-les séparément ou groupe des cibles. Additionnez leurs armures. Chaque résistance présente protège tout le groupe. Un seul fortifié impose la contrainte de tir à tout le groupe.",
                "Un groupe insuffisamment touché ne perd personne. En défense traite toujours les ennemis un par un."
              ],
              "crop": {
                "page": 16,
                "x": 0.0414,
                "y": 0.0613,
                "w": 0.1757,
                "h": 0.0989
              },
              "ref": "Guide · p. 16",
              "aliases": [
                "groupe",
                "multiple"
              ]
            },
            {
              "id": "ko",
              "term": "K.-O.",
              "body": [
                "Dès que les Blessures entrées en main pendant le combat atteignent votre limite imprimée, défausse toute votre main sauf les Blessures.",
                "Terminez les dégâts. Compétences et unités restent utilisables."
              ],
              "crop": {
                "page": 4,
                "x": 0.6629,
                "y": 0.3903,
                "w": 0.1086,
                "h": 0.1151
              },
              "ref": "Guide · p. 4",
              "aliases": [
                "assommé",
                "inconscient",
                "ko"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "ennemis",
      "title": "Pouvoirs ennemis",
      "icon": "markers",
      "groups": [
        {
          "entries": [
            {
              "id": "p-mur",
              "term": "Fortifié",
              "body": [
                "Seul le Siège peut le tuer avant la parade. Dans une tour ou forteresse il devient doublement fortifié, donc aucun tir. En attaque finale, toutes vos attaques restent valables."
              ],
              "crop": {
                "page": 11,
                "x": 0.5529,
                "y": 0.8183,
                "w": 0.0986,
                "h": 0.0731
              },
              "ref": "Guide · p. 11"
            },
            {
              "id": "p-vif",
              "term": "Vif",
              "body": [
                "Doublez la Parade nécessaire. Une attaque de 3 demande 6 Parade et cause seulement 3 dégâts si elle passe."
              ],
              "crop": {
                "page": 11,
                "x": 0.8643,
                "y": 0.3075,
                "w": 0.0943,
                "h": 0.072
              },
              "ref": "Guide · p. 11",
              "aliases": [
                "rapide"
              ]
            },
            {
              "id": "p-brutal",
              "term": "Brutal",
              "body": [
                "Doublez les dégâts si le coup passe. Attaque 4 demande 4 Parade, sinon 8 dégâts."
              ],
              "crop": {
                "page": 11,
                "x": 0.8643,
                "y": 0.3946,
                "w": 0.0943,
                "h": 0.0731
              },
              "ref": "Guide · p. 11"
            },
            {
              "id": "p-poison",
              "term": "Toxique",
              "body": [
                "Pour chaque Blessure prise en main, ajoutez aussi une Blessure à la défausse. Une troupe blessée reçoit deux Blessures."
              ],
              "crop": {
                "page": 11,
                "x": 0.8643,
                "y": 0.4785,
                "w": 0.0943,
                "h": 0.0742
              },
              "ref": "Guide · p. 11",
              "aliases": [
                "poison",
                "venin"
              ]
            },
            {
              "id": "p-paralysie",
              "term": "Paralysie",
              "body": [
                "Détruisez toute unité blessée par ce coup. À la première Blessure du héros reçue de ce coup, défausse ses cartes non Blessure en main."
              ],
              "crop": {
                "page": 11,
                "x": 0.8643,
                "y": 0.6075,
                "w": 0.0943,
                "h": 0.0742
              },
              "ref": "Guide · p. 11"
            },
            {
              "id": "p-invoc",
              "term": "Invocation",
              "body": [
                "Au début des parades, tirez un brun pour remplacer l’invocateur pendant Parade et Dégâts. Défaussez le brun sans gain puis attaque l’invocateur initial."
              ],
              "crop": {
                "page": 11,
                "x": 0.8643,
                "y": 0.743,
                "w": 0.0943,
                "h": 0.0742
              },
              "ref": "Guide · p. 11",
              "aliases": [
                "invocateur"
              ]
            },
            {
              "id": "p-resist",
              "term": "Résistance",
              "body": [
                "Additionnez les attaques du type résisté, divisez par deux en arrondissant vers le bas. Ajoutez le reste à pleine valeur. Face à une résistance physique, 5 physiques et 2 de feu valent 4."
              ],
              "crop": {
                "page": 11,
                "x": 0.8643,
                "y": 0.0742,
                "w": 0.0943,
                "h": 0.072
              },
              "ref": "Guide · p. 11"
            },
            {
              "id": "p-magie",
              "term": "Feu, glace et feu froid",
              "body": [
                "Contre le feu, parez avec glace ou feu froid. Contre la glace, feu ou feu froid.",
                "Contre le feu froid, seul le feu froid est pleinement efficace.",
                "Additionnez les parades inefficaces et divisez par deux, arrondi inférieur. Une attaque physique se pare normalement avec tout type."
              ],
              "crop": {
                "page": 14,
                "x": 0.4857,
                "y": 0.6129,
                "w": 0.17,
                "h": 0.1742
              },
              "ref": "Guide · p. 14",
              "aliases": [
                "élémentaire",
                "glace",
                "feu glacé"
              ]
            },
            {
              "id": "immunite",
              "term": "Résistance élémentaire",
              "body": [
                "Feu ou glace réduit les attaques correspondantes. Il faut les deux résistances pour réduire le feu froid.",
                "Ignorez aussi les effets hors attaque des cartes rouges ou bleues correspondantes et des capacités d’unité alimentées par cette couleur."
              ],
              "crop": {
                "page": 14,
                "x": 0.4857,
                "y": 0.6129,
                "w": 0.17,
                "h": 0.1742
              },
              "ref": "Guide · p. 14"
            },
            {
              "id": "troupes",
              "term": "Unité résistante",
              "body": [
                "Si elle résiste au coup, retirez d’abord son armure sans la blesser.",
                "S’il reste des dégâts, blessez-la puis retirez encore son armure. Même indemne elle ne peut plus recevoir de dégâts de ce combat."
              ],
              "crop": {
                "page": 9,
                "x": 0.1843,
                "y": 0.8065,
                "w": 0.1586,
                "h": 0.1634
              },
              "ref": "Guide · p. 11"
            }
          ]
        }
      ]
    },
    {
      "id": "niveau-aide",
      "title": "Progresser",
      "icon": "goal",
      "groups": [
        {
          "entries": [
            {
              "id": "niveau-pair",
              "term": "Niveau pair · 2, 4, 6, 8, 10",
              "body": [
                "À la fin du tour, après les récompenses, résolvez chaque ligne franchie. Au premier niveau pair, ouvrez trois Actions avancées en colonne. Révélez deux de vos compétences.",
                "Choisissez-en une, placez l’autre en commun et prenez une des trois Actions. Placez-la sur votre pioche.",
                "Faites descendre les autres et complétez par le haut. Révélez ensuite une compétence du fantôme en commun."
              ],
              "crop": {
                "page": 17,
                "x": 0.17,
                "y": 0.3333,
                "w": 0.0743,
                "h": 0.2839
              },
              "ref": "Guide · p. 17",
              "aliases": [
                "niveau 2",
                "renommée",
                "expérience",
                "action avancée"
              ]
            },
            {
              "id": "commun",
              "term": "Apprendre du fantôme",
              "body": [
                "À un gain de compétence ultérieur, vous pouvez choisir une compétence étrangère déjà en commun à la place des deux nouvelles.",
                "Déposez alors vos deux jetons en commun et prenez obligatoirement l’Action du bas.",
                "Vous ne pouvez pas reprendre votre propre blason dans l’offre commune. Ajoutez ensuite un nouveau jeton du fantôme."
              ],
              "crop": {
                "page": 5,
                "x": 0.6629,
                "y": 0.0796,
                "w": 0.1,
                "h": 0.0559
              },
              "ref": "Guide · p. 5",
              "aliases": [
                "compétence commune"
              ]
            },
            {
              "id": "impair",
              "term": "Niveau impair · 3, 5, 7, 9",
              "body": [
                "Retournez votre octogone supérieur et faites-en un nouveau commandement. Lisez la nouvelle armure à gauche et la nouvelle limite de main à droite. Appliquez-les dès maintenant."
              ],
              "crop": {
                "page": 5,
                "x": 0.3514,
                "y": 0.2118,
                "w": 0.1157,
                "h": 0.0645
              },
              "ref": "Guide · p. 5",
              "aliases": [
                "niveau 3",
                "limite de main"
              ]
            },
            {
              "id": "pouvoir",
              "term": "Utiliser une compétence",
              "body": [
                "En solo, appliquez les effets personnels de la compétence coopérative blanche. Le fantôme ne joue aucun effet.",
                "Lisez sa ligne sur la fiche du héros propriétaire. Flèche de retournement, une fois par manche puis face cachée. Sans symbole restrictif, une fois par tour au moment indiqué."
              ],
              "crop": {
                "page": 5,
                "x": 0.6629,
                "y": 0.0796,
                "w": 0.1,
                "h": 0.0559
              },
              "ref": "Guide · p. 17"
            }
          ]
        }
      ]
    },
    {
      "id": "magie-aide",
      "title": "Cartes, mana et butin",
      "icon": "items",
      "groups": [
        {
          "entries": [
            {
              "id": "lateral",
              "term": "Carte couchée",
              "body": [
                "Toute carte de votre main sauf Blessure peut fournir 1 Mouvement, Influence, Parade physique ou Attaque physique ordinaire à la place de son texte. Jamais de Soin, Distance ou Siège."
              ],
              "crop": {
                "page": 8,
                "x": 0.0414,
                "y": 0.1645,
                "w": 0.2957,
                "h": 0.1129
              },
              "ref": "Guide · p. 8",
              "aliases": [
                "de travers",
                "latéral",
                "inclinée"
              ]
            },
            {
              "id": "source",
              "term": "Source",
              "body": [
                "Un dé par tour sauf texte contraire. Jour, or remplace une couleur de base, noir inutilisable.",
                "Nuit, or inutilisable et noir réservé aux effets qui le demandent. Relancez uniquement les dés utilisés à la fin du tour."
              ],
              "crop": {
                "page": 6,
                "x": 0.6771,
                "y": 0.7409,
                "w": 0.27,
                "h": 0.1097
              },
              "ref": "Guide · p. 6",
              "aliases": [
                "or",
                "noir",
                "dé",
                "mana"
              ]
            },
            {
              "id": "stock",
              "term": "Mana ou cristal",
              "body": [
                "Jeton dans votre zone de jeu, mana à utiliser ce tour.",
                "Sur votre carte Héros, cristal conservé, trois maximum par couleur. Dépensez-le pour obtenir un mana de cette couleur. Ni or ni noir ne se stockent."
              ],
              "crop": {
                "page": 6,
                "x": 0.0414,
                "y": 0.872,
                "w": 0.0814,
                "h": 0.0688
              },
              "ref": "Guide · p. 6",
              "aliases": [
                "inventaire",
                "cristalliser"
              ]
            },
            {
              "id": "lancer",
              "term": "Lancer un Sort",
              "body": [
                "Effet de base, payez la couleur du Sort, même de jour. Effet puissant, uniquement la nuit, payez cette couleur et un noir. Un Sort joué rejoint normalement la défausse."
              ],
              "crop": {
                "page": 4,
                "x": 0.3514,
                "y": 0.4785,
                "w": 0.1086,
                "h": 0.1151
              },
              "ref": "Guide · p. 4",
              "aliases": [
                "sorts",
                "sort puissant"
              ]
            },
            {
              "id": "butin",
              "term": "Récompenses",
              "body": [
                "En fin de tour, pour N Artefacts tire N + 1 cartes, remettez-en une sous la pile et placez les autres sur votre pioche.",
                "Pour un Sort ou une Action avancée, choisissez dans la colonne, placez sur votre pioche et complétez par le haut.",
                "Une unité offerte ignore lieu et prix mais demande un commandement. Vous pouvez attendre le niveau gagné ce tour s’il libère une place."
              ],
              "crop": {
                "page": 4,
                "x": 0.6629,
                "y": 0.2591,
                "w": 0.1086,
                "h": 0.114
              },
              "ref": "Guide · p. 4",
              "aliases": [
                "trésor",
                "récompense"
              ]
            },
            {
              "id": "artefact",
              "term": "Utiliser un Artefact",
              "body": [
                "La ligne ordinaire se joue puis se défausse. La ligne puissante sacrifie la carte, retirez-la du jeu. Pour un étendard attribué à une unité, laissez-le auprès d’elle et appliquez son texte."
              ],
              "crop": {
                "page": 4,
                "x": 0.6629,
                "y": 0.2591,
                "w": 0.1086,
                "h": 0.114
              },
              "ref": "Guide · p. 4"
            },
            {
              "id": "aleatoire",
              "term": "Cristal aléatoire",
              "body": [
                "Lancez un dé de réserve par cristal. Couleur de base, prenez cette couleur. Or, choisissez. Noir, gagnez 1 Renommée à la place. Ne modifiez pas la Source."
              ],
              "crop": {
                "page": 6,
                "x": 0.0414,
                "y": 0.872,
                "w": 0.0814,
                "h": 0.0688
              },
              "ref": "Guide · p. 6"
            }
          ]
        }
      ]
    },
    {
      "id": "bloque",
      "title": "Si vous bloquez",
      "lead": "Les sept questions qu'on se pose en cours de partie solo.",
      "icon": "moments",
      "groups": [
        {
          "entries": [
            {
              "id": "bloc-je-n-ai-pas-de-mouveme",
              "term": "Je n’ai pas de Mouvement",
              "body": [
        "Couchez deux cartes non Blessure pour entrer en plaine ou explorer depuis un bord légal."
              ]
            },
            {
              "id": "bloc-ma-pioche-est-vide",
              "term": "Ma pioche est vide",
              "body": [
        "Ne remélangez rien. Au début de votre tour, annoncez la fin ou jouez votre main si elle contient encore des cartes."
              ]
            },
            {
              "id": "bloc-je-n-ai-rien-a-faire",
              "term": "Je n’ai rien à faire",
              "body": [
        "Si vous avez des cartes, vous devez en jouer ou défausser au moins une pendant le tour. Le repos aide à écarter des Blessures."
              ]
            },
            {
              "id": "bloc-je-suis-bloque-par-les",
              "term": "Je suis bloqué par les orques",
              "body": [
        "Approchez-vous sans longer le même jeton. Déviez votre trajet ou défiez-le depuis la case voisine."
              ]
            },
            {
              "id": "bloc-quand-changer-de-nivea",
              "term": "Quand changer de niveau ?",
              "body": [
        "Avancez tout de suite la Renommée, mais prenez le niveau après les récompenses et avant de repiocher."
              ]
            },
            {
              "id": "bloc-o-va-ma-nouvelle-carte",
              "term": "Où va ma nouvelle carte ?",
              "body": [
        "Au sommet de votre pioche. Les unités vont directement sous un commandement."
              ]
            },
            {
              "id": "bloc-dernier-tour",
              "term": "Dernier tour",
              "body": [
        "Si le fantôme annonce, vous avez un tour. Si vous annoncez, vous renoncez au vôtre. La découverte de la cité ne prolonge pas une manche terminée."
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "resultat",
      "title": "Décompte solo",
      "icon": "summary",
      "groups": [
        {
          "entries": [
            {
              "id": "points",
              "term": "Réalisations",
              "body": [
                "Renommée + 2 par Sort + 1 par Action avancée + 2 par Artefact + 1 par paire de cristaux. Ajoutez les niveaux des unités, chacun réduit de moitié arrondie en dessous si blessé.",
                "Ajoutez 2 par lieu marqué, conquête ou aventure. Retirez 2 par Blessure personnelle. Aucun titre ni bonus de conquête de cité."
              ],
              "crop": {
                "page": 4,
                "x": 0.6629,
                "y": 0.8409,
                "w": 0.1071,
                "h": 0.1161
              },
              "ref": "Guide · p. 4",
              "aliases": [
                "score",
                "points",
                "bilan"
              ]
            }
          ]
        }
      ]
    }
  ],
  "index": []
}
