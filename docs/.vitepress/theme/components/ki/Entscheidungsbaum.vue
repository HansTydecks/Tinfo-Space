<script setup>
// Entscheidungsbaum „Beißt der Affe?“ – ein neuer Affe läuft den Baum von oben nach unten durch.
import { ref, computed } from 'vue'

const AFFEN = [
  { name: 'Affe A', zaehne: true, spitz: true },
  { name: 'Affe B', zaehne: true, spitz: false },
  { name: 'Affe C', zaehne: false, spitz: true },
]
const gewaehlt = ref(null)
const a = computed(() => (gewaehlt.value === null ? null : AFFEN[gewaehlt.value]))
// Pfad: welche Kanten/Knoten sind aktiv?
const aktiv = computed(() => {
  const x = a.value
  if (!x) return {}
  if (!x.zaehne) return { wurzel: true, kNein: true, blattC: true }
  if (x.spitz) return { wurzel: true, kJa: true, ohren: true, kJa2: true, blattA: true }
  return { wurzel: true, kJa: true, ohren: true, kNein2: true, blattB: true }
})
const ergebnis = computed(() => {
  const x = a.value
  if (!x) return ''
  return x.zaehne && x.spitz ? 'beißt' : 'beißt nicht'
})
</script>

<template>
  <div class="kgb">
    <svg viewBox="0 0 640 330" role="img" aria-label="Entscheidungsbaum: Zähne sichtbar? Wenn nein: beißt nicht. Wenn ja: Ohren spitz? Wenn ja: beißt, wenn nein: beißt nicht.">
      <!-- Kanten -->
      <g class="kgb-kanten">
        <path d="M265,66 L180,118" :class="{ an: aktiv.kJa }" />
        <path d="M375,66 L475,132" :class="{ an: aktiv.kNein }" />
        <path d="M130,166 L95,236" :class="{ an: aktiv.kJa2 }" />
        <path d="M230,166 L275,236" :class="{ an: aktiv.kNein2 }" />
      </g>
      <g class="kgb-kantentext">
        <text x="204" y="94">ja</text>
        <text x="436" y="92">nein</text>
        <text x="92" y="204">ja</text>
        <text x="258" y="204">nein</text>
      </g>

      <!-- Frageknoten -->
      <g :class="['kgb-frage', { an: aktiv.wurzel }]">
        <path d="M320,18 L430,50 L320,82 L210,50 z" />
        <text x="320" y="55" text-anchor="middle">Zähne sichtbar?</text>
      </g>
      <g :class="['kgb-frage', { an: aktiv.ohren }]">
        <path d="M180,118 L280,150 L180,182 L80,150 z" />
        <text x="180" y="155" text-anchor="middle">Ohren spitz?</text>
      </g>

      <!-- Blätter -->
      <g v-for="b in [
          { k: 'blattA', x: 20, y: 236, beisst: true },
          { k: 'blattB', x: 200, y: 236, beisst: false },
          { k: 'blattC', x: 400, y: 132, beisst: false },
        ]" :key="b.k" :transform="`translate(${b.x},${b.y})`"
        :class="['kgb-blatt', b.beisst ? 'rot' : 'gruen', { an: aktiv[b.k] }]">
        <rect width="150" height="70" rx="14" />
        <g transform="translate(36,35)">
          <circle cx="-17" cy="-6" r="8" class="kgb-fell" /><circle cx="17" cy="-6" r="8" class="kgb-fell" />
          <circle cx="-17" cy="-6" r="4" class="kgb-haut" /><circle cx="17" cy="-6" r="4" class="kgb-haut" />
          <circle r="18" class="kgb-fell" />
          <ellipse cy="4" rx="12" ry="10" class="kgb-haut" />
          <circle cx="-6" cy="-5" r="2.2" fill="#222" /><circle cx="6" cy="-5" r="2.2" fill="#222" />
          <template v-if="b.beisst">
            <path d="M-11,-11 L-3,-8 M11,-11 L3,-8" stroke="#222" stroke-width="2" stroke-linecap="round" />
            <rect x="-7" y="5" width="14" height="6" rx="2" fill="#fff" stroke="#222" stroke-width="1.2" />
            <path d="M-2.3,5 V11 M2.3,5 V11" stroke="#222" stroke-width="1" />
          </template>
          <path v-else d="M-6,7 Q0,12 6,7" stroke="#222" stroke-width="1.8" fill="none" stroke-linecap="round" />
        </g>
        <text x="100" y="41" text-anchor="middle" class="kgb-blatttext">{{ b.beisst ? 'beißt' : 'beißt nicht' }}</text>
      </g>
    </svg>

    <div class="kg-zeile">
      <span class="kg-label">Neuer Affe kommt in den Zoo:</span>
      <button v-for="(x, i) in AFFEN" :key="x.name" class="kg-btn" :aria-pressed="gewaehlt === i" @click="gewaehlt = gewaehlt === i ? null : i">
        {{ x.name }}
      </button>
    </div>
    <div class="kg-erklaerung" aria-live="polite">
      <template v-if="!a">Wähle einen Affen. Der Baum stellt ihm von oben nach unten Fragen, bis eine Entscheidung feststeht.</template>
      <template v-else>
        {{ a.name }}: Zähne sichtbar? <b>{{ a.zaehne ? 'ja' : 'nein' }}</b>.
        <template v-if="a.zaehne"> Ohren spitz? <b>{{ a.spitz ? 'ja' : 'nein' }}</b>.</template>
        Vorhersage: <b>{{ ergebnis }}</b>.
      </template>
    </div>
    <p class="kg-unter">Ausgedachtes Beispiel. Im Affen-Spiel sind die Merkmale andere.</p>
  </div>
</template>

<style>
.kgb-kanten path { stroke: var(--vp-c-text-3); stroke-width: 2.5; fill: none; transition: stroke 0.3s, stroke-width 0.3s; }
.kgb-kanten path.an { stroke: var(--kg-blau); stroke-width: 5; }
.kgb-kantentext text { font-size: 14px; font-weight: 700; fill: var(--vp-c-text-2); }
.kgb-frage path { fill: color-mix(in srgb, var(--kg-blau) 12%, var(--kg-flaeche)); stroke: var(--kg-blau); stroke-width: 2; transition: all 0.3s; }
.kgb-frage text { font-size: 15px; font-weight: 700; }
.kgb-frage.an path { fill: color-mix(in srgb, var(--kg-blau) 30%, var(--kg-flaeche)); stroke-width: 3.5; }
.kgb-blatt rect { stroke-width: 2; transition: all 0.3s; }
.kgb-blatt.rot rect { fill: color-mix(in srgb, var(--kg-rot) 12%, var(--kg-flaeche)); stroke: var(--kg-rot); }
.kgb-blatt.gruen rect { fill: color-mix(in srgb, var(--kg-gruen) 12%, var(--kg-flaeche)); stroke: var(--kg-gruen); }
.kgb-blatt.an rect { stroke-width: 4.5; filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.18)); }
.kgb-blatttext { font-size: 15px; font-weight: 700; }
.kgb-fell { fill: #8b5a2b; }
.kgb-haut { fill: #f1c27d; }
</style>
