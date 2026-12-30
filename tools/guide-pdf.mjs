#!/usr/bin/env node
/**
 * Exporte GUIDE_CREATION_TUTO.md en PDF autonome.
 *
 * Le guide vit dans le dépôt et change avec le code ; un PDF partagé se périme
 * donc tout seul. Ce script le refait en une commande, avec deux annexes que
 * le markdown n'a pas : le modèle de données (`src/engine/types.ts`) et la
 * liste des commandes. De quoi confier le travail à quelqu'un qui n'a pas le
 * dépôt sous les yeux.
 *
 *   npm run guide-pdf [-- <chemin de sortie>]
 *
 * Demande `pandoc` (paquet système) et `playwright` (npm). Les deux sont
 * vérifiés avant de commencer, pour échouer avec une phrase utile plutôt
 * qu'une trace d'erreur.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ASSETS = join(ROOT, 'tools', 'guide-pdf')
const out = resolve(process.argv[2] ?? join(ROOT, 'Guide-creation-tutoriel-TutoGames.pdf'))

/** Un prérequis manquant se dit en français, pas en trace d'exécution. */
function need(cmd, how) {
  try {
    execFileSync('sh', ['-c', `command -v ${cmd}`], { stdio: 'ignore' })
  } catch {
    console.error(`Il manque « ${cmd} ». ${how}`)
    process.exit(1)
  }
}
need('pandoc', 'Installez-le : apt-get install pandoc')

let chromium
try {
  ({ chromium } = await import('playwright'))
} catch {
  console.error('Il manque « playwright ». Installez-le : npm install --no-save playwright')
  process.exit(1)
}

const CHROME = '/opt/pw-browsers/chromium'
const version = JSON.parse(readFileSync(join(ROOT, 'version.json'), 'utf8'))

