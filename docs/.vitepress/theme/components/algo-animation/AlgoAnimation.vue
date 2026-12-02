<script setup>
// Schritt-für-Schritt-Animation eines Such- oder Sortieralgorithmus.
//
// Ablauf:
//   1. Den Code der Kapitelseite (docs/snippets/algorithmen/<slug>.py) holen.
//   2. Ihn EINMAL im Python-Worker der Seite mit sys.settrace ausführen
//      (tracer.py). Jede ausgeführte Zeile wird zu einem Schritt mit Variablen,
//      Listen und Aufrufstapel.
//   3. Diese Schritte abspielen – vorwärts, rückwärts, automatisch.
//
// Weil der echte Code läuft, zeigt die Animation immer genau das, was auf der
// Kapitelseite steht. Ändert jemand dort den Code, ändert sich die Animation mit.

import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  ALGORITHMEN,
  ausdrueckeFuer,
  eingabeEinsetzen,
  eingabeLesen,
  listeParsen,
  zufallsEingabe,
} from './algorithmen.js'
import tracerQuelle from './tracer.py?raw'
import { highlightPython } from '../silent-teacher/highlight.js'
import { pyodideStatus, runExclusive, runInWorker } from '../../composables/usePyodide.js'

const props = defineProps({
  algo: { type: String, required: true },
})

