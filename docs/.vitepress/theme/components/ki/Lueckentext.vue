<script setup>
// Selbstüberwachtes Lernen: Der Computer versteckt selbst ein Wort, rät es und vergleicht mit dem Original.
// Die „richtige Antwort“ steckt schon im Text, niemand muss etwas beschriften.
import { ref, computed } from 'vue'
import { useAbspielen } from '../krypto/useAbspielen.js'

const SAETZE = [
  { vor: 'Sein oder Nichtsein, das ist hier die', wort: 'Frage', nach: '.', tipps: [['Frage', 84], ['Antwort', 6], ['Lösung', 3]] },
  { vor: 'Morgens trinke ich gern eine Tasse', wort: 'Kaffee', nach: '.', tipps: [['Tee', 41], ['Kaffee', 38], ['Kakao', 9]] },
  { vor: 'Schöne Worte sind', wort: 'nicht', nach: ' immer wahr.', tipps: [['nicht', 62], ['fast', 14], ['leider', 8]] },
  { vor: 'Der Ball ist', wort: 'rund', nach: '.', tipps: [['rund', 71], ['weg', 9], ['flach', 4]] },
]
const nr = ref(0)
const satz = computed(() => SAETZE[nr.value])
const { index, laeuft, weiter, zurueck, abspielen, neu } = useAbspielen(() => 4, 1400)
const naechsterSatz = () => { neu(); nr.value = (nr.value + 1) % SAETZE.length }
const richtig = computed(() => satz.value.tipps[0][0] === satz.value.wort)
const SCHRITTE = ['Text aus dem Internet', 'Wort verstecken', 'Modell rät', 'Mit Original vergleichen']
</script>

<template>
  <div class="kgz">
    <ol class="kgz-schritte">
      <li v-for="(t, i) in SCHRITTE" :key="t" :class="{ an: index >= i, jetzt: index === i }"><span>{{ i + 1 }}</span>{{ t }}</li>
    </ol>

    <div class="kgz-satz" aria-live="polite">
      {{ satz.vor }}&nbsp;<span class="kgz-luecke" :class="{ versteckt: index >= 1 && index < 3, offen: index >= 3 }">{{ index >= 1 && index < 3 ? '???' : satz.wort }}</span>{{ satz.nach }}
    </div>

    <Transition name="kgz-ein">
      <div v-if="index >= 2" class="kgz-tipps">
        <div v-for="([w, p], i) in satz.tipps" :key="w" class="kgz-tipp"
          :class="{ treffer: index >= 3 && w === satz.wort }">
          <span class="kgz-wort">{{ w }}</span>
          <span class="kgz-balken"><span :style="{ width: p + '%', transitionDelay: i * 120 + 'ms' }" /></span>
          <span class="kgz-proz">{{ p }} %</span>
          <span v-if="index >= 3" class="kgz-check">{{ w === satz.wort ? '✓ steht im Original' : '' }}</span>
        </div>
      </div>
    </Transition>

    <div class="kg-zeile">
      <button class="kg-btn" :disabled="index < 0" @click="zurueck">◀ Zurück</button>
      <button class="kg-btn kg-btn--haupt" @click="abspielen">{{ laeuft ? '⏸ Pause' : '▶ Abspielen' }}</button>
      <button class="kg-btn" :disabled="index >= 3" @click="weiter">Weiter ▶</button>
      <button class="kg-btn" @click="naechsterSatz">Anderer Satz</button>
    </div>
    <div class="kg-erklaerung">
      <template v-if="index <= 0">Ein ganz normaler Satz aus dem Internet. Niemand hat ihn für die KI beschriftet.</template>
      <template v-else-if="index === 1">Der Computer <b>versteckt selbst</b> ein Wort. Die richtige Antwort kennt er, sie steht ja im Original.</template>
      <template v-else-if="index === 2">Das Modell schätzt für jedes mögliche Wort eine <b>Wahrscheinlichkeit</b>.</template>
      <template v-else>
        Vergleich mit dem Original: <b>{{ richtig ? 'Treffer!' : 'Daneben.' }}</b>
        Beim Training werden die Gewichte so verändert, dass „{{ satz.wort }}“ hier künftig noch etwas wahrscheinlicher wird.
        Das passiert mit <b>Milliarden</b> Sätzen.
      </template>
    </div>
  </div>
</template>

<style>
.kgz-schritte { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; margin: 0 0 12px !important; padding: 0 !important; }
.kgz-schritte li {
  margin: 0 !important; display: flex; align-items: center; gap: 6px; padding: 5px 10px 5px 5px; border-radius: 999px;
  border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); font-size: 13px; color: var(--vp-c-text-2); transition: all 0.3s;
}
.kgz-schritte li span { width: 22px; height: 22px; border-radius: 50%; display: inline-grid; place-items: center; font-weight: 700; font-size: 12px; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); }
.kgz-schritte li.an { color: var(--vp-c-text-1); border-color: var(--kg-blau); }
.kgz-schritte li.an span { background: var(--kg-blau); color: #fff; border-color: var(--kg-blau); }
.kgz-schritte li.jetzt { box-shadow: 0 0 0 3px color-mix(in srgb, var(--kg-blau) 25%, transparent); }
.kgz-satz { font-size: clamp(17px, 3.2vw, 22px); line-height: 1.6; padding: 14px 16px; background: var(--vp-c-bg); border-radius: 10px; border: 1px solid var(--vp-c-divider); }
.kgz-luecke { display: inline-block; text-align: center; padding: 0 3px; border-radius: 6px; font-weight: 700; transition: all 0.3s; }
.kgz-luecke.versteckt { min-width: 3.5em; background: var(--kg-orange); color: #fff; letter-spacing: 0.1em; }
.kgz-luecke.offen { background: color-mix(in srgb, var(--kg-gruen) 20%, transparent); color: var(--kg-gruen); }
.kgz-tipps { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
.kgz-tipp { display: grid; grid-template-columns: 6.5em 1fr 3.4em minmax(0, 9.5em); align-items: center; gap: 8px; font-size: 14.5px; padding: 3px 6px; border-radius: 8px; }
.kgz-tipp.treffer { background: color-mix(in srgb, var(--kg-gruen) 14%, transparent); }
.kgz-wort { font-weight: 700; }
.kgz-balken { height: 14px; background: var(--vp-c-bg); border-radius: 7px; overflow: hidden; border: 1px solid var(--vp-c-divider); }
.kgz-balken span { display: block; height: 100%; background: var(--kg-blau); border-radius: 7px; animation: kgz-wachsen 0.6s ease both; }
.kgz-tipp.treffer .kgz-balken span { background: var(--kg-gruen); }
@keyframes kgz-wachsen { from { width: 0 !important; } }
.kgz-proz { font-family: var(--vp-font-family-mono); font-size: 13px; text-align: right; }
.kgz-check { font-size: 12.5px; color: var(--kg-gruen); font-weight: 700; white-space: nowrap; }
.kgz-ein-enter-active { transition: opacity 0.4s; }
.kgz-ein-enter-from { opacity: 0; }
@media (max-width: 520px) { .kgz-tipp { grid-template-columns: 5.5em 1fr 3.2em; } .kgz-check { display: none; } }
</style>
