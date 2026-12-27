<script setup>
// Künstliches Neuron zum Anklicken: Eingänge an/aus, gewichtete Summe, Schwellenwert, Ausgabe.
import { ref, computed } from 'vue'

const VORLAGEN = {
  AND: { w: [1, 1], s: 1.5 },
  OR: { w: [1, 1], s: 0.5 },
  'eigene Gewichte': { w: [2, -1], s: 0.5 },
}
const vorlage = ref('AND')
const e = ref([1, 0])
const w = computed(() => VORLAGEN[vorlage.value].w)
const s = computed(() => VORLAGEN[vorlage.value].s)
const summe = computed(() => w.value[0] * e.value[0] + w.value[1] * e.value[1])
const a = computed(() => (summe.value > s.value ? 1 : 0))
const fmt = (x) => String(x).replace('.', ',')
const umschalten = (i) => { e.value = e.value.map((v, j) => (j === i ? 1 - v : v)) }
const Y = [62, 172]
</script>

<template>
  <div class="kgn">
    <svg viewBox="0 0 660 240" role="img" :aria-label="`Neuron: Eingänge ${e[0]} und ${e[1]}, Summe ${fmt(summe)}, Schwellenwert ${fmt(s)}, Ausgabe ${a}`">
      <defs>
        <marker id="kgn-spitze" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" class="kgn-spitze" />
        </marker>
      </defs>

      <!-- Kanten mit Gewichten -->
      <g v-for="i in [0, 1]" :key="'k' + i">
        <line :x1="92" :y1="Y[i]" x2="262" y2="117" :class="['kgn-kante', { an: e[i] === 1, neg: w[i] < 0 }]"
          :style="{ strokeWidth: 2 + Math.abs(w[i]) * 2 }" />
        <g :transform="`translate(${172},${(Y[i] + 117) / 2 - 2})`">
          <rect x="-26" y="-14" width="52" height="24" rx="12" class="kgn-gewicht" />
          <text text-anchor="middle" y="3" class="mono kgn-wtext">w{{ i === 0 ? '₁' : '₂' }}={{ fmt(w[i]) }}</text>
        </g>
      </g>

      <!-- Eingänge -->
      <g v-for="i in [0, 1]" :key="'e' + i" class="kgn-eingang" :class="{ an: e[i] === 1 }" role="button" tabindex="0"
        :aria-label="`Eingang e${i + 1} umschalten, gerade ${e[i]}`" @click="umschalten(i)" @keydown.enter.prevent="umschalten(i)" @keydown.space.prevent="umschalten(i)">
        <circle cx="62" :cy="Y[i]" r="30" />
        <text x="62" :y="Y[i] + 7" text-anchor="middle" class="kgn-wert">{{ e[i] }}</text>
        <text x="62" :y="Y[i] - 38" text-anchor="middle" class="kgn-name t2">e{{ i === 0 ? '₁' : '₂' }}</text>
      </g>

      <!-- Summe -->
      <circle cx="300" cy="117" r="42" class="kgn-summe" />
      <text x="300" y="110" text-anchor="middle" class="kgn-sigma">Σ</text>
      <text x="300" y="134" text-anchor="middle" class="mono kgn-sw">= {{ fmt(summe) }}</text>

      <line x1="344" y1="117" x2="392" y2="117" class="pfeil" marker-end="url(#kgn-spitze)" />

      <!-- Schwelle -->
      <rect x="398" y="80" width="122" height="74" rx="12" class="kgn-schwelle" />
      <text x="459" y="110" text-anchor="middle" class="mono kgn-sw">Σ &gt; s ?</text>
      <text x="459" y="134" text-anchor="middle" class="mono kgn-klein t2">s = {{ fmt(s) }}</text>

      <line x1="522" y1="117" x2="566" y2="117" class="pfeil" marker-end="url(#kgn-spitze)" />

      <!-- Ausgabe -->
      <circle cx="605" cy="117" r="32" :class="['kgn-aus', { an: a === 1 }]" />
      <text x="605" y="125" text-anchor="middle" class="kgn-wert">{{ a }}</text>
      <text x="605" y="72" text-anchor="middle" class="kgn-name t2">Ausgabe a</text>
    </svg>

    <div class="kg-zeile">
      <span class="kg-label">Gewichte und Schwelle:</span>
      <button v-for="(_, k) in VORLAGEN" :key="k" class="kg-btn" :aria-pressed="vorlage === k" @click="vorlage = k">{{ k }}</button>
    </div>
    <div class="kg-erklaerung" aria-live="polite">
      Klicke auf die Eingänge. Σ = {{ fmt(w[0]) }}·{{ e[0] }} + {{ fmt(w[1]) }}·{{ e[1] }} = <b>{{ fmt(summe) }}</b>.
      Weil {{ fmt(summe) }} {{ a ? '>' : '≤' }} {{ fmt(s) }}, gilt a = <b>{{ a }}</b>: Das Neuron <b>{{ a ? 'feuert' : 'feuert nicht' }}</b>.
    </div>
  </div>
</template>

<style>
.kgn-spitze { fill: var(--vp-c-text-2); }
.kgn-kante { stroke: var(--vp-c-text-3); transition: stroke 0.25s; }
.kgn-kante.an { stroke: var(--kg-blau); }
.kgn-kante.an.neg { stroke: var(--kg-rot); }
.kgn-gewicht { fill: var(--kg-flaeche); stroke: var(--kg-linie); stroke-width: 1.5; }
.kgn-wtext { font-size: 12.5px; font-weight: 700; }
.kgn-eingang { cursor: pointer; }
.kgn-eingang circle { fill: var(--kg-flaeche); stroke: var(--vp-c-text-3); stroke-width: 2.5; transition: all 0.25s; }
.kgn-eingang.an circle { fill: color-mix(in srgb, var(--kg-blau) 22%, var(--kg-flaeche)); stroke: var(--kg-blau); }
.kgn-eingang:hover circle { stroke-width: 4; }
.kgn-wert { font-size: 22px; font-weight: 800; }
.kgn-name { font-size: 14px; font-weight: 700; }
.kgn-summe { fill: color-mix(in srgb, var(--kg-orange) 14%, var(--kg-flaeche)); stroke: var(--kg-orange); stroke-width: 2.5; }
.kgn-sigma { font-size: 24px; font-weight: 800; }
.kgn-sw { font-size: 15px; font-weight: 700; }
.kgn-klein { font-size: 13px; }
.kgn-schwelle { fill: var(--kg-flaeche); stroke: var(--kg-lila); stroke-width: 2.5; }
.kgn-aus { fill: var(--kg-flaeche); stroke: var(--vp-c-text-3); stroke-width: 2.5; transition: all 0.25s; }
.kgn-aus.an { fill: #ffd84d; stroke: var(--kg-orange); filter: drop-shadow(0 0 10px rgba(245, 165, 36, 0.8)); }
</style>
