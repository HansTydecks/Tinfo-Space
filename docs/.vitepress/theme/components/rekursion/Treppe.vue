<script setup>
// Würfeltreppe: summe(n) = 1 + 2 + … + n. Treppe(n) = Treppe(n-1) + eine neue Reihe mit n Würfeln.
import { computed, ref, watch } from 'vue'
import { useAbspielen } from '../krypto/useAbspielen.js'

const n = ref(4)
const summe = (k) => (k * (k + 1)) / 2

// Schritte: summe(n) … summe(2) rufen auf (Abstieg), summe(1) = Basisfall, dann Reihe 2 … n anbauen (Aufstieg)
const schritte = computed(() => [
  ...Array.from({ length: n.value - 1 }, (_, i) => ({ art: 'ruf', k: n.value - i })),
  { art: 'basis', k: 1 },
  ...Array.from({ length: n.value - 1 }, (_, i) => ({ art: 'zurueck', k: i + 2 })),
])
const { index, laeuft, weiter, zurueck, abspielen, neu, alles } = useAbspielen(() => schritte.value.length, 1000)
watch(n, () => neu())

const s = computed(() => (index.value >= 0 ? schritte.value[index.value] : null))
// Wie viele Reihen stehen schon?
const reihen = computed(() => (!s.value || s.value.art === 'ruf' ? 0 : s.value.k))
const wuerfel = computed(() => summe(reihen.value))
// Reihen unterhalb des eingerahmten Teils (neue Reihe + blasse Zielreihen)
const untereReihen = computed(() => {
  const start = reihen.value >= 2 ? reihen.value : 1
  return Array.from({ length: n.value - start + 1 }, (_, i) => start + i)
})

// Aufrufstapel: unten summe(n), oben der zuletzt gerufene
const stapel = computed(() => {
  const st = s.value
  if (!st) return []
  const oben = st.k
  const eintraege = []
  for (let k = n.value; k >= oben; k--) {
    let text
    if (st.art === 'ruf') text = k === oben ? `ruft summe(${k - 1}) auf …` : `wartet auf summe(${k - 1})`
    else if (k === oben) text = st.art === 'basis' ? '= 1  (Basisfall)' : `= ${summe(k - 1)} + ${k} = ${summe(k)}`
    else text = `wartet auf summe(${k - 1})`
    eintraege.push({ k, text, aktiv: k === oben, fertig: k === oben && st.art !== 'ruf' })
  }
  return eintraege.reverse() // oberster Aufruf zuerst
})
</script>

<template>
  <div class="rt">
    <div class="ra-zeile">
      <label class="ra-label" for="rt-n">Anzahl Stufen n = <b>{{ n }}</b></label>
      <input id="rt-n" v-model.number="n" type="range" min="1" max="6" />
    </div>

    <div class="rt-bild">
      <div class="rt-treppe" role="img" :aria-label="`Treppe mit ${reihen} von ${n} Reihen, ${wuerfel} Würfel`">
        <div v-if="reihen >= 2" class="rt-alt">
          <span class="rt-rahmen-label">summe({{ reihen - 1 }}) = {{ summe(reihen - 1) }}</span>
          <div v-for="r in reihen - 1" :key="'a' + r" class="rt-reihe">
            <span v-for="w in r" :key="w" class="rt-w rt-w--da" />
          </div>
        </div>
        <div v-for="r in untereReihen" :key="'u' + r" class="rt-reihe">
          <span v-for="w in r" :key="w" class="rt-w" :class="{
            'rt-w--da': r <= reihen,
            'rt-w--neu': r === reihen && reihen >= 2,
            'rt-w--basis': r === 1 && reihen === 1,
          }" />
          <span v-if="r === reihen && reihen >= 2" class="rt-plus">+ {{ r }}</span>
        </div>
      </div>

      <div class="rt-stapel" aria-label="Aufrufstapel">
        <p class="ra-label">Aufrufstapel</p>
        <div v-if="!stapel.length" class="rt-leer">leer</div>
        <div v-for="e in stapel" :key="e.k" class="rt-eintrag" :class="{ 'rt-eintrag--aktiv': e.aktiv, 'rt-eintrag--fertig': e.fertig }">
          <span class="ra-mono">summe({{ e.k }})</span> <span class="rt-text">{{ e.text }}</span>
        </div>
        <p class="rt-zaehler">Würfel: <b>{{ wuerfel }}</b></p>
      </div>
    </div>

    <div class="ra-zeile">
      <button class="ra-btn" :disabled="index < 0" @click="zurueck">◀ Zurück</button>
      <button class="ra-btn ra-btn--haupt" @click="abspielen">{{ laeuft ? '⏸ Pause' : '▶ Abspielen' }}</button>
      <button class="ra-btn" :disabled="index >= schritte.length - 1" @click="weiter">Weiter ▶</button>
      <button class="ra-btn" @click="alles">⏭ Ganz</button>
      <button class="ra-btn" @click="neu">↺ Neu</button>
    </div>

    <div class="ra-erklaerung" aria-live="polite">
      <template v-if="!s">
        Wie viele Würfel hat eine Treppe mit {{ n }} Stufen? Die blassen Würfel zeigen das Ziel. Klicke auf „Abspielen“.
      </template>
      <template v-else-if="s.art === 'ruf'">
        <b>Abstieg:</b> Um die Treppe mit {{ s.k }} Stufen zu zählen, brauche ich erst die Treppe mit
        {{ s.k - 1 }} Stufen. <span class="ra-mono">summe({{ s.k }})</span> ruft
        <span class="ra-mono">summe({{ s.k - 1 }})</span> auf und <b>wartet</b>.
      </template>
      <template v-else-if="s.art === 'basis'">
        <b>Basisfall:</b> Eine Treppe mit 1 Stufe ist <b>ein einzelner Würfel</b>. Das weiß ich sofort:
        <span class="ra-mono">summe(1) = 1</span>. Jetzt geht es zurück nach oben.
        <template v-if="n === 1"> (Bei n = 1 sind wir damit schon fertig.)</template>
      </template>
      <template v-else>
        <b>Aufstieg:</b> <span class="ra-mono">summe({{ s.k }})</span> bekommt die fertige Treppe
        <span class="ra-mono">summe({{ s.k - 1 }}) = {{ summe(s.k - 1) }}</span> zurück und legt eine neue Reihe mit
        <b>{{ s.k }}</b> Würfeln darunter: {{ summe(s.k - 1) }} + {{ s.k }} = <b>{{ summe(s.k) }}</b>.
        <template v-if="s.k === n"> Fertig: Die Treppe mit {{ n }} Stufen hat <b>{{ summe(n) }}</b> Würfel.</template>
      </template>
    </div>
  </div>
