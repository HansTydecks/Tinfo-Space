<script setup>
// Wortraum (Embeddings), vereinfacht auf zwei Dimensionen: Wörter mit ähnlicher Bedeutung liegen nah beieinander.
import { ref, computed } from 'vue'

const GRUPPEN = {
  obst: { name: 'Obst', farbe: '#f5a524' },
  tiere: { name: 'Tiere', farbe: '#30a46c' },
  fahrzeuge: { name: 'Fahrzeuge', farbe: '#2f80ed' },
  menschen: { name: 'Menschen', farbe: '#8e4ec6' },
  geld: { name: 'Geld', farbe: '#12a594' },
  moebel: { name: 'Sitzen', farbe: '#a1662f' },
}
const WOERTER = [
  ['Apfel', 70, 60, 'obst'], ['Birne', 100, 48, 'obst'], ['Banane', 62, 98, 'obst'], ['Orange', 112, 86, 'obst'], ['Zitrone', 140, 64, 'obst'],
  ['Hund', 300, 54, 'tiere'], ['Katze', 338, 76, 'tiere'], ['Pferd', 284, 100, 'tiere'], ['Kuh', 322, 120, 'tiere'],
  ['Auto', 470, 64, 'fahrzeuge'], ['Bus', 512, 88, 'fahrzeuge'], ['Zug', 540, 52, 'fahrzeuge'], ['Fahrrad', 470, 112, 'fahrzeuge'],
  ['Mann', 120, 250, 'menschen'], ['Frau', 200, 250, 'menschen'], ['König', 120, 320, 'menschen'], ['Königin', 200, 320, 'menschen'],
  ['Geld', 400, 236, 'geld'], ['Konto', 452, 214, 'geld'], ['Kredit', 470, 262, 'geld'], ['Bank (Geld)', 412, 284, 'geld'],
  ['Stuhl', 520, 330, 'moebel'], ['Sofa', 568, 306, 'moebel'], ['Bank (Sitz)', 516, 372, 'moebel'],
]
const modus = ref('gruppen') // gruppen | rechnen | bank
const fokus = ref(null)
const pos = Object.fromEntries(WOERTER.map(([w, x, y]) => [w, [x, y]]))
const nachbarn = computed(() => {
  if (!fokus.value) return []
  const [x, y] = pos[fokus.value]
  return WOERTER.filter(([w]) => w !== fokus.value)
    .map(([w, a, b]) => [w, Math.hypot(a - x, b - y)])
    .sort((a, b) => a[1] - b[1]).slice(0, 3).map(([w]) => w)
})
const blass = (w, g) => {
  if (modus.value === 'rechnen') return g !== 'menschen'
  if (modus.value === 'bank') return !w.startsWith('Bank')
  if (fokus.value) return w !== fokus.value && !nachbarn.value.includes(w)
  return false
}
</script>

