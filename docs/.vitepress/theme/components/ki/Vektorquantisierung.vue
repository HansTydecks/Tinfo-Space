<script setup>
// Vektorquantisierung am Beispiel „Affen suchen Bananenbäume“:
// Für jede Sichtung zieht die nächstgelegene Affenfamilie (Prototyp) ein Stück in Richtung des Baums.
import { ref, computed, watch } from 'vue'
import { useAbspielen } from '../krypto/useAbspielen.js'
import { zufall, normal } from './zufall.js'

const W = 100, H = 70, S = 4 // Kartengröße in Einheiten, Pixel pro Einheit
const FAMILIEN = [
  { name: 'Blau', farbe: '#2f80ed' },
  { name: 'Rot', farbe: '#e5484d' },
  { name: 'Lila', farbe: '#8e4ec6' },
]
const seed = ref(7)
const modus = ref('halb') // 'halb' | 'kleiner'
const zeigeZentren = ref(false)
const faerbung = ref('damals') // 'damals': Familie, die beim Sichten gezogen ist · 'jetzt': aktuell nächstes Nest

function erzeuge(sd) {
  const r = zufall(sd)
  // drei Baumgruppen mit Abstand zueinander
  let zentren
  do {
    zentren = FAMILIEN.map(() => [14 + r() * (W - 28), 12 + r() * (H - 24)])
  } while (zentren.some((a, i) => zentren.some((b, j) => i < j && Math.hypot(a[0] - b[0], a[1] - b[1]) < 34)))
  const baeume = []
  zentren.forEach((z) => {
    for (let k = 0; k < 7; k++) {
      baeume.push([
        Math.min(W - 3, Math.max(3, z[0] + normal(r) * 5.5)),
        Math.min(H - 3, Math.max(3, z[1] + normal(r) * 5.5)),
      ])
    }
  })
  for (let i = baeume.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [baeume[i], baeume[j]] = [baeume[j], baeume[i]] }
  const start = FAMILIEN.map(() => [8 + r() * (W - 16), 8 + r() * (H - 16)])
  return { zentren, baeume, start }
}
const daten = computed(() => erzeuge(seed.value))

// Alle Schritte vorausberechnen
const schritte = computed(() => {
  const { baeume, start } = daten.value
  let pos = start.map((p) => [...p])
  const zaehler = FAMILIEN.map(() => 0) // bei „kleiner werdend“: Nest = Mittelpunkt aller bisher angezogenen Bäume
  return baeume.map((b) => {
    const abst = pos.map((p) => Math.hypot(p[0] - b[0], p[1] - b[1]))
    const n = abst.indexOf(Math.min(...abst))
    const faktor = modus.value === 'halb' ? 0.5 : 1 / (zaehler[n] + 1)
    zaehler[n]++
    const von = [...pos[n]]
    const nach = [von[0] + (b[0] - von[0]) * faktor, von[1] + (b[1] - von[1]) * faktor]
    pos = pos.map((p, i) => (i === n ? nach : p))
    return { baum: b, n, abstand: abst[n], von, nach, faktor, pos: pos.map((p) => [...p]) }
  })
})
const { index, laeuft, weiter, zurueck, abspielen, neu, alles } = useAbspielen(() => schritte.value.length, 900)
const s = computed(() => (index.value >= 0 ? schritte.value[index.value] : null))
const positionen = computed(() => (s.value ? s.value.pos : daten.value.start))
const gesehen = computed(() => schritte.value.slice(0, index.value + 1))