</template>

<style>
.rt-bild { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; justify-content: space-between; margin: 8px 0; }
.rt-treppe { flex: 0 1 auto; min-width: 0; padding: 22px 4px 4px; }
.rt-alt { position: relative; border: 2px dashed var(--ra-alt); border-radius: 6px; padding: 2px 2px 0; margin: 0 -4px 2px; width: max-content; }
.rt-rahmen-label {
  position: absolute; top: -21px; left: 0; white-space: nowrap;
  font: 600 12px var(--vp-font-family-mono); color: var(--ra-alt);
}
.rt-reihe { display: flex; gap: 2px; margin-bottom: 2px; align-items: center; min-height: 26px; }
.rt-w {
  width: 26px; height: 26px; border-radius: 3px; flex: 0 0 auto;
  border: 1px dashed var(--vp-c-divider);
  background: transparent;
  transition: background 0.35s, transform 0.35s, box-shadow 0.35s;
}
.rt-w--da {
  border: 1px solid rgba(0, 0, 0, 0.25);
  background: linear-gradient(135deg, #6fa8f5, var(--ra-alt));
  box-shadow: inset -3px -3px 0 rgba(0, 0, 0, 0.18), inset 2px 2px 0 rgba(255, 255, 255, 0.35);
}
.rt-w--neu { background: linear-gradient(135deg, #ffd27a, var(--ra-neu)); animation: rt-rein 0.45s ease; }
.rt-w--basis { background: linear-gradient(135deg, #7fd8a8, var(--ra-basis)); animation: rt-rein 0.45s ease; }
@keyframes rt-rein { from { transform: translateY(-14px); opacity: 0; } to { transform: none; opacity: 1; } }
.rt-plus { margin-left: 8px; font: 700 14px var(--vp-font-family-mono); color: var(--ra-neu); white-space: nowrap; }
.rt-stapel { flex: 1 1 200px; max-width: 320px; display: flex; flex-direction: column; gap: 4px; }
.rt-stapel .ra-label { margin: 0 0 2px; }
.rt-leer { font-size: 13px; color: var(--vp-c-text-3); font-style: italic; }
.rt-eintrag {
  padding: 4px 8px; border-radius: 6px; font-size: 13px;
  border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: var(--vp-c-text-2);
}
.rt-eintrag--aktiv { border-color: var(--vp-c-brand-1); color: var(--vp-c-text-1); font-weight: 600; }
.rt-eintrag--fertig { border-color: var(--ra-basis); }
.rt-text { white-space: pre; }
.rt-zaehler { margin: 6px 0 0; font-size: 14px; }
</style>
