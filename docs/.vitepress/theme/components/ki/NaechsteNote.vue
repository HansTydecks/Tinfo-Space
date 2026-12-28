<script setup>
// Musikgenerierung, stark vereinfacht: Wie beim Text sagt das Modell Schritt für Schritt voraus,
// welche Note wahrscheinlich als Nächstes kommt, würfelt nach den Wahrscheinlichkeiten und hängt sie an.
import { ref, computed, onBeforeUnmount } from 'vue'

const NOTEN = ['C', 'D', 'E', 'F', 'G', 'A', 'H', 'C′'] // C-Dur, eine Oktave
const FREQ = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25]
const START = [0, 1, 2, 3, 4, 4] // Anfang von „Alle meine Entchen“: C D E F G G
const LAENGE = 16

const melodie = ref([...START])
const gewaehlt = ref(null)
const temperatur = ref(1)
const spielt = ref(-1)
let audio = null, timers = []

// „Gelernte“ Wahrscheinlichkeiten (hier von Hand gebaut): kleine Schritte sind häufig,
// Töne des Grundakkords (C, E, G) beliebt, am Schluss endet eine Melodie gern auf C.
function gewichte(m) {
  const letzte = m[m.length - 1], vorletzte = m[m.length - 2]
  const ABSTAND = { 0: 1.2, 1: 3, 2: 1.6, 3: 0.6, 4: 0.7, 5: 0.25, 6: 0.15, 7: 0.3 }
  return NOTEN.map((_, n) => {
    let w = ABSTAND[Math.abs(n - letzte)]
    if ([0, 2, 4, 7].includes(n)) w *= 1.4
    if (n === letzte && n === vorletzte) w *= 0.3 // nicht dreimal dieselbe Note
    if (m.length >= LAENGE - 2 && (n === 0 || n === 7)) w *= 3
    return w
  })
}
const verteilung = computed(() => {
  const w = gewichte(melodie.value).map((x) => Math.pow(x, 1 / temperatur.value))
  const summe = w.reduce((a, b) => a + b, 0)
  return w.map((x, n) => ({ n, p: (x / summe) * 100 })).sort((a, b) => b.p - a.p)
})
const fertig = computed(() => melodie.value.length >= LAENGE)
const fmt = (p) => (p < 1 ? '<1' : Math.round(p))

function ton(n, wann, dauer = 0.32) {
  if (!audio) return
  const o = audio.createOscillator(), g = audio.createGain()
  o.type = 'triangle'; o.frequency.value = FREQ[n]
  g.gain.setValueAtTime(0.0001, wann)
  g.gain.exponentialRampToValueAtTime(0.25, wann + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, wann + dauer)
  o.connect(g).connect(audio.destination)
  o.start(wann); o.stop(wann + dauer + 0.05)
}
function audioBereit() {
  if (!audio) { const A = window.AudioContext || window.webkitAudioContext; if (A) audio = new A() }
  if (audio && audio.state === 'suspended') audio.resume()
}
function waehle(wuerfeln) {
  if (fertig.value || gewaehlt.value !== null) return
  const v = verteilung.value
  let n = v[0].n
  if (wuerfeln) {
    let z = Math.random() * 100
    for (const e of v) { z -= e.p; if (z <= 0) { n = e.n; break } }
  }
  gewaehlt.value = n
  audioBereit(); if (audio) ton(n, audio.currentTime + 0.01)
  setTimeout(() => { melodie.value = [...melodie.value, n]; gewaehlt.value = null }, 650)
}
function abspielen() {
  audioBereit(); stopp()
  const t0 = audio ? audio.currentTime + 0.05 : 0
  melodie.value.forEach((n, i) => {
    ton(n, t0 + i * 0.3)
    timers.push(setTimeout(() => (spielt.value = i), i * 300 + 50))
  })
  timers.push(setTimeout(() => (spielt.value = -1), melodie.value.length * 300 + 300))
}
function stopp() { timers.forEach(clearTimeout); timers = []; spielt.value = -1 }
function neu() { stopp(); melodie.value = [...START]; gewaehlt.value = null }
onBeforeUnmount(stopp)

// Klavierrolle
const ZW = 34, ZH = 20, LINKS = 34
</script>