// ---- 1. Composer le markdown : préambule, guide, annexes ------------------
const guide = readFileSync(join(ROOT, 'GUIDE_CREATION_TUTO.md'), 'utf8')
  // Le titre du guide est remplacé par la page de titre du PDF.
  .replace(/^# Guide de création d'un tutoriel TutoGames\n/, '')
  // Les sections du guide descendent d'un cran : le préambule occupe le niveau 1.
  .replace(/^(#{2,})/gm, (m) => '#'.repeat(m.length - 1))

const types = readFileSync(join(ROOT, 'src', 'engine', 'types.ts'), 'utf8').trimEnd()
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))

const annexes = `
# Annexe A — Le modèle de données

Ce fichier est \`src/engine/types.ts\`. C'est le contrat exact entre le contenu
et le moteur : tout champ que vous écrivez dans un fichier de jeu est ici, et
rien d'autre n'existe. Les commentaires disent pourquoi chaque champ existe, ce
qui compte autant que sa forme.

Si vous avez besoin d'un champ qui n'y figure pas, ne le bricolez pas dans le
fichier du jeu : ajoutez-le ici, et documentez-le dans le guide **dans le même
commit**.

\`\`\`typescript
${types}
\`\`\`

# Annexe B — L'outillage

Toutes les commandes se lancent depuis la racine du dépôt.

| Commande | Ce qu'elle fait |
|---|---|
| \`npm run ingest -- <pdf> <id>\` | Ingère un PDF de règles : rend chaque page en image et écrit \`games/<id>/pages.json\`. |
| \`npm run merge -- <a.pdf> <b.pdf> <sortie>\` | Fusionne plusieurs livrets en un seul PDF avant ingestion. |
| \`npm run extract -- <pdf> <id>\` | Propose des rectangles de découpe en lisant les images intégrées du PDF. |
| \`npm run grid -- <pdf> <pages>\` | Rend une page sous une grille de coordonnées normalisées, pour mesurer une découpe au lieu de la deviner. |
| \`npm run crops [-- <jeu>] [--force]\` | Rend toutes les découpes déclarées. Sans argument : tous les jeux. |
| \`npm run snap [-- <jeu>] [--write]\` | Propose de recaler les découpes sur les blancs de la page. Propose seulement, sauf \`--write\`. |
| \`npm run players [-- <jeu>]\` | Relève ce que chaque effectif voit : utile pour vérifier qu'un mode solo est complet. |
| \`npm run aids [-- <jeu>]\` | Liste le matériel dont les variétés ne sont pas encore décrites. |
| \`npm run vo [-- <jeu>]\` | Audite le glossaire VO : termes jamais rencontrés, pluriels fabriqués, couverture des aides. |
| \`npm run typecheck\` | Vérifie que les fichiers de jeu respectent le modèle. **À lancer après chaque écriture.** |
| \`npm run build\` | Construit le site. |
| \`npm run dev\` | Serveur de développement, pour relire à l'écran. |
| \`npm run guide-pdf\` | Refait ce document. |

## L'ordre dans lequel on s'en sert

\`\`\`
npm run merge      (si le livret est en plusieurs fichiers)
npm run ingest     une seule fois par jeu
npm run extract    pour les découpes que le PDF sait donner seul
npm run grid       à chaque fois qu'on doute d'une coordonnée
npm run crops      après chaque lot de découpes écrites
npm run snap       pour un dernier recalage, en relisant chaque proposition
npm run typecheck  après chaque écriture
npm run players    avant de déclarer le solo terminé
npm run aids       avant de déclarer le matériel terminé
npm run vo         si le jeu a un glossaire
npm run build      avant publication
\`\`\`

*Ce document a été produit à partir du dépôt en version ${version.version}.
Les ${Object.keys(pkg.scripts).length} commandes ci-dessus sont celles de ce
\`package.json\`.*
`

const dir = mkdtempSync(join(tmpdir(), 'guide-pdf-'))
const md = join(dir, 'complet.md')
writeFileSync(md, [readFileSync(join(ASSETS, 'preambule.md'), 'utf8'), guide, annexes].join('\n\n'))

// ---- 2. Markdown vers HTML ------------------------------------------------
const html = join(dir, 'complet.html')
const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const title = readFileSync(join(ASSETS, 'title.html'), 'utf8')
  .replace('{{version}}', version.version)
  .replace('{{date}}', date)
writeFileSync(join(dir, 'title.html'), title)

execFileSync('pandoc', [
  md,
  '--from=markdown+pipe_tables+backtick_code_blocks',
  '--to=html5', '--standalone',
  '--toc', '--toc-depth=2',
  '--metadata', 'title=Créer un tutoriel TutoGames',
  '--metadata', 'lang=fr',
  `--css=${join(ASSETS, 'style.css')}`,
  `--include-before-body=${join(dir, 'title.html')}`,
  '-o', html,
], { stdio: 'inherit' })

// Pandoc pose un bloc de titre qui ferait doublon, et le sommaire mérite le sien.
let page = readFileSync(html, 'utf8')
  .replace(/<header[^>]*id="title-block-header"[\s\S]*?<\/header>/, '')
  .replace('<nav id="TOC" role="doc-toc">',
           '<nav id="TOC" role="doc-toc"><h1 style="margin-bottom:6mm">Sommaire</h1>')
writeFileSync(html, page)

// ---- 3. HTML vers PDF -----------------------------------------------------
if (!existsSync(CHROME)) {
  console.error(`Chromium est introuvable à ${CHROME}.`)
  process.exit(1)
}
const browser = await chromium.launch({ executablePath: CHROME })
const tab = await browser.newPage()
await tab.goto('file://' + html, { waitUntil: 'networkidle' })
await tab.emulateMedia({ media: 'print' })
await tab.pdf({
  path: out,
  format: 'A4',
  printBackground: true,
  margin: { top: '20mm', bottom: '18mm', left: '18mm', right: '18mm' },
  displayHeaderFooter: true,
  headerTemplate: '<div></div>',
  footerTemplate:
    '<div style="width:100%;font-family:Inter,sans-serif;font-size:7.5pt;color:#8a9a90;' +
    'padding:0 18mm;display:flex;justify-content:space-between;">' +
    `<span>Créer un tutoriel TutoGames · v${version.version}</span>` +
    '<span class="pageNumber"></span></div>',
})
await browser.close()

const { size } = (await import('node:fs')).statSync(out)
console.log(`${out} — ${Math.round(size / 1024)} Ko`)