// Güte: mittlerer Abstand aller Bäume zum nächsten Nest
const guete = computed(() => {
  const p = positionen.value
  const d = daten.value.baeume.map((b) => Math.min(...p.map((q) => Math.hypot(q[0] - b[0], q[1] - b[1]))))
  return d.reduce((a, b) => a + b, 0) / d.length
})
const naechstes = (b, p) => {
  const d = p.map((q) => Math.hypot(q[0] - b[0], q[1] - b[1]))
  return d.indexOf(Math.min(...d))
}
const farbeVon = (st) => FAMILIEN[faerbung.value === 'jetzt' ? naechstes(st.baum, positionen.value) : st.n].farbe
// wie viele schon gesehene Bäume gehören jetzt zu einem anderen Nest als beim Sichten?
const gewechselt = computed(() => gesehen.value.filter((st) => naechstes(st.baum, positionen.value) !== st.n).length)
// am Ende zählt das jetzt nächste Nest, beim Neustart wieder die Färbung „beim Sichten“
watch(index, (i, alt) => {
  if (i === schritte.value.length - 1 && alt !== i) faerbung.value = 'jetzt'
  else if (i < 0) faerbung.value = 'damals'
})
const fmt = (x) => x.toFixed(1).replace('.', ',')
const neueDaten = () => { neu(); seed.value = Math.floor(Math.random() * 1e6) }
const setzeModus = (m) => { neu(); modus.value = m }
</script>

