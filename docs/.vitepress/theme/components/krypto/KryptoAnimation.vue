<script setup>
// Interaktive Mini-Animationen für das Kapitel „Verschlüsselungen“ (Klasse 8).
// <KryptoAnimation verfahren="abhoeren | caesar | vigenere | skytale" />
import Abhoeren from './Abhoeren.vue'
import Caesar from './Caesar.vue'
import Vigenere from './Vigenere.vue'
import Skytale from './Skytale.vue'

const props = defineProps({ verfahren: { type: String, required: true } })
const KOMPONENTEN = { abhoeren: Abhoeren, caesar: Caesar, vigenere: Vigenere, skytale: Skytale }
</script>

<template>
  <div class="ka">
    <component :is="KOMPONENTEN[props.verfahren]" v-if="KOMPONENTEN[props.verfahren]" />
    <p v-else>Unbekanntes Verfahren: {{ props.verfahren }}</p>
  </div>
</template>

<style>
.ka {
  --ka-klar: #2f80ed;
  --ka-geheim: #e5484d;
  --ka-key: #f5a524;
  --ka-ok: #30a46c;
  margin: 16px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 14px;
  font-size: 15px;
}
.ka * { box-sizing: border-box; }
.ka-zeile { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin: 8px 0; }
.ka-label { font-size: 13px; font-weight: 600; color: var(--vp-c-text-2); }
.ka-input {
  font: inherit;
  font-family: var(--vp-font-family-mono);
  padding: 6px 10px;
  min-height: 36px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  min-width: 0;
  flex: 1 1 160px;
  max-width: 100%;
}
.ka-input:focus-visible, .ka-btn:focus-visible, .ka input[type='range']:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.ka-btn {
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
.ka-btn:hover:not(:disabled) { border-color: var(--vp-c-brand-1); }
.ka-btn:disabled { opacity: 0.45; cursor: default; }
.ka-btn--haupt { background: var(--vp-c-brand-3); border-color: var(--vp-c-brand-3); color: #fff; font-weight: 600; }
.ka-btn--haupt:hover:not(:disabled) { background: var(--vp-c-brand-2); }
.ka input[type='range'] { accent-color: var(--vp-c-brand-1); flex: 1 1 140px; max-width: 260px; }
.ka-scroll { overflow-x: auto; padding-bottom: 4px; }
.ka-kaestchen { display: flex; gap: 3px; width: max-content; }
.ka-k {
  width: 26px;
  height: 30px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  font-family: var(--vp-font-family-mono);
  font-weight: 700;
  font-size: 15px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  transition: background-color 0.25s, color 0.25s, transform 0.25s, border-color 0.25s;
}
.ka-k--leer { border-style: dashed; background: transparent; }
.ka-k--klar { color: var(--ka-klar); }
.ka-k--geheim { color: var(--ka-geheim); }
.ka-k--key { color: #b7791f; }
.ka-k--aktiv { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); transform: translateY(-3px); }
.ka-k--blass { opacity: 0.35; }
.ka-erklaerung {
  margin-top: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border-left: 4px solid var(--vp-c-brand-1);
  font-size: 14px;
  min-height: 2.6em;
}
.ka-mono { font-family: var(--vp-font-family-mono); font-weight: 700; letter-spacing: 0.08em; word-break: break-all; }
.ka-klar { color: var(--ka-klar); }
.ka-geheim { color: var(--ka-geheim); }
.ka-key { color: #b7791f; }
.dark .ka-k--key, .dark .ka-key { color: var(--ka-key); }
.dark .ka-klar, .dark .ka-k--klar { color: #6ea8fe; }
.dark .ka-geheim, .dark .ka-k--geheim { color: #ff8589; }
@media (prefers-reduced-motion: reduce) {
  .ka *, .ka *::before, .ka *::after { transition: none !important; animation: none !important; }
}
</style>
