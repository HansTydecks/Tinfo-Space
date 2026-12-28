<script setup>
// Grafiken und kleine Animationen für das Kapitel „Künstliche Intelligenz“.
// <KiGrafik art="pipeline | lernarten | expertensystem | entscheidungsbaum | neuron | trennlinie
//               | vq | farben | lueckentext | naechstes-wort | wortraum | trainingsphasen | rauschen" />
import { defineAsyncComponent } from 'vue'

const props = defineProps({ art: { type: String, required: true } })
const lade = (f) => defineAsyncComponent(f)
const KOMPONENTEN = {
  pipeline: lade(() => import('./Pipeline.vue')),
  lernarten: lade(() => import('./Lernarten.vue')),
  expertensystem: lade(() => import('./Expertensystem.vue')),
  entscheidungsbaum: lade(() => import('./Entscheidungsbaum.vue')),
  neuron: lade(() => import('./Neuron.vue')),
  trennlinie: lade(() => import('./Trennlinie.vue')),
  vq: lade(() => import('./Vektorquantisierung.vue')),
  farben: lade(() => import('./Farbquantisierung.vue')),
  lueckentext: lade(() => import('./Lueckentext.vue')),
  'naechstes-wort': lade(() => import('./NaechstesWort.vue')),
  wortraum: lade(() => import('./Wortraum.vue')),
  trainingsphasen: lade(() => import('./Trainingsphasen.vue')),
  rauschen: lade(() => import('./Rauschen.vue')),
  daumenkino: lade(() => import('./Daumenkino.vue')),
  'naechste-note': lade(() => import('./NaechsteNote.vue')),
}
</script>

<template>
  <figure class="kg">
    <component :is="KOMPONENTEN[props.art]" v-if="KOMPONENTEN[props.art]" />
    <p v-else>Unbekannte Grafik: {{ props.art }}</p>
  </figure>
</template>

<style>
.kg {
  --kg-blau: #2f80ed;
  --kg-gruen: #30a46c;
  --kg-orange: #f5a524;
  --kg-rot: #e5484d;
  --kg-lila: #8e4ec6;
  --kg-tuerkis: #12a594;
  --kg-flaeche: var(--vp-c-bg);
  --kg-linie: var(--vp-c-divider);
  margin: 18px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 14px;
  font-size: 15px;
  line-height: 1.45;
}
.kg * { box-sizing: border-box; }
.kg svg { display: block; width: 100%; height: auto; max-width: 100%; overflow: visible; }
.kg svg text { font-family: var(--vp-font-family-base); fill: var(--vp-c-text-1); }
.kg .t2 { fill: var(--vp-c-text-2); }
.kg .t3 { fill: var(--vp-c-text-3); }
.kg .mono { font-family: var(--vp-font-family-mono); }
.kg .karte { fill: var(--kg-flaeche); stroke: var(--kg-linie); stroke-width: 1.5; }
.kg .pfeil { stroke: var(--vp-c-text-2); stroke-width: 2; fill: none; }
.kg-titel { margin: 0 0 8px; font-size: 13px; font-weight: 700; letter-spacing: 0.02em; text-transform: uppercase; color: var(--vp-c-text-2); }
.kg-unter { margin: 10px 0 0; font-size: 13.5px; color: var(--vp-c-text-2); text-align: center; }
.kg-zeile { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin: 10px 0 0; }
.kg-label { font-size: 13px; font-weight: 600; color: var(--vp-c-text-2); }
.kg-btn {
  font: inherit; font-size: 14px; line-height: 1; padding: 8px 12px; min-height: 36px;
  border-radius: 8px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg);
  color: var(--vp-c-text-1); cursor: pointer;
}
.kg-btn:hover:not(:disabled) { border-color: var(--vp-c-brand-1); }
.kg-btn:disabled { opacity: 0.45; cursor: default; }
.kg-btn--haupt { background: var(--vp-c-brand-3); border-color: var(--vp-c-brand-3); color: #fff; font-weight: 600; }
.kg-btn--haupt:hover:not(:disabled) { background: var(--vp-c-brand-2); }
.kg-btn[aria-pressed='true'] { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.kg-btn:focus-visible, .kg input:focus-visible, .kg [tabindex]:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.kg input[type='range'] { accent-color: var(--vp-c-brand-1); flex: 1 1 140px; max-width: 220px; }
.kg-erklaerung {
  margin: 10px 0 0; padding: 10px 12px; border-left: 4px solid var(--vp-c-brand-1);
  background: var(--vp-c-bg); border-radius: 6px; min-height: 3em;
}
@media (prefers-reduced-motion: reduce) {
  .kg *, .kg *::before, .kg *::after { transition: none !important; animation: none !important; }
}
</style>
