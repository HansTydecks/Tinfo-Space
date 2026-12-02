// Was jede Algorithmus-Animation zeigt.
//
// Der Code selbst steht NICHT hier, sondern in docs/snippets/algorithmen/<slug>.py –
// dieselbe Datei, die auch die Kapitelseite in ihren <PyRunner> einbindet.
// Hier steht nur, wie der aufgezeichnete Lauf dargestellt wird:
//
//   listen      Reihenfolge der Listen-Variablen (die erste wird groß gezeichnet);
//               weitere Listen im aktuellen Aufruf erscheinen danach als kleine Reihen
//   zeiger      Python-Ausdrücke, die auf eine Stelle einer Liste zeigen
//               rolle: 'vergleich' | 'minimum' | 'ziel' | 'gefunden' | 'grenze'
//   bereiche    [von, bis) einer Liste, rolle: 'fertig' | 'sortiert' | 'suchbereich'
//   einzelwerte Zahl-Variablen, die als eigener Balken neben der Liste stehen (z. B. pivot)
//   eingabe     welche Codezeile die eigene Liste bzw. den Suchwert bekommt
//
// Alle Ausdrücke werden im Tracer (tracer.py) in Python ausgewertet – also genau mit
// den Variablen des echten Laufs.

const KAPITEL = '/students/informatik/algorithmen/python-kurs/fortgeschritten'

export const ALGORITHMEN = {
  bubblesort: {
    titel: 'Bubblesort',
    kapitel: `${KAPITEL}/sortieren#bubblesort`,
    art: 'sortieren',
    listen: ['liste'],
    zeiger: [
      { ausdruck: 'i', liste: 'liste', rolle: 'vergleich', name: 'i' },
      { ausdruck: 'i + 1', liste: 'liste', rolle: 'vergleich', name: 'i+1' },
    ],
    bereiche: [{ von: 'n - runde', bis: 'n', liste: 'liste', rolle: 'fertig' }],
    einzelwerte: [],
    eingabe: { listeZeile: 'print(bubblesort(' },
  },

  selectionsort: {
    titel: 'Selectionsort',
    kapitel: `${KAPITEL}/sortieren#selectionsort`,
    art: 'sortieren',
    listen: ['liste'],
    zeiger: [
      { ausdruck: 'start', liste: 'liste', rolle: 'ziel', name: 'start' },
      { ausdruck: 'min_index', liste: 'liste', rolle: 'minimum', name: 'min' },
      { ausdruck: 'i', liste: 'liste', rolle: 'vergleich', name: 'i' },
    ],
    bereiche: [{ von: '0', bis: 'start', liste: 'liste', rolle: 'fertig' }],
    einzelwerte: [],
    eingabe: { listeZeile: 'print(selectionsort(' },
  },

  insertionsort: {
    titel: 'Insertion Sort',
    kapitel: `${KAPITEL}/sortieren#insertion-sort`,
    art: 'sortieren',
    listen: ['liste'],
    zeiger: [
      { ausdruck: 'j', liste: 'liste', rolle: 'vergleich', name: 'j' },
      { ausdruck: 'j + 1', liste: 'liste', rolle: 'ziel', name: 'j+1' },
    ],
    bereiche: [{ von: '0', bis: 'i', liste: 'liste', rolle: 'sortiert' }],
    einzelwerte: ['aktuell'],
    eingabe: { listeZeile: 'print(insertionsort(' },
  },

  quicksort: {
    titel: 'Quicksort',
    kapitel: `${KAPITEL}/sortieren-schnell#quicksort`,
    art: 'sortieren',
    listen: ['liste', 'kleiner', 'gleich', 'groesser'],
    zeiger: [],
    bereiche: [],
    einzelwerte: ['pivot', 'x'],
    eingabe: { listeZeile: 'print(quicksort(' },
  },

  mergesort: {
    titel: 'Mergesort',
    kapitel: `${KAPITEL}/sortieren-schnell#mergesort`,
    art: 'sortieren',
    listen: ['liste', 'links', 'rechts', 'ergebnis'],
    zeiger: [
      { ausdruck: 'mitte', liste: 'liste', rolle: 'grenze', name: 'mitte' },
      { ausdruck: 'i', liste: 'links', rolle: 'vergleich', name: 'i' },
      { ausdruck: 'j', liste: 'rechts', rolle: 'vergleich', name: 'j' },
    ],
    bereiche: [],
    einzelwerte: [],
    eingabe: { listeZeile: 'print(mergesort(' },
  },

  'lineare-suche': {
    titel: 'Lineare Suche',
    kapitel: `${KAPITEL}/lineare-suche#lineare-suche`,
    art: 'suchen',
    listen: ['zahlen'],
    zeiger: [
      { ausdruck: 'i', liste: 'zahlen', rolle: 'vergleich', name: 'i' },
      { ausdruck: 'position', liste: 'zahlen', rolle: 'gefunden', name: 'position' },
    ],
    bereiche: [],
    einzelwerte: ['gesucht'],
    eingabe: { listeZeile: 'zahlen = ', gesuchtZeile: 'gesucht = ' },
  },

  'binaere-suche': {
    titel: 'Binäre Suche',
    kapitel: `${KAPITEL}/binaere-suche`,
    art: 'suchen',
    sortiert: true, // die Eingabeliste muss sortiert sein
    listen: ['zahlen'],
    zeiger: [
      { ausdruck: 'links', liste: 'zahlen', rolle: 'grenze', name: 'links' },
      { ausdruck: 'rechts', liste: 'zahlen', rolle: 'grenze', name: 'rechts' },
      { ausdruck: 'mitte', liste: 'zahlen', rolle: 'vergleich', name: 'mitte' },
      { ausdruck: 'position', liste: 'zahlen', rolle: 'gefunden', name: 'position' },
    ],
    bereiche: [{ von: 'links', bis: 'rechts + 1', liste: 'zahlen', rolle: 'suchbereich' }],
    einzelwerte: ['gesucht'],
    eingabe: { listeZeile: 'zahlen = ', gesuchtZeile: 'gesucht = ' },
  },
}