<template>
  <div class="kgv">
    <svg :viewBox="`-6 -6 ${W * S + 12} ${H * S + 12}`" class="kgv-karte" role="img"
      :aria-label="`Waldkarte mit ${daten.baeume.length} Bananenbäumen und drei Affenfamilien. Schritt ${index + 1}.`">
      <rect x="0" y="0" :width="W * S" :height="H * S" rx="14" class="kgv-wald" />
      <g class="kgv-gitter">
        <line v-for="x in 9" :key="'x' + x" :x1="x * 10 * S" :x2="x * 10 * S" y1="0" :y2="H * S" />
        <line v-for="y in 6" :key="'y' + y" x1="0" :x2="W * S" :y1="y * 10 * S" :y2="y * 10 * S" />
      </g>

      <!-- Wahre Gruppenzentren -->
      <g v-if="zeigeZentren">
        <circle v-for="(z, i) in daten.zentren" :key="'z' + i" :cx="z[0] * S" :cy="z[1] * S" r="34" class="kgv-zentrum" />
      </g>

      <!-- schon verarbeitete Bäume (blass, in der Farbe der Familie, die zu ihnen gezogen ist) -->
      <g v-for="(st, i) in gesehen" :key="'b' + i" :transform="`translate(${st.baum[0] * S},${st.baum[1] * S})`"
        :class="['kgv-baum', { aktuell: i === index }]">
        <rect x="-1.6" y="2" width="3.2" height="8" rx="1" fill="#7a4b20" />
        <circle r="7.5" fill="#2e8b3e" :stroke="farbeVon(st)" stroke-width="2.5" />
        <path d="M-3.5,-1 Q0,4.5 3.5,-1" stroke="#ffd43b" stroke-width="2.6" fill="none" stroke-linecap="round" />
      </g>

      <!-- Bewegung der Familie im aktuellen Schritt -->
      <g v-if="s">
        <line :x1="s.von[0] * S" :y1="s.von[1] * S" :x2="s.baum[0] * S" :y2="s.baum[1] * S" class="kgv-weg" />
        <circle :cx="s.von[0] * S" :cy="s.von[1] * S" r="12" class="kgv-alt" :stroke="FAMILIEN[s.n].farbe" />
      </g>

      <!-- Affenfamilien (Prototypen) -->
      <g v-for="(p, i) in positionen" :key="'f' + i" class="kgv-familie" :style="{ transform: `translate(${p[0] * S}px, ${p[1] * S}px)` }">
        <circle r="15" :fill="FAMILIEN[i].farbe" />
        <circle cx="-10" cy="-6" r="5" fill="#8b5a2b" /><circle cx="10" cy="-6" r="5" fill="#8b5a2b" />
        <circle r="10" fill="#8b5a2b" />
        <ellipse cy="3" rx="7" ry="5.5" fill="#f1c27d" />
        <circle cx="-3.5" cy="-3" r="1.5" fill="#222" /><circle cx="3.5" cy="-3" r="1.5" fill="#222" />
      </g>
    </svg>

    <div class="kg-zeile">
      <button class="kg-btn" :disabled="index < 0" @click="zurueck">◀ Zurück</button>
      <button class="kg-btn kg-btn--haupt" @click="abspielen">{{ laeuft ? '⏸ Pause' : '▶ Abspielen' }}</button>
      <button class="kg-btn" :disabled="index >= schritte.length - 1" @click="weiter">Nächste Sichtung ▶</button>
      <button class="kg-btn" @click="alles">⏭ Ende</button>
      <button class="kg-btn" @click="neueDaten">🎲 Neuer Wald</button>
    </div>
    <div class="kg-zeile">
      <span class="kg-label">Schrittweite:</span>
      <button class="kg-btn" :aria-pressed="modus === 'halb'" @click="setzeModus('halb')">immer der halbe Weg</button>
      <button class="kg-btn" :aria-pressed="modus === 'kleiner'" @click="setzeModus('kleiner')">kleiner werdend</button>
      <button class="kg-btn" :aria-pressed="zeigeZentren" @click="zeigeZentren = !zeigeZentren">Echte Baumgruppen zeigen</button>
    </div>
    <div class="kg-zeile">
      <span class="kg-label">Baum-Farbe:</span>
      <button class="kg-btn" :aria-pressed="faerbung === 'damals'" @click="faerbung = 'damals'">wer beim Sichten hinzog</button>
      <button class="kg-btn" :aria-pressed="faerbung === 'jetzt'" @click="faerbung = 'jetzt'">nächstes Nest jetzt</button>
    </div>
    <div class="kg-erklaerung" aria-live="polite">
      <template v-if="!s">
        Die drei Affenfamilien starten an <b>zufälligen</b> Stellen. Wo die Bananenbäume wachsen, weiß niemand.
        Gleich kommen die Sichtungen einzeln herein.
      </template>
      <template v-else>
        Sichtung {{ index + 1 }} von {{ schritte.length }}: Baum bei ({{ Math.round(s.baum[0]) }}|{{ Math.round(s.baum[1]) }}).
        Am nächsten ist Familie <b :style="{ color: FAMILIEN[s.n].farbe }">{{ FAMILIEN[s.n].name }}</b> (Abstand {{ fmt(s.abstand) }}).
        Sie zieht <b>{{ s.faktor === 0.5 ? 'den halben Weg' : s.faktor === 1 ? 'den ganzen Weg (erster Baum)' : `1/${Math.round(1 / s.faktor)} des Weges` }}</b> auf den Baum zu.
        <template v-if="index === schritte.length - 1"><br>Fertig. Mittlerer Abstand eines Baums zum nächsten Nest: <b>{{ fmt(guete) }}</b>.
          Die Bäume sind jetzt nach dem <b>nächsten Nest</b> gefärbt<template v-if="gewechselt">: {{ gewechselt }} {{ gewechselt === 1 ? 'Baum gehört' : 'Bäume gehören' }} heute zu einer anderen Familie als beim Sichten</template>.</template>
      </template>
    </div>
  </div>
</template>

<style>
.kgv-karte { max-width: 640px !important; margin: 0 auto; }
.kgv-wald { fill: color-mix(in srgb, #30a46c 16%, var(--kg-flaeche)); stroke: color-mix(in srgb, #30a46c 50%, var(--kg-flaeche)); stroke-width: 2; }
.kgv-gitter line { stroke: color-mix(in srgb, #30a46c 22%, transparent); stroke-width: 1; }
.kgv-zentrum { fill: none; stroke: var(--vp-c-text-2); stroke-width: 2; stroke-dasharray: 5 4; }
.kgv-baum { opacity: 0.45; transition: opacity 0.4s; }
.kgv-baum.aktuell { opacity: 1; animation: kgv-plopp 0.4s ease; }
@keyframes kgv-plopp { from { transform-box: fill-box; scale: 0.2; } }
.kgv-weg { stroke: var(--vp-c-text-2); stroke-width: 2; stroke-dasharray: 4 4; }
.kgv-alt { fill: none; stroke-width: 2; stroke-dasharray: 3 3; opacity: 0.7; }
.kgv-familie { transition: transform 0.6s cubic-bezier(0.3, 0.8, 0.3, 1); filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25)); }
</style>