<template>
  <div class="kgm">
    <div class="kgm-scroll"><svg :viewBox="`0 0 ${LINKS + LAENGE * ZW + 4} ${NOTEN.length * ZH + 4}`" class="kgm-rolle" role="img"
      :aria-label="`Klavierrolle mit ${melodie.length} Noten: ${melodie.map((n) => NOTEN[n]).join(' ')}`">
      <g v-for="(name, n) in NOTEN" :key="name">
        <rect :x="LINKS" :y="(NOTEN.length - 1 - n) * ZH + 2" :width="LAENGE * ZW" :height="ZH" :class="['kgm-reihe', { gerade: n % 2 === 0 }]" />
        <text :x="LINKS - 8" :y="(NOTEN.length - 1 - n) * ZH + 2 + ZH * 0.7" text-anchor="end" class="t2 kgm-name">{{ name }}</text>
      </g>
      <line v-for="i in LAENGE + 1" :key="'l' + i" :x1="LINKS + (i - 1) * ZW" :x2="LINKS + (i - 1) * ZW" y1="2" :y2="NOTEN.length * ZH + 2"
        :class="['kgm-takt', { stark: (i - 1) % 4 === 0 }]" />
      <rect v-for="(n, i) in melodie" :key="'n' + i" :x="LINKS + i * ZW + 3" :y="(NOTEN.length - 1 - n) * ZH + 5" :width="ZW - 6" :height="ZH - 6" rx="4"
        :class="['kgm-note', { start: i < START.length, an: spielt === i }]" />
      <rect v-if="gewaehlt !== null" :x="LINKS + melodie.length * ZW + 3" :y="(NOTEN.length - 1 - gewaehlt) * ZH + 5" :width="ZW - 6" :height="ZH - 6" rx="4" class="kgm-note neu" />
    </svg></div>
    <p class="kg-unter" style="text-align: left">Grau: der Anfang, den du vorgibst (wie ein Prompt). Blau: Noten, die das Modell ergänzt.</p>

    <p class="kg-titel">{{ fertig ? 'Fertig: Die Melodie ist vollständig.' : 'Wahrscheinlichkeiten für die nächste Note' }}</p>
    <div class="kgm-balken">
      <div v-for="e in verteilung.slice(0, 5)" :key="e.n" class="kgw-zeile" :class="{ wahl: gewaehlt === e.n }">
        <span class="kgw-wort">{{ NOTEN[e.n] }}</span>
        <span class="kgw-spur"><span :style="{ width: e.p + '%' }" /></span>
        <span class="kgw-p">{{ fmt(e.p) }} %</span>
      </div>
    </div>

    <div class="kg-zeile">
      <button class="kg-btn kg-btn--haupt" :disabled="fertig || gewaehlt !== null" @click="waehle(true)">🎲 Nächste Note würfeln</button>
      <button class="kg-btn" :disabled="fertig || gewaehlt !== null" @click="waehle(false)">Wahrscheinlichste Note</button>
      <button class="kg-btn" @click="abspielen">🔊 Melodie anhören</button>
      <button class="kg-btn" @click="neu">↺ Neu</button>
    </div>
    <div class="kg-zeile">
      <label class="kg-label" for="kgm-t">Temperatur {{ temperatur.toFixed(1).replace('.', ',') }}</label>
      <input id="kgm-t" v-model.number="temperatur" type="range" min="0.2" max="2.5" step="0.1" />
    </div>
  </div>
</template>

<style>
.kgm-scroll { overflow-x: auto; }
.kgm-rolle { max-width: 640px !important; min-width: 520px; margin: 0 auto; }
.kgm-reihe { fill: var(--vp-c-bg); }
.kgm-reihe.gerade { fill: color-mix(in srgb, var(--vp-c-text-1) 5%, var(--vp-c-bg)); }
.kgm-name { font-size: 12px; font-weight: 700; }
.kgm-takt { stroke: var(--vp-c-divider); stroke-width: 1; }
.kgm-takt.stark { stroke: var(--vp-c-text-3); }
.kgm-note { fill: var(--kg-blau); transition: fill 0.15s; }
.kgm-note.start { fill: var(--vp-c-text-3); }
.kgm-note.neu { fill: var(--kg-orange); animation: kgm-plopp 0.3s ease; }
.kgm-note.an { fill: var(--kg-orange); }
@keyframes kgm-plopp { from { opacity: 0; } }
.kgm-balken { display: flex; flex-direction: column; gap: 5px; }
/* Balken-Stil wie bei „Nächstes Wort“ */
.kgm .kgw-zeile { display: grid; grid-template-columns: 4em 1fr 3.4em; gap: 8px; align-items: center; font-size: 14.5px; padding: 2px 6px; border-radius: 8px; transition: background 0.2s; }
.kgm .kgw-zeile.wahl { background: color-mix(in srgb, var(--kg-orange) 25%, transparent); }
.kgm .kgw-wort { font-weight: 700; }
.kgm .kgw-spur { height: 14px; border-radius: 7px; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); overflow: hidden; }
.kgm .kgw-spur span { display: block; height: 100%; background: var(--kg-blau); border-radius: 7px; transition: width 0.35s ease; }
.kgm .kgw-zeile.wahl .kgw-spur span { background: var(--kg-orange); }
.kgm .kgw-p { font-family: var(--vp-font-family-mono); font-size: 13px; text-align: right; }
</style>
