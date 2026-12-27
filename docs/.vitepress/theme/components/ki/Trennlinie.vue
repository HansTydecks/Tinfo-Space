<script setup>
// Trennlinie eines Neurons: 2·x₁ + x₂ > 1,5 teilt die Ebene in „feuert“ und „feuert nicht“.
const X = [-0.25, 1.5], Y = [-0.25, 1.8]
const L = 56, R = 400, O = 18, U = 268
const px = (x) => L + ((x - X[0]) / (X[1] - X[0])) * (R - L)
const py = (y) => U - ((y - Y[0]) / (Y[1] - Y[0])) * (U - O)
// Gerade x₂ = −2·x₁ + 1,5 im sichtbaren Bereich
const g = (x) => -2 * x + 1.5
const x0 = (1.5 - Y[1]) / 2, x1 = (1.5 - Y[0]) / 2
const feuertFlaeche = `M${px(x0)},${py(Y[1])} L${px(X[1])},${py(Y[1])} L${px(X[1])},${py(Y[0])} L${px(x1)},${py(Y[0])} Z`
const PUNKTE = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => ({ a, b, an: 2 * a + b > 1.5 }))
const ticks = [0, 0.5, 1, 1.5]
</script>

<template>
  <svg viewBox="0 0 430 300" class="kgt" role="img" aria-label="Koordinatensystem mit der Geraden x2 = -2 x1 + 1,5. Rechts oben feuert das Neuron, links unten nicht.">
    <path :d="feuertFlaeche" class="kgt-feuert" />
    <!-- Gitter -->
    <g class="kgt-gitter">
      <line v-for="t in ticks" :key="'v' + t" :x1="px(t)" :x2="px(t)" :y1="O" :y2="U" />
      <line v-for="t in ticks" :key="'h' + t" :x1="L" :x2="R" :y1="py(t)" :y2="py(t)" />
    </g>
    <!-- Achsen -->
    <line :x1="L" :x2="R" :y1="py(0)" :y2="py(0)" class="kgt-achse" />
    <line :x1="px(0)" :x2="px(0)" :y1="O" :y2="U" class="kgt-achse" />
    <text v-for="t in ticks" :key="'tx' + t" :x="px(t)" :y="U + 16" text-anchor="middle" class="kgt-tick t2">{{ String(t).replace('.', ',') }}</text>
    <text v-for="t in ticks" :key="'ty' + t" :x="L - 6" :y="py(t) + 4" text-anchor="end" class="kgt-tick t2">{{ String(t).replace('.', ',') }}</text>
    <text :x="R + 8" :y="py(0) + 5" class="kgt-achsname">x₁</text>
    <text :x="px(0) + 8" :y="O + 4" class="kgt-achsname">x₂</text>
    <!-- Gerade -->
    <line :x1="px(x0)" :y1="py(Y[1])" :x2="px(x1)" :y2="py(Y[0])" class="kgt-gerade" />
    <text :x="px(0.62)" :y="py(0.52)" class="kgt-formel mono">x₂ = −2·x₁ + 1,5</text>
    <!-- Punkte -->
    <g v-for="p in PUNKTE" :key="p.a + '-' + p.b">
      <circle :cx="px(p.a)" :cy="py(p.b)" r="9" :class="p.an ? 'kgt-p an' : 'kgt-p'" />
      <text :x="px(p.a) + 13" :y="py(p.b) - 9" class="kgt-tick mono kgt-ptext">({{ p.a }}|{{ p.b }})</text>
    </g>
  </svg>
  <div class="kgt-legende">
    <span><i class="kgt-sw an" /> feuert (a = 1)</span>
    <span><i class="kgt-sw" /> feuert nicht (a = 0)</span>
    <span><i class="kgt-sw linie" /> Trennlinie</span>
  </div>
</template>

<style>
.kgt { max-width: 520px !important; margin: 0 auto; }
.kgt-feuert { fill: color-mix(in srgb, var(--kg-orange) 16%, transparent); }
.kgt-gitter line { stroke: var(--vp-c-divider); stroke-width: 1; }
.kgt-achse { stroke: var(--vp-c-text-2); stroke-width: 1.6; }
.kgt-tick { font-size: 12px; }
.kgt-achsname { font-size: 15px; font-weight: 700; font-style: italic; }
.kgt-gerade { stroke: var(--kg-lila); stroke-width: 3; }
.kgt-formel { font-size: 13.5px; font-weight: 700; fill: var(--kg-lila) !important; }
.kgt-bereich { font-size: 13px; font-weight: 700; }
.kgt-legende { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 18px; margin-top: 8px; font-size: 13.5px; }
.kgt-legende span { display: inline-flex; align-items: center; gap: 6px; }
.kgt-sw { width: 16px; height: 16px; border-radius: 4px; display: inline-block; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); }
.kgt-sw.an { background: color-mix(in srgb, var(--kg-orange) 30%, transparent); }
.kgt-sw.linie { height: 4px; border: none; background: var(--kg-lila); }
.kgt-ptext { font-weight: 700; }
.kgt-p { fill: var(--kg-flaeche); stroke: var(--vp-c-text-2); stroke-width: 2.5; }
.kgt-p.an { fill: var(--kg-orange); stroke: #b86e00; }
</style>
