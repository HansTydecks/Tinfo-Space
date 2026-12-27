<script setup>
// Bildgenerierung (Diffusion), stark vereinfacht: Beim Training wird ein Bild immer stärker verrauscht,
// das Modell lernt den Schritt zurück. Beim Generieren startet es bei reinem Rauschen und entrauscht Schritt für Schritt.
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { zufall } from './zufall.js'

const N = 96
const STUFEN = [0, 0.2, 0.4, 0.6, 0.8, 1]
const streifen = ref([])
const gross = ref(null)
const schritt = ref(20) // 0 = reines Rauschen … 20 = fertiges Bild
const laeuft = ref(false)
let bild = null, rauschen = null, timer = null

function maleFuchs() {
  const c = document.createElement('canvas'); c.width = c.height = N
  const g = c.getContext('2d')
  const himmel = g.createLinearGradient(0, 0, 0, N)
  himmel.addColorStop(0, '#7cc7f2'); himmel.addColorStop(0.62, '#bfe6fb'); himmel.addColorStop(0.63, '#f3d38b'); himmel.addColorStop(1, '#e9bd62')
  g.fillStyle = himmel; g.fillRect(0, 0, N, N)
  g.fillStyle = '#ffd84d'; g.beginPath(); g.arc(80, 16, 9, 0, 7); g.fill()
  // Ohren
  g.fillStyle = '#e8731c'
  g.beginPath(); g.moveTo(22, 40); g.lineTo(26, 10); g.lineTo(44, 30); g.fill()
  g.beginPath(); g.moveTo(74, 40); g.lineTo(70, 10); g.lineTo(52, 30); g.fill()
  g.fillStyle = '#3b2314'
  g.beginPath(); g.moveTo(28, 32); g.lineTo(29, 17); g.lineTo(38, 28); g.fill()
  g.beginPath(); g.moveTo(68, 32); g.lineTo(67, 17); g.lineTo(58, 28); g.fill()
  // Kopf
  g.fillStyle = '#f08a2c'
  g.beginPath(); g.moveTo(18, 42); g.quadraticCurveTo(48, 14, 78, 42); g.lineTo(48, 84); g.closePath(); g.fill()
  g.fillStyle = '#fff6ea'
  g.beginPath(); g.moveTo(22, 50); g.quadraticCurveTo(36, 56, 48, 84); g.quadraticCurveTo(30, 70, 22, 50); g.fill()
  g.beginPath(); g.moveTo(74, 50); g.quadraticCurveTo(60, 56, 48, 84); g.quadraticCurveTo(66, 70, 74, 50); g.fill()
  // Sonnenbrille
  g.fillStyle = '#111'
  g.beginPath(); g.roundRect(24, 40, 20, 13, 5); g.fill()
  g.beginPath(); g.roundRect(52, 40, 20, 13, 5); g.fill()
  g.fillRect(43, 43, 10, 3)
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(27, 42, 6, 2); g.fillRect(55, 42, 6, 2)
  // Nase
  g.fillStyle = '#111'; g.beginPath(); g.arc(48, 79, 4, 0, 7); g.fill()
  return g.getImageData(0, 0, N, N).data
}
function erzeugeRauschen() {
  const r = zufall(42), d = new Uint8ClampedArray(N * N * 4)
  for (let i = 0; i < d.length; i += 4) { d[i] = r() * 255; d[i + 1] = r() * 255; d[i + 2] = r() * 255; d[i + 3] = 255 }
  return d
}
function zeichne(canvas, a) {
  if (!canvas || !bild) return
  const ctx = canvas.getContext('2d'), out = ctx.createImageData(N, N)
  for (let i = 0; i < out.data.length; i += 4) {
    for (let c = 0; c < 3; c++) out.data[i + c] = (1 - a) * bild[i + c] + a * rauschen[i + c]
    out.data[i + 3] = 255
  }
  ctx.putImageData(out, 0, 0)
}
const anteil = computed(() => 1 - schritt.value / 20)
const zeigeGross = () => zeichne(gross.value, anteil.value)
function generieren() {
  if (laeuft.value) { laeuft.value = false; clearTimeout(timer); return }
  laeuft.value = true; schritt.value = 0; zeigeGross()
  const tick = () => {
    if (!laeuft.value) return
    schritt.value++; zeigeGross()
    if (schritt.value < 20) timer = setTimeout(tick, 160); else laeuft.value = false
  }
  timer = setTimeout(tick, 300)
}
onMounted(() => {
  bild = maleFuchs(); rauschen = erzeugeRauschen()
  streifen.value.forEach((c, i) => zeichne(c, STUFEN[i]))
  zeigeGross()
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="kgn2">
    <p class="kgn2-richtung kgn2-train">Training: immer mehr Rauschen hinzufügen ➜</p>
    <div class="kgn2-streifen">
      <figure v-for="(a, i) in STUFEN" :key="i">
        <canvas :ref="(el) => (streifen[i] = el)" :width="N" :height="N" :aria-label="`Bild mit ${Math.round(a * 100)} Prozent Rauschen`" />
        <figcaption>{{ Math.round(a * 100) }} %</figcaption>
      </figure>
    </div>
    <p class="kgn2-richtung kgn2-gen">⟵ Generieren: Schritt für Schritt entrauschen, gesteuert durch den Prompt</p>

    <div class="kgn2-demo">
      <canvas ref="gross" :width="N" :height="N" class="kgn2-gross" aria-label="Großes Vorschaubild" />
      <div class="kgn2-steuer">
        <div class="kgn2-prompt"><span class="kg-label">Prompt</span><br>„ein Fuchs mit Sonnenbrille am Strand“</div>
        <button class="kg-btn kg-btn--haupt" @click="generieren">{{ laeuft ? '⏸ Stopp' : '▶ Bild generieren' }}</button>
        <label class="kg-label" for="kgn2-s">Schritt {{ schritt }} / 20</label>
        <input id="kgn2-s" v-model.number="schritt" type="range" min="0" max="20" step="1" @input="zeigeGross" />
      </div>
    </div>
    <p class="kg-unter">Vereinfacht: Ein echtes Modell erzeugt bei jedem Start aus neuem Rauschen ein <b>neues</b> Bild.</p>
  </div>
</template>

<style>
.kgn2-richtung { margin: 0 0 6px !important; font-size: 13.5px; font-weight: 700; }
.kgn2-train { color: var(--kg-rot); }
.kgn2-gen { color: var(--kg-gruen); margin: 6px 0 0 !important; text-align: right; }
.kgn2-streifen { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
.kgn2-streifen figure { margin: 0; }
.kgn2-streifen canvas { width: 100%; border-radius: 8px; display: block; border: 1px solid var(--vp-c-divider); }
.kgn2-streifen figcaption { text-align: center; font-size: 12px; color: var(--vp-c-text-2); font-family: var(--vp-font-family-mono); }
.kgn2-demo { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; margin-top: 14px; padding-top: 14px; border-top: 1px dashed var(--vp-c-divider); }
.kgn2-gross { width: 190px; height: 190px; border-radius: 12px; border: 1px solid var(--vp-c-divider); }
.kgn2-steuer { flex: 1 1 220px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
.kgn2-steuer input { width: 100%; max-width: 280px !important; height: auto; flex: 0 0 auto !important; }
.kgn2-prompt { font-size: 15px; padding: 8px 12px; border-radius: 10px; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); }
@media (max-width: 520px) { .kgn2-streifen { grid-template-columns: repeat(3, 1fr); } }
</style>
