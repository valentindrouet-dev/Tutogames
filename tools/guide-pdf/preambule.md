# À qui s'adresse ce document

Vous allez transformer le livret de règles d'un jeu de société en **tutoriel
jouable sur iPad** : une suite d'écrans qui mène un joueur de la boîte fermée
à la fin de sa première partie.

Ce document est le contrat complet. Il contient :

- la **démarche**, en douze étapes, de la lecture du livret à la publication ;
- les **règles de rédaction**, qui disent comment écrire une étape ;
- le **découpage** : comment un livret de règles devient des chapitres et des
  étapes, et combien il en faut ;
- la **construction des écrans** : les découpes d'images, le matériel, les
  aides de jeu, l'index ;
- le **modèle de données** exact, en annexe, pour n'avoir à deviner aucun nom
  de champ ;
- l'**outillage** et le **contrôle avant publication**.

## Ce qu'il vous faut avant de commencer

1. **Le PDF du livret de règles**, dans la langue que vous allez écrire si
   possible. S'il n'est pas exploitable dans cette langue, lisez la section
   « Quand ce sont les images qui sont en anglais » : le cas est prévu.
2. **Le dépôt** `valentindrouet-dev/Tutogames`, et `npm install`.
3. **Node 20 ou plus.** Tout l'outillage est en JavaScript, sans service
   externe : l'ingestion, les découpes et les contrôles tournent en local.

## Les trois principes à ne jamais perdre de vue

**Un tutoriel est de la donnée, pas du code.** Ajouter un jeu, c'est ajouter
un fichier dans `src/games/` et l'inscrire dans `src/games/index.ts`. Si vous
devez toucher au moteur pour faire passer un jeu, c'est qu'il manque une
primitive générique : ajoutez-la au moteur, jamais un cas particulier dans un
jeu.

**On n'extrapole jamais au-delà de la source.** Tout ce que le tutoriel
affirme vient du livret. Ce qui vient d'ailleurs — un conseil de joueur, une
habitude de table — se signale explicitement comme « hors livret » (§10). Un
tutoriel qui invente une règle est pire qu'un tutoriel incomplet.

**On écrit comme un livret de règles, pas comme une IA.** Des phrases
courtes, à l'impératif, sans emphase ni enthousiasme. Le joueur a le jeu
devant lui : il veut savoir quoi faire, pas qu'on lui vende le jeu.