// Dieselben Dateien, die die Kapitelseiten per `<<< @/snippets/...` einbinden
const SNIPPETS = import.meta.glob('../../../../snippets/algorithmen/*.py', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const cfg = ALGORITHMEN[props.algo]
const originalCode = (SNIPPETS[`../../../../snippets/algorithmen/${props.algo}.py`] || '').replace(/\s+$/, '') + '\n'
const startEingabe = cfg ? eingabeLesen(cfg, originalCode) : { liste: [], gesucht: null }

const ROLLEN = {
  vergleich: 'wird verglichen',
  minimum: 'bisher kleinstes',
  ziel: 'Zielplatz',
  gefunden: 'gefunden',
  fertig: 'fertig sortiert',
  sortiert: 'sortierter Teil',
  suchbereich: 'Suchbereich',
}

// ---------------------------------------------------------------------------
// Zustand
// ---------------------------------------------------------------------------
const code = ref(originalCode)
const spur = ref(null) // { schritte, ausgabe, fehler, abgebrochen }
const index = ref(0)
const laeuft = ref(false) // automatisches Abspielen
const tempo = ref(4) // 1 (langsam) … 10 (schnell)
const ladeStatus = ref('idle') // 'idle' | 'laeuft' | 'fertig' | 'fehler'
const ladeFehler = ref('')

const eingabeText = ref(startEingabe.liste.join(', '))
const gesuchtText = ref(startEingabe.gesucht == null ? '' : String(startEingabe.gesucht))
const eingabeHinweis = ref('')
const eingabeFehler = ref('')

const wurzel = ref(null)
const codeBox = ref(null)

const VERZOEGERUNG = [1500, 1100, 800, 600, 450, 330, 240, 170, 120, 80]

// ---------------------------------------------------------------------------
// Aufzeichnen
// ---------------------------------------------------------------------------
let laufNummer = 0

async function aufzeichnen() {
  if (!cfg) return
  const meinLauf = ++laufNummer
  anhalten()
  ladeStatus.value = 'laeuft'
  ladeFehler.value = ''

  const optionen = JSON.stringify({ ausdruecke: ausdrueckeFuer(cfg), max_schritte: 3000 })
  // JSON-Strings sind gültige Python-Stringliterale – so kommt der Code unverändert an.
  const programm =
    tracerQuelle +
    `\n__ergebnis__ = _spur(${JSON.stringify(code.value)}, ${JSON.stringify(optionen)})\n`

  const r = await runExclusive(() =>
    runInWorker({ code: programm, onOutput: () => {}, timeoutMs: 60000 }),
  )
  if (meinLauf !== laufNummer) return // inzwischen neu gestartet

  if (r.status !== 'ok' || !r.ergebnis) {
    ladeStatus.value = 'fehler'
    ladeFehler.value =
      r.status === 'timeout'
        ? 'Python hat zu lange gebraucht.'
        : r.message || 'Python konnte nicht gestartet werden.'
    return
  }
  const daten = JSON.parse(r.ergebnis)
  // Schlussbild: alles ausgegeben, Programm zu Ende
  const letzter = daten.schritte[daten.schritte.length - 1]
  if (letzter) {
    daten.schritte.push({
      ...letzter,
      art: 'ende',
      zeile: null,
      marker: {},
      ausgabe: daten.ausgabe.length,
    })
  }
  spur.value = daten
  index.value = 0
  ladeStatus.value = 'fertig'
}

// ---------------------------------------------------------------------------
// Was in welchem Schritt zu sehen ist (einmal pro Aufzeichnung berechnet)
// ---------------------------------------------------------------------------
const istZahlenliste = (w) => Array.isArray(w) && w.every((x) => typeof x === 'number')

const anzeigen = computed(() => {
  if (!spur.value) return []
  const reihenfolge = (name) => {
    const i = cfg.listen.indexOf(name)
    return i < 0 ? 100 : i
  }
  const ergebnis = []
  let vorher = null
  for (const s of spur.value.schritte) {
    let reihen = Object.entries(s.variablen)
      .filter(([, w]) => istZahlenliste(w))
      .sort((a, b) => reihenfolge(a[0]) - reihenfolge(b[0]))
      .map(([name, werte]) => ({ name, werte }))
    if (s.art === 'rueckgabe' && istZahlenliste(s.rueckgabe)) {
      reihen.push({ name: 'Rückgabe', werte: s.rueckgabe, rueckgabe: true })
    }
    if (!reihen.length && vorher) reihen = vorher.map((r) => ({ ...r, alt: true }))
    ergebnis.push(reihen)
    if (reihen.length) vorher = reihen
  }
  // Vor dem ersten Aufruf gibt es noch keine Liste: das erste Bild nach vorn kopieren
  const erstes = ergebnis.find((r) => r.length)
  if (erstes) for (let i = 0; i < ergebnis.length && !ergebnis[i].length; i++) ergebnis[i] = erstes
  return ergebnis
})

const maxWert = computed(() => {
  let m = 1
  for (const s of spur.value?.schritte || []) {
    for (const [name, w] of Object.entries(s.variablen)) {
      if (typeof w === 'number') {
        // Nur Einzelwerte wie pivot zählen – Zähler wie i oder n sind keine Balken
        if (cfg.einzelwerte.includes(name)) m = Math.max(m, w)
      } else if (istZahlenliste(w) && w.length) m = Math.max(m, ...w)
    }
  }
  return m
})

const schritt = computed(() => spur.value?.schritte[index.value] || null)
const anzahl = computed(() => spur.value?.schritte.length || 0)
const amEnde = computed(() => index.value >= anzahl.value - 1)

/** Balken einer Reihe samt Rollen (Vergleich, fertig, …) für den aktuellen Schritt. */
function balken(reihe, s) {
  const n = reihe.werte.length
  const gesehen = new Map()
  const ende = s.art === 'ende'
  return reihe.werte.map((wert, k) => {
    const nr = (gesehen.get(wert) || 0) + 1
    gesehen.set(wert, nr)
    const rollen = new Set()
    const zeiger = []
    if (!reihe.alt && !reihe.rueckgabe && !ende) {
      for (const z of cfg.zeiger) {
        if (z.liste !== reihe.name) continue
        const m = s.marker[z.ausdruck]
        if (m === k) {
          rollen.add(z.rolle)
          zeiger.push(z.name)
        }
      }
      for (const b of cfg.bereiche) {
        if (b.liste !== reihe.name) continue
        const von = s.marker[b.von]
        const bis = s.marker[b.bis]
        if (von == null || bis == null) continue
        if (b.rolle === 'suchbereich') {
          if (k < von || k >= bis) rollen.add('ausserhalb')
        } else if (k >= von && k < bis) rollen.add(b.rolle)
      }
    }
    if ((reihe.rueckgabe || ende) && cfg.art === 'sortieren') rollen.add('fertig')
    if (ende && cfg.art === 'suchen') {
      const p = s.variablen.position
      if (p === k) rollen.add('gefunden')
    }
    return {
      schluessel: `${wert}#${nr}`,
      wert,
      k,
      links: (k * 100) / n,
      breite: 100 / n,
      hoehe: Math.max(4, (wert / maxWert.value) * 100),
      rollen: [...rollen],
      zeiger,
    }
  })
}

const reihen = computed(() => {
  const s = schritt.value
  if (!s) return []
  return (anzeigen.value[index.value] || []).map((r, i) => ({
    ...r,
    gross: i === 0,
    balken: balken(r, s),
  }))
})

const einzelwerte = computed(() => {
  const s = schritt.value
  if (!s || s.art === 'ende') return []
  return cfg.einzelwerte
    .filter((name) => typeof s.variablen[name] === 'number')
    .map((name) => ({
      name,
      wert: s.variablen[name],
      hoehe: Math.max(4, (s.variablen[name] / maxWert.value) * 100),
    }))
})

const legende = computed(() => {
  const rollen = new Set(cfg.zeiger.map((z) => z.rolle).filter((r) => r !== 'grenze'))
  for (const b of cfg.bereiche) rollen.add(b.rolle)
  if (cfg.art === 'sortieren') rollen.add('fertig')
  if (cfg.art === 'suchen') rollen.add('gefunden')
  return [...rollen].map((r) => ({ rolle: r, text: ROLLEN[r] }))
})

// ---------------------------------------------------------------------------
// Code, Variablen, Ausgabe
// ---------------------------------------------------------------------------
const codeZeilen = computed(() =>
  code.value.replace(/\s+$/, '').split('\n').map((z) => highlightPython(z) || '&nbsp;'),
)

function darstellen(w) {
  if (Array.isArray(w)) return '[' + w.map(darstellen).join(', ') + ']'
  if (typeof w === 'string') return `'${w}'`
  if (w === null) return 'None'
  if (w === true) return 'True'
  if (w === false) return 'False'
  if (typeof w === 'object') return w.repr
  return String(w)
}

const variablen = computed(() => {
  const s = schritt.value
  if (!s) return []
  const vorher = spur.value.schritte[index.value - 1]
  return Object.entries(s.variablen).map(([name, w]) => ({
    name,
    text: darstellen(w),
    neu:
      !!vorher &&
      s.art !== 'ende' &&
      JSON.stringify(vorher.variablen[name]) !== JSON.stringify(w) &&
      vorher.stapel.length === s.stapel.length,
  }))
})

const stapelText = computed(() => {
  const s = schritt.value
  if (!s || !s.stapel.length) return 'Hauptprogramm'
  return s.stapel.join(' → ')
})

const ausgabe = computed(() => {
  const s = schritt.value
  return s && spur.value ? spur.value.ausgabe.slice(0, s.ausgabe) : ''
})

const beschreibung = computed(() => {
  const s = schritt.value
  if (!s) return ''
  if (s.art === 'ende') return 'Fertig – das Programm ist durchgelaufen.'
  if (s.art === 'rueckgabe') {
    const fn = s.stapel[s.stapel.length - 1]?.split('(')[0] || 'Die Funktion'
    return `${fn} gibt ${darstellen(s.rueckgabe)} zurück.`
  }
  return `Als Nächstes wird Zeile ${s.zeile} ausgeführt.`
})

// Aktuelle Zeile im Code-Kasten sichtbar halten (nur innerhalb des Kastens scrollen)
watch(index, async () => {
  await nextTick()
  const box = codeBox.value
  const aktiv = box?.querySelector('.aa__zeile--aktiv')
  if (!box || !aktiv) return
  const oben = aktiv.offsetTop - box.offsetTop
  if (oben < box.scrollTop || oben > box.scrollTop + box.clientHeight - 24) {
    box.scrollTop = Math.max(0, oben - box.clientHeight / 2)
  }
})

// ---------------------------------------------------------------------------
// Steuerung
// ---------------------------------------------------------------------------
let timer = null

function anhalten() {
  laeuft.value = false
  clearTimeout(timer)
  timer = null
}

function tick() {
  if (!laeuft.value) return
  if (amEnde.value) return anhalten()
  index.value++
  timer = setTimeout(tick, VERZOEGERUNG[tempo.value - 1])
}

function abspielen() {
  if (!spur.value) return
  if (laeuft.value) return anhalten()
  if (amEnde.value) index.value = 0
  laeuft.value = true
  timer = setTimeout(tick, Math.min(300, VERZOEGERUNG[tempo.value - 1]))
}

function vor() {
  anhalten()
  if (!amEnde.value) index.value++
}

function zurueck() {
  anhalten()
  if (index.value > 0) index.value--
}

function anfang() {
  anhalten()
  index.value = 0
}

function ende() {
  anhalten()
  index.value = Math.max(0, anzahl.value - 1)
}

function taste(e) {
  if (e.target.closest('input, textarea, select')) return
  if (e.key === 'ArrowRight') vor()
  else if (e.key === 'ArrowLeft') zurueck()
  else if (e.key === 'Home') anfang()
  else if (e.key === 'End') ende()
  else if (e.key === ' ' || e.key === 'Spacebar') {
    if (e.target.closest('button')) return // Leertaste auf einem Knopf = Klick
    abspielen()
  } else return
  e.preventDefault()
}

// ---------------------------------------------------------------------------
// Eigene Eingabe
// ---------------------------------------------------------------------------
function uebernehmen(liste, gesucht) {
  eingabeFehler.value = ''
  eingabeHinweis.value = ''
  if (cfg.sortiert) {
    const sortiert = [...liste].sort((a, b) => a - b)
    if (sortiert.join() !== liste.join()) {
      eingabeHinweis.value = 'Die binäre Suche braucht eine sortierte Liste – sie wurde sortiert.'
    }
    liste = sortiert
  }
  eingabeText.value = liste.join(', ')
  if (gesucht != null) gesuchtText.value = String(gesucht)
  code.value = eingabeEinsetzen(cfg, originalCode, liste, gesucht)
  aufzeichnen()
}

function eigeneEingabe() {
  const r = listeParsen(eingabeText.value)
  if (r.fehler) {
    eingabeFehler.value = r.fehler
    return
  }
  let gesucht = null
  if (cfg.art === 'suchen') {
    gesucht = Number(gesuchtText.value)
    if (!Number.isInteger(gesucht) || gesucht < 0 || gesucht > 99) {
      eingabeFehler.value = 'Gesucht: bitte eine ganze Zahl von 0 bis 99.'
      return
    }
  }
  uebernehmen(r.liste, gesucht)
}

function zufall() {
  const { liste, gesucht } = zufallsEingabe(cfg)
  uebernehmen(liste, gesucht)
}

function original() {
  eingabeText.value = startEingabe.liste.join(', ')
  gesuchtText.value = startEingabe.gesucht == null ? '' : String(startEingabe.gesucht)
  eingabeFehler.value = ''
  eingabeHinweis.value = ''
  code.value = originalCode
  aufzeichnen()
}

onMounted(() => {
  aufzeichnen()
})

onBeforeUnmount(anhalten)
</script>

<template>
  <div v-if="!cfg" class="aa aa--fehler">Unbekannter Algorithmus: {{ algo }}</div>

  <div v-else ref="wurzel" class="aa" tabindex="-1" @keydown="taste">
    <!-- Steuerung -->
    <div class="aa__steuerung" role="toolbar" aria-label="Animation steuern">
      <button class="aa__btn" type="button" title="Zum Anfang (Pos1)" aria-label="Zum Anfang"
        :disabled="!spur || index === 0" @click="anfang">⏮</button>
      <button class="aa__btn" type="button" title="Schritt zurück (←)" aria-label="Schritt zurück"
        :disabled="!spur || index === 0" @click="zurueck">◀</button>
      <button class="aa__btn aa__btn--haupt" type="button" :disabled="!spur"
        :title="laeuft ? 'Pause (Leertaste)' : 'Abspielen (Leertaste)'" @click="abspielen">
        {{ laeuft ? '⏸ Pause' : amEnde && spur ? '↺ Nochmal' : '▶ Abspielen' }}
      </button>
      <button class="aa__btn" type="button" title="Nächster Schritt (→)" aria-label="Nächster Schritt"
        :disabled="!spur || amEnde" @click="vor">Schritt ▶</button>
      <button class="aa__btn" type="button" title="Zum Ende (Ende)" aria-label="Zum Ende"
        :disabled="!spur || amEnde" @click="ende">⏭</button>
      <label class="aa__tempo">
        <span>Tempo</span>
        <input v-model.number="tempo" type="range" min="1" max="10" step="1" aria-label="Tempo" />
      </label>
      <span class="aa__zaehler" aria-live="off">
        <template v-if="spur">Schritt {{ index + 1 }} / {{ anzahl }}</template>
      </span>
    </div>

    <!-- Status -->
    <div v-if="ladeStatus === 'laeuft'" class="aa__hinweis">
      {{ pyodideStatus === 'ready' ? 'Der Code wird ausgeführt und aufgezeichnet …' : 'Python wird geladen – das dauert beim ersten Mal ein paar Sekunden …' }}
    </div>
    <div v-else-if="ladeStatus === 'fehler'" class="aa__hinweis aa__hinweis--fehler">
      {{ ladeFehler }}
      <button class="aa__btn" type="button" @click="aufzeichnen">Nochmal versuchen</button>
    </div>
    <div v-if="spur?.fehler" class="aa__hinweis aa__hinweis--fehler">
      Das Programm ist mit einem Fehler abgebrochen: <code>{{ spur.fehler }}</code>
    </div>
    <div v-if="spur?.abgebrochen" class="aa__hinweis">
      Nach {{ anzahl - 1 }} Schritten wurde die Aufzeichnung gestoppt – nimm eine kürzere Liste.
    </div>

    <!-- Bühne: Balken -->
    <div class="aa__buehne" :class="{ 'aa__buehne--leer': !reihen.length }">
      <div class="aa__stapel" :title="'Aufrufstapel: ' + stapelText">
        <span class="aa__stapel-label">Aufruf:</span> <code>{{ stapelText }}</code>
      </div>

      <div v-if="!reihen.length" class="aa__leer">
        {{ ladeStatus === 'laeuft' ? '…' : 'Noch keine Liste.' }}
      </div>

      <div class="aa__reihen">
        <div v-for="reihe in reihen" :key="reihe.name"
          class="aa__reihe" :class="{ 'aa__reihe--gross': reihe.gross, 'aa__reihe--alt': reihe.alt }">
          <div class="aa__reihe-kopf">
            <code>{{ reihe.name }}</code>
            <span v-if="reihe.alt" class="aa__reihe-info">(aus dem letzten Aufruf)</span>
            <span v-if="!reihe.werte.length" class="aa__reihe-info">leer: []</span>
          </div>
          <div class="aa__flaeche" :style="{ '--n': reihe.werte.length }">
            <div v-for="b in reihe.balken" :key="b.schluessel" class="aa__balken"
              :class="b.rollen.map((r) => 'aa__balken--' + r)"
              :style="{ left: b.links + '%', width: b.breite + '%' }">
              <div class="aa__saeule-raum">
                <div class="aa__saeule" :style="{ height: b.hoehe + '%' }"></div>
              </div>
              <div class="aa__wert">{{ b.wert }}</div>
              <div class="aa__index">{{ b.k }}</div>
              <div class="aa__zeiger">
                <span v-for="z in b.zeiger" :key="z">{{ z }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="einzelwerte.length" class="aa__einzel">
        <div v-for="e in einzelwerte" :key="e.name" class="aa__einzelwert">
          <div class="aa__einzel-raum">
            <div class="aa__saeule aa__saeule--einzel" :style="{ height: e.hoehe + '%' }"></div>
          </div>
          <div class="aa__wert">{{ e.wert }}</div>
          <code class="aa__einzel-name">{{ e.name }}</code>
        </div>
      </div>

      <ul class="aa__legende" aria-label="Farben">
        <li v-for="l in legende" :key="l.rolle"><span class="aa__farbe" :class="'aa__balken--' + l.rolle"></span>{{ l.text }}</li>
      </ul>
      <p class="aa__beschreibung" aria-live="polite">{{ beschreibung }}</p>
    </div>

    <!-- Code + Variablen -->
    <div class="aa__unten">
      <div class="aa__code-wrap">
        <div class="aa__titel">Code <span class="aa__titel-info">von der Kapitelseite</span></div>
        <pre ref="codeBox" class="aa__code"><code><span v-for="(z, i) in codeZeilen" :key="i" class="aa__zeile"
          :class="{
            'aa__zeile--aktiv': schritt && schritt.zeile === i + 1 && schritt.art === 'zeile',
            'aa__zeile--rueckgabe': schritt && schritt.zeile === i + 1 && schritt.art === 'rueckgabe',
          }"><span class="aa__nr">{{ i + 1 }}</span><span class="aa__pfeil">{{ schritt && schritt.zeile === i + 1 ? (schritt.art === 'rueckgabe' ? '↩' : '▶') : '' }}</span><span v-html="z"></span>
</span></code></pre>
      </div>

      <div class="aa__seite">
        <div class="aa__titel">Variablen</div>
        <table class="aa__vars">
          <tbody>
            <tr v-for="v in variablen" :key="v.name" :class="{ 'aa__var--neu': v.neu }">
              <th scope="row"><code>{{ v.name }}</code></th>
              <td><code>{{ v.text }}</code></td>
            </tr>
            <tr v-if="!variablen.length"><td colspan="2" class="aa__leer-klein">– noch keine –</td></tr>
          </tbody>
        </table>

        <div class="aa__titel">Ausgabe</div>
        <pre class="aa__ausgabe">{{ ausgabe || ' ' }}</pre>
      </div>
    </div>

    <!-- Eingabe -->
    <form class="aa__eingabe" @submit.prevent="eigeneEingabe">
      <label class="aa__feld">
        <span>Liste</span>
        <input v-model="eingabeText" type="text" inputmode="numeric" spellcheck="false" aria-describedby="aa-eingabe-info" />
      </label>
      <label v-if="cfg.art === 'suchen'" class="aa__feld aa__feld--klein">
        <span>gesucht</span>
        <input v-model="gesuchtText" type="text" inputmode="numeric" />
      </label>
      <button class="aa__btn" type="submit">Übernehmen</button>
      <button class="aa__btn" type="button" @click="zufall">🎲 Zufall</button>
      <button class="aa__btn" type="button" @click="original">Original</button>
      <p id="aa-eingabe-info" class="aa__eingabe-info">
        <span v-if="eingabeFehler" class="aa__fehlertext">{{ eingabeFehler }}</span>
        <span v-else-if="eingabeHinweis">{{ eingabeHinweis }}</span>
        <span v-else>Eigene Zahlen mit Komma trennen. Im Code wird nur die Liste ersetzt, der Algorithmus bleibt gleich.</span>
      </p>
    </form>

    <p class="aa__tasten">Tastatur: ← → Schritt, Leertaste Abspielen/Pause, Pos1/Ende springen.</p>
  </div>
</template>

<style scoped>
.aa {
  /* Eigene Balkenfarben: die gelben Theme-Töne von VitePress sind im hellen
     Modus braun, ein Vergleich soll aber sofort ins Auge springen. */
  --aa-normal: #7c8ce0;
  --aa-vergleich: #f5a524;
  --aa-minimum: #e5484d;
  --aa-fertig: #30a46c;
  --aa-sortiert: #a78bfa;
  --aa-einzel: #f5a524;
  margin: 16px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 12px;
  outline: none;
}

/* Steuerung ---------------------------------------------------------------- */
.aa__steuerung {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.aa__btn {
  font: inherit;
  font-size: 14px;
  line-height: 1;
  padding: 8px 12px;
  min-height: 36px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
}
.aa__btn:hover:not(:disabled) { border-color: var(--vp-c-brand-1); }
.aa__btn:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.aa__btn:disabled { opacity: 0.45; cursor: default; }
.aa__btn--haupt {
  background: var(--vp-button-brand-bg);
  border-color: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text, #fff);
  min-width: 118px;
}
.aa__tempo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  margin-left: 4px;
}
.aa__tempo input { width: 90px; accent-color: var(--vp-c-brand-1); }
.aa__zaehler {
  margin-left: auto;
  font-size: 13px;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}

.aa__hinweis {
  margin-top: 10px;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 14px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
}
.aa__hinweis--fehler { color: var(--vp-c-danger-1); }
.dark .aa {
  --aa-normal: #6f7fd6;
  --aa-vergleich: #ffb224;
  --aa-fertig: #3dd68c;
}

/* Bühne -------------------------------------------------------------------- */
.aa__buehne {
  margin-top: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 10px 12px 8px;
}
.aa__stapel {
  font-size: 13px;
  color: var(--vp-c-text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.aa__stapel code { font-size: 12px; }
.aa__leer { padding: 40px 0; text-align: center; color: var(--vp-c-text-3); }

.aa__reihe { margin-top: 8px; }
.aa__reihe--alt { opacity: 0.55; }
.aa__reihe-kopf { font-size: 13px; color: var(--vp-c-text-2); }
.aa__reihe-kopf code { font-size: 12px; }
.aa__reihe-info { margin-left: 6px; color: var(--vp-c-text-3); }

.aa__flaeche {
  position: relative;
  height: 112px;
}
.aa__reihe--gross .aa__flaeche { height: 210px; }

.aa__balken {
  position: absolute;
  top: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 3px;
  transition: left 0.35s ease;
}
.aa__saeule-raum {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.aa__saeule {
  width: 100%;
  max-width: 56px;
  border-radius: 4px 4px 0 0;
  background: var(--aa-normal);
  transition: height 0.35s ease, background-color 0.2s;
}
.aa__wert {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  color: var(--vp-c-text-1);
}
.aa__index {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  line-height: 14px;
  color: var(--vp-c-text-3);
}
.aa__zeiger {
  min-height: 16px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px;
}
.aa__zeiger span {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  line-height: 15px;
  padding: 0 3px;
  border-radius: 4px;
  background: var(--vp-c-default-soft, var(--vp-c-bg-soft));
  color: var(--vp-c-text-1);
}
.aa__reihe:not(.aa__reihe--gross) .aa__wert { font-size: 12px; }

/* Rollen-Farben */
.aa__balken--sortiert .aa__saeule, .aa__farbe.aa__balken--sortiert { background: var(--aa-sortiert); }
.aa__balken--fertig .aa__saeule, .aa__farbe.aa__balken--fertig { background: var(--aa-fertig); }
.aa__balken--gefunden .aa__saeule, .aa__farbe.aa__balken--gefunden { background: var(--aa-fertig); }
.aa__balken--minimum .aa__saeule, .aa__farbe.aa__balken--minimum { background: var(--aa-minimum); }
.aa__balken--vergleich .aa__saeule, .aa__farbe.aa__balken--vergleich { background: var(--aa-vergleich); }
.aa__balken--ziel .aa__saeule, .aa__farbe.aa__balken--ziel {
  outline: 2px dashed var(--vp-c-text-1);
  outline-offset: 1px;
}
.aa__balken--ausserhalb { opacity: 0.25; }
.aa__farbe.aa__balken--suchbereich { background: var(--aa-normal); }
.aa__farbe.aa__balken--ziel { background: var(--aa-normal); }

/* Einzelwerte (pivot, aktuell, gesucht …) */
.aa__einzel {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px dashed var(--vp-c-divider);
}
.aa__einzelwert {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 54px;
}
.aa__einzel-raum {
  height: 70px;
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.aa__saeule--einzel { max-width: 34px; background: var(--aa-einzel); }
.aa__einzel-name { font-size: 12px; }

.aa__legende {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin: 10px 0 0;
  padding: 0;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.aa__legende li { margin: 0; display: inline-flex; align-items: center; gap: 5px; }
.aa__farbe {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 3px;
  background: var(--aa-normal);
}
.aa__beschreibung {
  margin: 6px 0 0;
  font-size: 14px;
  color: var(--vp-c-text-1);
  min-height: 1.5em;
}

/* Code + Variablen --------------------------------------------------------- */
.aa__unten {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: 12px;
  margin-top: 12px;
}
.aa__titel {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  margin: 0 0 4px;
}
.aa__titel-info { font-weight: 400; color: var(--vp-c-text-3); }
.aa__seite .aa__titel + .aa__vars + .aa__titel { margin-top: 10px; }

.aa__code {
  margin: 0;
  max-height: 360px;
  overflow: auto;
  background: var(--vp-code-block-bg, var(--vp-c-bg-alt));
  border-radius: 8px;
  padding: 8px 0;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.6;
}
.aa__code code { display: block; min-width: max-content; }
.aa__zeile { display: block; padding-right: 12px; white-space: pre; }
.aa__zeile--aktiv { background: var(--vp-c-yellow-soft); }
.aa__zeile--rueckgabe { background: var(--vp-c-green-soft); }
.aa__nr {
  display: inline-block;
  width: 2.6em;
  padding-right: 0.6em;
  text-align: right;
  color: var(--vp-c-text-3);
  user-select: none;
}
.aa__pfeil {
  display: inline-block;
  width: 1.3em;
  color: var(--vp-c-text-1);
  user-select: none;
}

.aa__vars {
  display: table;
  width: 100%;
  margin: 0;
  border-collapse: collapse;
  font-size: 13px;
}
.aa__vars th, .aa__vars td {
  border: 1px solid var(--vp-c-divider);
  padding: 3px 8px;
  text-align: left;
  vertical-align: top;
}
.aa__vars th { width: 1%; white-space: nowrap; background: var(--vp-c-bg); }
.aa__vars td { word-break: break-word; background: var(--vp-c-bg); }
.aa__vars tr:nth-child(2n) td, .aa__vars tr:nth-child(2n) th { background: var(--vp-c-bg); }
.aa__var--neu td, .aa__var--neu th { background: var(--vp-c-yellow-soft) !important; }
.aa__vars code { font-size: 12px; padding: 0; background: none; }
.aa__leer-klein { color: var(--vp-c-text-3); text-align: center; }

.aa__ausgabe {
  margin: 0;
  min-height: 2.4em;
  max-height: 140px;
  overflow: auto;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  white-space: pre-wrap;
}

/* Eingabe ------------------------------------------------------------------ */
.aa__eingabe {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 8px;
  margin-top: 12px;
}
.aa__feld {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  flex: 1 1 200px;
}
.aa__feld--klein { flex: 0 0 80px; }
.aa__feld input {
  font: inherit;
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  width: 100%;
}
.aa__feld input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 1px; }
.aa__eingabe-info {
  flex-basis: 100%;
  margin: 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
}
.aa__fehlertext { color: var(--vp-c-danger-1); }
.aa__tasten { margin: 8px 0 0; font-size: 12px; color: var(--vp-c-text-3); }

/* Schmal: alles untereinander --------------------------------------------- */
@media (max-width: 640px) {
  .aa { padding: 8px; }
  .aa__unten { grid-template-columns: minmax(0, 1fr); }
  .aa__reihe--gross .aa__flaeche { height: 170px; }
  .aa__zaehler { margin-left: 0; flex-basis: 100%; }
  .aa__tasten { display: none; }
  .aa__balken { padding: 0 1px; }
}

@media (prefers-reduced-motion: reduce) {
  .aa__balken, .aa__saeule { transition: none; }
}
</style>
