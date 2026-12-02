// Prüft die Algorithmus-Animationen (docs/animationen/*) gegen echtes Python (Pyodide in Node).
//
//   npm run test:animationen
//   npm run test:animationen -- --runs 50
//
// Geprüft wird je Algorithmus (docs/.vitepress/theme/components/algo-animation/algorithmen.js):
//   - der Code der Kapitelseite (docs/snippets/algorithmen/<slug>.py) läuft durch den Tracer,
//     ohne Fehler und ohne an die Schrittgrenze zu stoßen
//   - die aufgezeichnete Ausgabe ist dieselbe wie bei einem normalen Lauf
//   - Sortieren: die letzte Rückgabe ist die sortierte Eingabeliste
//     Suchen: `position` am Ende stimmt
//   - jeder Zeiger/Bereich-Ausdruck ist in mindestens einem Schritt auswertbar
//     (sonst passt ein Variablenname nicht mehr zum Code)
//   - das Gleiche für zufällige Eingaben (wie der 🎲-Knopf sie erzeugt)
// Außerdem: Jeder <!-- ANIM: slug -->-Marker hat eine Seite und einen Eintrag und umgekehrt,
// und die Kapitelseiten binden genau diese Snippet-Datei ein.

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadPyodide } from 'pyodide'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const aaDir = join(root, 'docs', '.vitepress', 'theme', 'components', 'algo-animation')
const snippetDir = join(root, 'docs', 'snippets', 'algorithmen')
const kapitelDir = join(root, 'docs', 'students', 'informatik', 'algorithmen', 'python-kurs', 'fortgeschritten')

const { ALGORITHMEN, ausdrueckeFuer, eingabeLesen, eingabeEinsetzen, zufallsEingabe } = await import(
  pathToFileURL(join(aaDir, 'algorithmen.js')).href
)

const args = process.argv.slice(2)
const runsIdx = args.indexOf('--runs')
const RUNS = runsIdx >= 0 ? Number(args[runsIdx + 1]) : 20
const MAX_SCHRITTE = 3000

const fehler = []
const melde = (wo, text) => fehler.push(`${wo}: ${text}`)