/** Alle Python-Ausdrücke, die der Tracer pro Schritt auswerten soll. */
export function ausdrueckeFuer(algo) {
  const menge = new Set()
  for (const z of algo.zeiger) menge.add(z.ausdruck)
  for (const b of algo.bereiche) {
    menge.add(b.von)
    menge.add(b.bis)
  }
  return [...menge]
}

/** Liest die Startliste (und ggf. den Suchwert) aus dem Code der Seite. */
export function eingabeLesen(algo, code) {
  const zeilen = code.split('\n')
  const lz = zeilen.find((z) => z.includes(algo.eingabe.listeZeile))
  const liste = lz ? JSON.parse(lz.match(/\[[^\]]*\]/)[0]) : []
  let gesucht = null
  if (algo.eingabe.gesuchtZeile) {
    const gz = zeilen.find((z) => z.startsWith(algo.eingabe.gesuchtZeile))
    gesucht = gz ? Number(gz.slice(algo.eingabe.gesuchtZeile.length)) : null
  }
  return { liste, gesucht }
}

/**
 * Setzt eine eigene Liste (und ggf. einen Suchwert) in den Code ein. Geändert wird
 * nur das Listen-Literal in der Eingabezeile bzw. die Zahl hinter `gesucht = ` –
 * der Algorithmus selbst bleibt Zeichen für Zeichen der von der Kapitelseite.
 */
export function eingabeEinsetzen(algo, code, liste, gesucht) {
  const literal = '[' + liste.join(', ') + ']'
  return code
    .split('\n')
    .map((z) => {
      if (z.includes(algo.eingabe.listeZeile)) return z.replace(/\[[^\]]*\]/, literal)
      if (algo.eingabe.gesuchtZeile && gesucht != null && z.startsWith(algo.eingabe.gesuchtZeile)) {
        return algo.eingabe.gesuchtZeile + gesucht
      }
      return z
    })
    .join('\n')
}

/** Eine zufällige Eingabe: 6–9 Werte zwischen 1 und 20. */
export function zufallsEingabe(algo, zufall = Math.random) {
  const n = 6 + Math.floor(zufall() * 4)
  let liste = Array.from({ length: n }, () => 1 + Math.floor(zufall() * 20))
  if (algo.sortiert) {
    // Verschiedene Werte, damit „gefunden an Position …" eindeutig ist
    const menge = new Set()
    while (menge.size < n) menge.add(1 + Math.floor(zufall() * 40))
    liste = [...menge].sort((a, b) => a - b)
  }
  let gesucht = null
  if (algo.art === 'suchen') {
    // Meist ein Wert aus der Liste, manchmal einer, der fehlt
    gesucht = zufall() < 0.75
      ? liste[Math.floor(zufall() * liste.length)]
      : 1 + Math.floor(zufall() * 40)
  }
  return { liste, gesucht }
}

/** Prüft eine eingetippte Liste: „5, 2, 9" → [5, 2, 9] oder eine Fehlermeldung. */
export function listeParsen(text) {
  const teile = text.split(/[\s,;]+/).filter(Boolean)
  if (teile.length < 2) return { fehler: 'Bitte mindestens 2 Zahlen eingeben.' }
  if (teile.length > 12) return { fehler: 'Höchstens 12 Zahlen – sonst wird es unübersichtlich.' }
  const zahlen = teile.map(Number)
  if (zahlen.some((z) => !Number.isInteger(z) || z < 0 || z > 99)) {
    return { fehler: 'Nur ganze Zahlen von 0 bis 99.' }
  }
  return { liste: zahlen }
}
