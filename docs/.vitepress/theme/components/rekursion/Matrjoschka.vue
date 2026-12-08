<script setup>
// Merkbild: In jeder Puppe steckt dieselbe Puppe – nur kleiner. Die kleinste lässt sich nicht öffnen (Basisfall).
import { computed } from 'vue'
import { useAbspielen } from '../krypto/useAbspielen.js'

const N = 5
const FARBEN = ['#e5484d', '#f5a524', '#30a46c', '#2f80ed', '#8e4ec6']
// Schritte: Puppe N … 2 öffnen, Basisfall, Puppe 2 … N wieder schließen
const schritte = [
  ...Array.from({ length: N - 1 }, (_, i) => ({ art: 'auf', k: N - i })),
  { art: 'basis', k: 1 },
  ...Array.from({ length: N - 1 }, (_, i) => ({ art: 'zu', k: i + 2 })),
]
const { index, laeuft, weiter, zurueck, abspielen, neu } = useAbspielen(() => schritte.length, 1100)
const s = computed(() => (index.value >= 0 ? schritte[index.value] : null))

// Welche Puppen sind sichtbar, welche geöffnet?
const zustand = computed(() => {
  const st = s.value
  if (!st) return { sichtbar: N, offen: N + 1 } // nur die größte, geschlossen
  if (st.art === 'auf') return { sichtbar: st.k - 1, offen: st.k }
  if (st.art === 'basis') return { sichtbar: 1, offen: 2 }
  return { sichtbar: st.k, offen: st.k + 1 } // Puppe k ist wieder zu
})
const puppen = computed(() =>
  Array.from({ length: N }, (_, i) => N - i).map((k) => ({
    k,
    da: k >= zustand.value.sichtbar,
    offen: k >= zustand.value.offen,
    basis: k === 1 && s.value && s.value.art === 'basis',
    groesse: 0.5 + 0.125 * k,
    farbe: FARBEN[(k - 1) % FARBEN.length],
  })),
)
</script>

<template>
  <div class="rm">
    <div class="rm-buehne" role="img" :aria-label="`Matrjoschka-Puppen, ${N - zustand.sichtbar + 1} sichtbar`">
      <div v-for="p in puppen" :key="p.k" class="rm-puppe" :class="{ 'rm-weg': !p.da, 'rm-offen': p.offen, 'rm-basis': p.basis }"
        :style="{ '--g': p.groesse }">
        <svg viewBox="0 0 60 104" aria-hidden="true">
          <g class="rm-unten">
            <path d="M9,58 C6,80 14,100 30,100 C46,100 54,80 51,58 Z" :fill="p.farbe" />
            <path d="M14,64 C14,80 20,92 30,92 C40,92 46,80 46,64 Z" fill="#fff" opacity="0.85" />
            <text x="30" y="84" text-anchor="middle" class="rm-zahl">{{ p.k }}</text>
          </g>
          <g class="rm-oben">
            <path d="M9,58 C9,42 14,36 30,36 C46,36 51,42 51,58 Z" :fill="p.farbe" />
            <circle cx="30" cy="24" r="19" :fill="p.farbe" />
            <circle cx="30" cy="26" r="12" fill="#fde2c8" />
            <circle cx="26" cy="25" r="1.6" fill="#333" />
            <circle cx="34" cy="25" r="1.6" fill="#333" />
            <circle cx="24" cy="30" r="2.2" fill="#f4a3a8" />
            <circle cx="36" cy="30" r="2.2" fill="#f4a3a8" />
            <path d="M27,31 Q30,33.5 33,31" stroke="#c0392b" stroke-width="1.2" fill="none" />
          </g>
        </svg>
      </div>
    </div>

    <div class="ra-zeile">
      <button class="ra-btn" :disabled="index < 0" @click="zurueck">◀ Zurück</button>
      <button class="ra-btn ra-btn--haupt" @click="abspielen">{{ laeuft ? '⏸ Pause' : '▶ Abspielen' }}</button>
      <button class="ra-btn" :disabled="index >= schritte.length - 1" @click="weiter">Weiter ▶</button>
      <button class="ra-btn" @click="neu">↺ Neu</button>
    </div>

    <div class="ra-erklaerung" aria-live="polite">
      <template v-if="!s">Eine große Puppe. Was steckt drin? Klicke auf „Abspielen“.</template>
      <template v-else-if="s.art === 'auf'">
        Puppe {{ s.k }} öffnen: Darin steckt <b>dieselbe Puppe, nur kleiner</b> (Puppe {{ s.k - 1 }}).
        Also machen wir mit ihr genau das Gleiche. <i>(Abstieg)</i>
      </template>
      <template v-else-if="s.art === 'basis'">
        Puppe 1 ist massiv und lässt sich <b>nicht mehr öffnen</b>. Hier hört es auf: das ist der <b>Basisfall</b>.
      </template>
      <template v-else>
        Puppe {{ s.k - 1 }} kommt zurück in Puppe {{ s.k }}, die sich schließt. <i>(Aufstieg: die Aufrufe lösen sich rückwärts auf)</i>
        <template v-if="s.k === N"> Fertig – alles ist wieder in der großen Puppe.</template>
      </template>
    </div>
  </div>
</template>

<style>
.rm-buehne {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 6px;
  min-height: 150px;
  padding: 8px 0;
  overflow: hidden;
}
.rm-puppe {
  width: calc(60px * var(--g));
  transition: width 0.5s ease, opacity 0.5s ease, transform 0.5s ease;
  flex: 0 0 auto;
}
.rm-puppe svg { display: block; width: 100%; height: auto; overflow: visible; }
.rm-oben { transition: transform 0.5s ease; }
.rm-offen .rm-oben { transform: translateY(-14px) rotate(-8deg); transform-origin: 30px 58px; }
.rm-weg { width: 0; opacity: 0; transform: scale(0.3); }
.rm-basis svg { filter: drop-shadow(0 0 6px var(--ra-basis)); }
.rm-zahl { font: 700 15px var(--vp-font-family-mono); fill: #222; }
</style>
