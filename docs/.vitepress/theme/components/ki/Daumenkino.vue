<script setup>
// Videogenerierung, stark vereinfacht: Ein Video ist eine Folge von Einzelbildern.
// Entrauscht man jedes Bild für sich, „findet“ das Modell in jedem Bild etwas anderes → das Video flackert.
// Entrauscht man alle Bilder gemeinsam, bleibt die Szene von Bild zu Bild stimmig.
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { zufall } from './zufall.js'

const N = 72
const BILDER = 6
const SCHRITTE = 20
const modus = ref('gemeinsam') // 'gemeinsam' | 'einzeln'
const schritt = ref(SCHRITTE)
const laeuft = ref(false)
const spielt = ref(false)
const vorschauBild = ref(0)
const kleine = ref([])
const gross = ref(null)
let saubere = { gemeinsam: [], einzeln: [] }, rauschen = [], timer = null, filmTimer = null

const BALLFARBEN = ['#e5484d', '#2f80ed', '#f5a524', '#8e4ec6', '#30a46c', '#12a594']

function maleSzene(t, v) {
  // t: Bildnummer 0..5 · v: Variante (gemeinsam: immer gleich; einzeln: pro Bild zufällig anders)
  const c = document.createElement('canvas'); c.width = c.height = N
  const g = c.getContext('2d')
  const himmel = g.createLinearGradient(0, 0, 0, N)
  himmel.addColorStop(0, v.himmel); himmel.addColorStop(0.7, '#d7f0fb'); himmel.addColorStop(0.71, v.wiese); himmel.addColorStop(1, '#3f8f3a')
  g.fillStyle = himmel; g.fillRect(0, 0, N, N)
  g.fillStyle = '#ffd84d'; g.beginPath(); g.arc(v.sonneX, 12, 6, 0, 7); g.fill()
  if (v.baum) {
    g.fillStyle = '#7a4b20'; g.fillRect(v.baumX - 2, 36, 4, 16)
    g.fillStyle = '#2e8b3e'; g.beginPath(); g.arc(v.baumX, 33, 9, 0, 7); g.fill()
  }
  // Ball springt von links nach rechts
  const x = 10 + t * 10.4 + v.dx
  const y = 50 - Math.abs(Math.sin((t / (BILDER - 1)) * Math.PI * 2)) * 30 + v.dy
  g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.ellipse(x, 58, 6, 2, 0, 0, 7); g.fill()
  g.fillStyle = v.ball; g.beginPath(); g.arc(x, y, v.r, 0, 7); g.fill()
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(x - v.r * 0.35, y - v.r * 0.35, v.r * 0.28, 0, 7); g.fill()
  return g.getImageData(0, 0, N, N).data
}
function erzeuge() {
  const fest = { himmel: '#7cc7f2', wiese: '#6cc04a', sonneX: 60, baum: true, baumX: 16, ball: '#e5484d', r: 6, dx: 0, dy: 0 }
  saubere.gemeinsam = Array.from({ length: BILDER }, (_, t) => maleSzene(t, fest))
  const r = zufall(11)
  saubere.einzeln = Array.from({ length: BILDER }, (_, t) => maleSzene(t, {
    himmel: ['#7cc7f2', '#f2a65a', '#9a8cf2', '#5fb0e8'][Math.floor(r() * 4)],
    wiese: ['#6cc04a', '#a8c94a', '#4aa86c'][Math.floor(r() * 3)],
    sonneX: 10 + r() * 52, baum: r() < 0.5, baumX: 12 + r() * 48,
    ball: BALLFARBEN[Math.floor(r() * BALLFARBEN.length)], r: 4 + r() * 5,
    dx: (r() - 0.5) * 22, dy: (r() - 0.5) * 14,
  }))
  rauschen = Array.from({ length: BILDER }, (_, t) => {
    const z = zufall(100 + t), d = new Uint8ClampedArray(N * N * 4)
    for (let i = 0; i < d.length; i += 4) { d[i] = z() * 255; d[i + 1] = z() * 255; d[i + 2] = z() * 255; d[i + 3] = 255 }
    return d
  })
}
function zeichne(canvas, t) {
  if (!canvas || !rauschen.length) return
  const a = 1 - schritt.value / SCHRITTE
  const bild = saubere[modus.value][t], rs = rauschen[t]
  const ctx = canvas.getContext('2d'), out = ctx.createImageData(N, N)
  for (let i = 0; i < out.data.length; i += 4) {
    for (let c = 0; c < 3; c++) out.data[i + c] = (1 - a) * bild[i + c] + a * rs[i + c]
    out.data[i + 3] = 255
  }
  ctx.putImageData(out, 0, 0)
}
function alleZeichnen() {
  kleine.value.forEach((c, t) => zeichne(c, t))
  zeichne(gross.value, vorschauBild.value)
}
function generieren() {
  if (laeuft.value) { laeuft.value = false; clearTimeout(timer); return }
  laeuft.value = true; schritt.value = 0; alleZeichnen()
  const tick = () => {
    if (!laeuft.value) return
    schritt.value++; alleZeichnen()
    if (schritt.value < SCHRITTE) timer = setTimeout(tick, 140)
    else { laeuft.value = false; if (!spielt.value) film() }
  }
  timer = setTimeout(tick, 250)
}
function film() {
  if (spielt.value) { spielt.value = false; clearInterval(filmTimer); return }
  spielt.value = true
  filmTimer = setInterval(() => { vorschauBild.value = (vorschauBild.value + 1) % BILDER; zeichne(gross.value, vorschauBild.value) }, 220)
}
const setzeModus = (m) => { modus.value = m; alleZeichnen() }
watch(schritt, alleZeichnen)
onMounted(() => { erzeuge(); alleZeichnen() })
onBeforeUnmount(() => { clearTimeout(timer); clearInterval(filmTimer) })

