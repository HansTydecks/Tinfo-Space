<script setup>
// Bilder zur Rekursion im Python-Kurs (Kapitel „Iteration & Rekursion“).
// <RekursionAnimation bild="matrjoschka | treppe" />
import Matrjoschka from './Matrjoschka.vue'
import Treppe from './Treppe.vue'

const props = defineProps({ bild: { type: String, required: true } })
const KOMPONENTEN = { matrjoschka: Matrjoschka, treppe: Treppe }
</script>

<template>
  <div class="ra">
    <component :is="KOMPONENTEN[props.bild]" v-if="KOMPONENTEN[props.bild]" />
    <p v-else>Unbekanntes Bild: {{ props.bild }}</p>
  </div>
</template>

<style>
.ra {
  --ra-neu: #f5a524;
  --ra-alt: #2f80ed;
  --ra-basis: #30a46c;
  margin: 16px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 14px;
  font-size: 15px;
}
.ra * { box-sizing: border-box; }
.ra-zeile { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin: 8px 0; }
.ra-label { font-size: 13px; font-weight: 600; color: var(--vp-c-text-2); }
.ra-btn {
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
.ra-btn:hover:not(:disabled) { border-color: var(--vp-c-brand-1); }
.ra-btn:disabled { opacity: 0.45; cursor: default; }
.ra-btn--haupt { background: var(--vp-c-brand-3); border-color: var(--vp-c-brand-3); color: #fff; font-weight: 600; }
.ra-btn--haupt:hover:not(:disabled) { background: var(--vp-c-brand-2); }
.ra-btn:focus-visible, .ra input[type='range']:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.ra input[type='range'] { accent-color: var(--vp-c-brand-1); flex: 1 1 140px; max-width: 220px; }
.ra-mono { font-family: var(--vp-font-family-mono); }
.ra-erklaerung {
  margin: 10px 0 0;
  padding: 10px 12px;
  border-left: 4px solid var(--vp-c-brand-1);
  background: var(--vp-c-bg);
  border-radius: 6px;
  line-height: 1.5;
  min-height: 3em;
}
@media (prefers-reduced-motion: reduce) {
  .ra *, .ra *::before, .ra *::after { transition: none !important; animation: none !important; }
}
</style>
