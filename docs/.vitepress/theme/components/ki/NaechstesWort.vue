<script setup>
// Ein Sprachmodell schreibt Wort für Wort: Es berechnet Wahrscheinlichkeiten für das nächste Wort,
// wählt eins (mit etwas Zufall, gesteuert über die „Temperatur“) und hängt es an.
import { ref, computed } from 'vue'

const PROMPT = 'Ich war noch nie in'
// Ausgedachte, aber plausible Wahrscheinlichkeiten. Schlüssel: letztes Wort
const TABELLE = {
  [PROMPT]: [['New', 30], ['Paris', 22], ['Italien', 16], ['einem', 12], ['Berlin', 10], ['der', 10]],
  New: [['York', 93], ['Mexico', 4], ['Delhi', 3]],
  einem: [['Flugzeug', 45], ['Zoo', 20], ['Stadion', 20], ['Museum', 15]],
  der: [['Schweiz', 40], ['Türkei', 30], ['Oper', 30]],
  ORT: [['.', 45], [',', 25], ['und', 30]],
  ',': [['aber', 70], ['obwohl', 30]],
  aber: [['ich', 100]], obwohl: [['ich', 100]], und: [['ich', 100]],
  ich: [['will', 50], ['möchte', 35], ['muss', 15]],
  will: [['unbedingt', 55], ['mal', 45]], möchte: [['unbedingt', 55], ['mal', 45]], muss: [['unbedingt', 55], ['mal', 45]],
  unbedingt: [['hin', 60], ['dorthin', 40]], mal: [['hin', 70], ['dorthin', 30]],
  hin: [['.', 100]], dorthin: [['.', 100]],
}
const ORTE = ['York', 'Mexico', 'Delhi', 'Paris', 'Italien', 'Berlin', 'Flugzeug', 'Zoo', 'Stadion', 'Museum', 'Schweiz', 'Türkei', 'Oper']

const woerter = ref([])
const temperatur = ref(1)
const gewaehlt = ref(null)
const fertig = computed(() => woerter.value.at(-1) === '.')
const schluessel = computed(() => {
  const letztes = woerter.value.at(-1)
  if (!letztes) return PROMPT
  return ORTE.includes(letztes) ? 'ORT' : letztes
})
const roh = computed(() => (fertig.value ? [] : TABELLE[schluessel.value] || [['.', 100]]))
// Temperatur: p^(1/T), danach normieren
const verteilung = computed(() => {
  const g = roh.value.map(([w, p]) => [w, Math.pow(p, 1 / temperatur.value)])
  const summe = g.reduce((a, [, p]) => a + p, 0)
  return g.map(([w, p]) => ({ w, p: (p / summe) * 100 }))
})
function waehle(zufaellig) {
  if (fertig.value) return
  const v = verteilung.value
  let wahl = v[0]
  if (zufaellig) {
    let x = Math.random() * 100
    for (const e of v) { x -= e.p; if (x <= 0) { wahl = e; break } }
  } else {
    wahl = v.reduce((a, b) => (b.p > a.p ? b : a))
  }
  gewaehlt.value = wahl.w
  setTimeout(() => { woerter.value = [...woerter.value, wahl.w]; gewaehlt.value = null }, 450)
}
const text = computed(() => woerter.value.reduce((t, w) => (w === '.' || w === ',' ? t + w : t + ' ' + w), ''))
const neu = () => { woerter.value = []; gewaehlt.value = null }
const fmt = (p) => p.toFixed(0)
</script>

<template>
  <div class="kgw">
    <div class="kgw-chat" aria-live="polite">
      <span class="kgw-prompt">{{ PROMPT }}</span><span class="kgw-neu">{{ text }}</span><span v-if="!fertig" class="kgw-cursor">▍</span>
    </div>

    <p class="kg-titel" style="margin-top: 12px">{{ fertig ? 'Fertig: Das Modell hat einen Punkt gesetzt.' : 'Wahrscheinlichkeiten für das nächste Wort' }}</p>
    <div class="kgw-balken">
      <div v-for="e in verteilung" :key="schluessel + e.w" class="kgw-zeile" :class="{ wahl: gewaehlt === e.w }">
        <span class="kgw-wort">{{ e.w }}</span>
        <span class="kgw-spur"><span :style="{ width: e.p + '%' }" /></span>
        <span class="kgw-p">{{ fmt(e.p) }} %</span>
      </div>
    </div>

    <div class="kg-zeile">
      <button class="kg-btn kg-btn--haupt" :disabled="fertig || gewaehlt" @click="waehle(true)">🎲 Nächstes Wort würfeln</button>
      <button class="kg-btn" :disabled="fertig || gewaehlt" @click="waehle(false)">Wahrscheinlichstes Wort</button>
      <button class="kg-btn" @click="neu">↺ Neu</button>
    </div>
    <div class="kg-zeile">
      <label class="kg-label" for="kgw-t">Temperatur {{ temperatur.toFixed(1).replace('.', ',') }}</label>
      <input id="kgw-t" v-model.number="temperatur" type="range" min="0.2" max="2" step="0.1" />
      <span class="kgw-hinweis">{{ temperatur < 0.7 ? 'vorsichtig: fast immer das wahrscheinlichste Wort' : temperatur > 1.4 ? 'kreativ: auch unwahrscheinliche Wörter' : 'ausgewogen' }}</span>
    </div>
  </div>
</template>

<style>
.kgw-chat { font-size: clamp(17px, 3vw, 21px); line-height: 1.6; padding: 14px 16px; border-radius: 14px 14px 14px 4px; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); min-height: 3.3em; }
.kgw-prompt { font-weight: 700; }
.kgw-neu { color: var(--kg-blau); font-weight: 600; }
.kgw-cursor { color: var(--kg-blau); animation: kgw-blink 1s steps(2) infinite; margin-left: 2px; }
@keyframes kgw-blink { 50% { opacity: 0; } }
.kgw-balken { display: flex; flex-direction: column; gap: 5px; min-height: 40px; }
.kgw-zeile { display: grid; grid-template-columns: 6.5em 1fr 3.4em; gap: 8px; align-items: center; font-size: 14.5px; padding: 2px 6px; border-radius: 8px; transition: background 0.2s; }
.kgw-zeile.wahl { background: color-mix(in srgb, var(--kg-orange) 25%, transparent); }
.kgw-wort { font-weight: 700; }
.kgw-spur { height: 14px; border-radius: 7px; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); overflow: hidden; }
.kgw-spur span { display: block; height: 100%; background: var(--kg-blau); border-radius: 7px; transition: width 0.35s ease; }
.kgw-zeile.wahl .kgw-spur span { background: var(--kg-orange); }
.kgw-p { font-family: var(--vp-font-family-mono); font-size: 13px; text-align: right; }
.kgw-hinweis { font-size: 13px; color: var(--vp-c-text-2); }
</style>