const erklaerung = computed(() => modus.value === 'gemeinsam'
  ? 'Alle sechs Bilder werden gemeinsam entrauscht. Das Modell achtet darauf, dass benachbarte Bilder zusammenpassen: Derselbe rote Ball springt über dieselbe Wiese.'
  : 'Jedes Bild wird für sich entrauscht. Jedes einzelne Bild sieht gut aus, aber das Modell „findet“ in jedem Rauschen etwas anderes: Ball, Himmel und Baum springen hin und her. Das Video flackert.')
</script>

<template>
  <div class="kgd">
    <div class="kgd-streifen">
      <figure v-for="t in BILDER" :key="t" :class="{ aktiv: spielt && vorschauBild === t - 1 }">
        <canvas :ref="(el) => (kleine[t - 1] = el)" :width="N" :height="N" :aria-label="`Einzelbild ${t}`" />
        <figcaption>Bild {{ t }}</figcaption>
      </figure>
    </div>

    <div class="kgd-demo">
      <div class="kgd-film">
        <canvas ref="gross" :width="N" :height="N" class="kgd-gross" aria-label="Das Video als Film abgespielt" />
        <span class="kg-label">Film · Bild {{ vorschauBild + 1 }}</span>
      </div>
      <div class="kgd-steuer">
        <div class="kgd-prompt"><span class="kg-label">Prompt</span><br>„ein roter Ball hüpft über eine Wiese“</div>
        <div class="kg-zeile">
          <button class="kg-btn" :aria-pressed="modus === 'gemeinsam'" @click="setzeModus('gemeinsam')">alle Bilder gemeinsam</button>
          <button class="kg-btn" :aria-pressed="modus === 'einzeln'" @click="setzeModus('einzeln')">jedes Bild einzeln</button>
        </div>
        <div class="kg-zeile">
          <button class="kg-btn kg-btn--haupt" @click="generieren">{{ laeuft ? '⏸ Stopp' : '▶ Video generieren' }}</button>
          <button class="kg-btn" @click="film">{{ spielt ? '⏹ Film anhalten' : '🎞 Als Film abspielen' }}</button>
        </div>
        <label class="kg-label" for="kgd-s">Entrauschen: Schritt {{ schritt }} / {{ SCHRITTE }}</label>
        <input id="kgd-s" v-model.number="schritt" type="range" min="0" :max="SCHRITTE" step="1" />
      </div>
    </div>
    <div class="kg-erklaerung" aria-live="polite">{{ erklaerung }}</div>
    <p class="kg-unter">Vereinfacht: Echte Videos haben meist 24 bis 30 Bilder pro Sekunde, und das Modell erzeugt sie aus Rauschen ganz neu.</p>
  </div>
</template>

<style>
.kgd-streifen { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
.kgd-streifen figure { margin: 0; }
.kgd-streifen canvas { width: 100%; display: block; border-radius: 6px; border: 2px solid var(--vp-c-divider); image-rendering: auto; }
.kgd-streifen figure.aktiv canvas { border-color: var(--kg-blau); }
.kgd-streifen figcaption { text-align: center; font-size: 12px; color: var(--vp-c-text-2); }
.kgd-demo { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; margin-top: 14px; padding-top: 14px; border-top: 1px dashed var(--vp-c-divider); }
.kgd-film { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.kgd-gross { width: 180px; height: 180px; border-radius: 12px; border: 1px solid var(--vp-c-divider); }
.kgd-steuer { flex: 1 1 240px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
.kgd-steuer .kg-zeile { margin: 0; }
.kgd-steuer input { width: 100%; max-width: 280px !important; height: auto; flex: 0 0 auto !important; }
.kgd-prompt { font-size: 15px; padding: 8px 12px; border-radius: 10px; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); }
@media (max-width: 520px) { .kgd-streifen { grid-template-columns: repeat(3, 1fr); } }
</style>