// Reproduzierbarer Zufall (mulberry32)
function zufallsquelle(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// ---------------------------------------------------------------------------
// Python vorbereiten
// ---------------------------------------------------------------------------
const py = await loadPyodide()
py.runPython(readFileSync(join(aaDir, 'tracer.py'), 'utf8'))
py.runPython(`
import io, sys
def _normal(code):
    out = io.StringIO()
    alt = sys.stdout
    sys.stdout = out
    try:
        exec(compile(code, "<normal>", "exec"), {"__name__": "__main__"})
    finally:
        sys.stdout = alt
    return out.getvalue()
`)
const spur = py.globals.get('_spur')
const normal = py.globals.get('_normal')

function pruefeLauf(slug, algo, code, eingabe, wo) {
  const roh = spur(code, JSON.stringify({ ausdruecke: ausdrueckeFuer(algo), max_schritte: MAX_SCHRITTE }))
  const r = JSON.parse(roh)
  if (r.fehler) return melde(wo, `Fehler im Lauf: ${r.fehler}`)
  if (r.abgebrochen) return melde(wo, `mehr als ${MAX_SCHRITTE} Schritte`)
  if (!r.schritte.length) return melde(wo, 'keine Schritte aufgezeichnet')

  const erwartet = normal(code)
  if (r.ausgabe !== erwartet) melde(wo, `Ausgabe ${JSON.stringify(r.ausgabe)} ≠ normal ${JSON.stringify(erwartet)}`)

  const letzter = r.schritte[r.schritte.length - 1]
  if (algo.art === 'sortieren') {
    const soll = [...eingabe.liste].sort((a, b) => a - b)
    if (letzter.art !== 'rueckgabe' || JSON.stringify(letzter.rueckgabe) !== JSON.stringify(soll)) {
      melde(wo, `letzte Rückgabe ${JSON.stringify(letzter.rueckgabe)} ≠ ${JSON.stringify(soll)}`)
    }
  } else {
    const p = letzter.variablen.position
    const l = eingabe.liste
    const ok = algo.sortiert
      ? (p === -1 ? !l.includes(eingabe.gesucht) : l[p] === eingabe.gesucht)
      : p === l.indexOf(eingabe.gesucht)
    if (!ok) melde(wo, `position ${p} passt nicht zu gesucht=${eingabe.gesucht} in ${JSON.stringify(l)}`)
  }

  // Jeder Ausdruck muss irgendwann auswertbar sein
  const gesehen = new Set()
  for (const s of r.schritte) for (const a of Object.keys(s.marker)) gesehen.add(a)
  return gesehen
}

// ---------------------------------------------------------------------------
// Je Algorithmus
// ---------------------------------------------------------------------------
for (const [slug, algo] of Object.entries(ALGORITHMEN)) {
  const datei = join(snippetDir, `${slug}.py`)
  if (!existsSync(datei)) {
    melde(slug, `Snippet fehlt: ${datei}`)
    continue
  }
  const code = readFileSync(datei, 'utf8')
  const eingabe = eingabeLesen(algo, code)
  if (eingabe.liste.length < 2) melde(slug, 'Startliste im Code nicht gefunden')
  if (algo.art === 'suchen' && !Number.isInteger(eingabe.gesucht)) melde(slug, '`gesucht = …` nicht gefunden')

  const gesehen = pruefeLauf(slug, algo, code, eingabe, `${slug} (Original)`) || new Set()

  const zufall = zufallsquelle(1234 + slug.length)
  for (let i = 0; i < RUNS; i++) {
    const e = zufallsEingabe(algo, zufall)
    const c = eingabeEinsetzen(algo, code, e.liste, e.gesucht)
    if (c === code && JSON.stringify(e.liste) !== JSON.stringify(eingabe.liste)) {
      melde(slug, 'eingabeEinsetzen hat nichts ersetzt')
      break
    }
    const g = pruefeLauf(slug, algo, c, e, `${slug} (Zufall ${JSON.stringify(e)})`)
    if (g) for (const a of g) gesehen.add(a)
  }

  for (const a of ausdrueckeFuer(algo)) {
    if (!gesehen.has(a)) melde(slug, `Ausdruck „${a}“ ist in keinem Schritt auswertbar – passt der Variablenname?`)
  }

  if (!existsSync(join(root, 'docs', 'animationen', slug, 'index.md'))) {
    melde(slug, `Seite docs/animationen/${slug}/index.md fehlt`)
  } else {
    const seite = readFileSync(join(root, 'docs', 'animationen', slug, 'index.md'), 'utf8')
    if (!seite.includes(`<AlgoAnimation algo="${slug}" />`)) melde(slug, 'Seite enthält keine passende <AlgoAnimation>')
  }
}

// ---------------------------------------------------------------------------
// Marker auf den Kapitelseiten ↔ Animationen ↔ Snippet-Einbindung
// ---------------------------------------------------------------------------
const marker = new Set()
for (const f of readdirSync(kapitelDir).filter((f) => f.endsWith('.md'))) {
  const text = readFileSync(join(kapitelDir, f), 'utf8')
  for (const m of text.matchAll(/<!-- ANIM: ([\w-]+) -->/g)) {
    marker.add(m[1])
    if (!text.includes(`<<< @/snippets/algorithmen/${m[1]}.py`)) {
      melde(f, `Animation ${m[1]} angekündigt, aber die Seite bindet snippets/algorithmen/${m[1]}.py nicht ein`)
    }
    if (!text.includes(`href="/animationen/${m[1]}/"`)) melde(f, `Link auf /animationen/${m[1]}/ fehlt`)
  }
}
for (const m of marker) if (!ALGORITHMEN[m]) melde('Marker', `ANIM: ${m} hat keinen Eintrag in algorithmen.js`)
for (const slug of Object.keys(ALGORITHMEN)) if (!marker.has(slug)) melde('Marker', `${slug} wird auf keiner Kapitelseite angekündigt`)

// ---------------------------------------------------------------------------
if (fehler.length) {
  console.error(`✗ ${fehler.length} Problem(e):\n` + fehler.map((f) => '  - ' + f).join('\n'))
  process.exit(1)
}
console.log(`✓ ${Object.keys(ALGORITHMEN).length} Animationen geprüft (je 1 Original + ${RUNS} Zufallsläufe)`)