<template>
  <div class="kgr">
    <svg viewBox="0 0 640 410" role="img" aria-label="Karte, auf der Wörter nach Bedeutung sortiert sind: Obst, Tiere, Fahrzeuge, Menschen, Geld und Sitzmöbel bilden jeweils eigene Gruppen.">
      <defs>
        <marker id="kgr-sp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e5484d" /></marker>
      </defs>
      <rect x="0" y="0" width="640" height="410" rx="14" class="kgr-flaeche" />
      <!-- Gruppenwolken -->
      <g v-if="modus === 'gruppen'">
        <ellipse cx="101" cy="75" rx="72" ry="50" class="kgr-wolke" :style="{ '--f': GRUPPEN.obst.farbe }" />
        <ellipse cx="311" cy="87" rx="60" ry="55" class="kgr-wolke" :style="{ '--f': GRUPPEN.tiere.farbe }" />
        <ellipse cx="505" cy="82" rx="68" ry="50" class="kgr-wolke" :style="{ '--f': GRUPPEN.fahrzeuge.farbe }" />
        <ellipse cx="160" cy="285" rx="88" ry="66" class="kgr-wolke" :style="{ '--f': GRUPPEN.menschen.farbe }" />
        <ellipse cx="436" cy="249" rx="68" ry="52" class="kgr-wolke" :style="{ '--f': GRUPPEN.geld.farbe }" />
        <ellipse cx="545" cy="338" rx="58" ry="50" class="kgr-wolke" :style="{ '--f': GRUPPEN.moebel.farbe }" />
      </g>
      <!-- König − Mann + Frau -->
      <g v-if="modus === 'rechnen'" class="kgr-rechnen">
        <line x1="120" y1="250" x2="194" y2="250" marker-end="url(#kgr-sp)" />
        <line x1="120" y1="320" x2="194" y2="320" marker-end="url(#kgr-sp)" />
        <text x="160" y="240" text-anchor="middle" class="kgr-vtext">− Mann + Frau</text>
        <text x="160" y="345" text-anchor="middle" class="kgr-vtext">− Mann + Frau</text>
        <text x="236" y="276" class="kgr-formel">König − Mann + Frau</text>
        <text x="236" y="298" class="kgr-formel">≈ Königin</text>
        <text x="236" y="330" class="kgr-klein t2">Der gleiche Pfeil bedeutet</text>
        <text x="236" y="346" class="kgr-klein t2">die gleiche Bedeutungsänderung.</text>
      </g>
      <g v-if="modus === 'bank'">
        <path d="M412,284 Q470,330 516,372" class="kgr-bank" />
        <text x="280" y="372" class="kgr-klein t2">„Ich hebe Geld von der Bank ab.“</text>
        <text x="400" y="400" class="kgr-klein t2">„Ich sitze auf der Bank im Park.“</text>
      </g>
      <!-- Wörter -->
      <g v-for="[w, x, y, g] in WOERTER" :key="w" :class="['kgr-wort', { blass: blass(w, g), fokus: fokus === w }]"
        tabindex="0" @mouseenter="fokus = w" @mouseleave="fokus = null" @focus="fokus = w" @blur="fokus = null">
        <circle :cx="x" :cy="y" r="6" :fill="GRUPPEN[g].farbe" />
        <text :x="x + 10" :y="y + 5" class="kgr-text">{{ w }}</text>
      </g>
    </svg>
    <div class="kg-zeile">
      <button class="kg-btn" :aria-pressed="modus === 'gruppen'" @click="modus = 'gruppen'">Bedeutungsgruppen</button>
      <button class="kg-btn" :aria-pressed="modus === 'rechnen'" @click="modus = 'rechnen'">Rechnen mit Wörtern</button>
      <button class="kg-btn" :aria-pressed="modus === 'bank'" @click="modus = 'bank'">Ein Wort, zwei Bedeutungen</button>
    </div>
    <div class="kg-erklaerung" aria-live="polite">
      <template v-if="fokus">Die nächsten Nachbarn von <b>{{ fokus }}</b>: {{ nachbarn.join(', ') }}.</template>
      <template v-else-if="modus === 'gruppen'">Jedes Wort ist ein Punkt. Das Modell hat die Positionen beim Training selbst gefunden, nur aus der Frage, <b>in welchen Sätzen</b> ein Wort vorkommt. Fahre über ein Wort.</template>
      <template v-else-if="modus === 'rechnen'">Von „Mann“ zu „Frau“ führt derselbe Pfeil wie von „König“ zu „Königin“. Mit den Positionen kann man deshalb sogar <b>rechnen</b>.</template>
      <template v-else>„Bank“ steht in ganz verschiedenen Sätzen. Moderne Sprachmodelle verschieben ein Wort deshalb <b>je nach Satz</b> an eine andere Stelle.</template>
    </div>
    <p class="kg-unter">Vereinfacht: Echte Modelle nutzen Hunderte bis Tausende Dimensionen statt zwei.</p>
  </div>
</template>

<style>
.kgr-flaeche { fill: var(--kg-flaeche); stroke: var(--kg-linie); }
.kgr-wolke { fill: color-mix(in srgb, var(--f) 12%, transparent); stroke: color-mix(in srgb, var(--f) 55%, transparent); stroke-dasharray: 5 4; }
.kgr-wort { cursor: default; transition: opacity 0.25s; outline: none; }
.kgr-wort.blass { opacity: 0.12; }
.kgr-wort.fokus circle { r: 9; }
.kgr-text { font-size: 14px; font-weight: 600; }
.kgr-rechnen line { stroke: #e5484d; stroke-width: 3; }
.kgr-vtext { font-size: 12px; font-weight: 700; fill: #e5484d !important; }
.kgr-formel { font-size: 16px; font-weight: 800; }
.kgr-klein { font-size: 13px; }
.kgr-bank { stroke: var(--vp-c-text-2); stroke-width: 2; fill: none; stroke-dasharray: 5 5; }
</style>
