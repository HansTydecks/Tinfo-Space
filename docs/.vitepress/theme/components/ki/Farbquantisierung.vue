<script setup>
// Unüberwachtes Lernen in drei Dimensionen: Jedes Pixel ist ein Punkt (R, G, B).
// k-Means findet k typische Farben; jedes Pixel bekommt die Farbe seines Zentrums.
import { ref, onMounted, watch, computed } from 'vue'
import { zufall } from './zufall.js'

const BR = 64, HO = 40
const k = ref(4)
const links = ref(null), rechts = ref(null)
const palette = ref([])

// Ein kleines Bild selbst „malen“: Abendhimmel, Sonne, Hügel, Bäume
function maleBild() {
  const r = zufall(3)
  const px = []
  for (let y = 0; y < HO; y++) {
    for (let x = 0; x < BR; x++) {
      const t = y / HO
      let c = [40 + 200 * t, 60 + 90 * t, 150 - 60 * t] // Himmel: oben blau, unten orange
      const dsonne = Math.hypot(x - 44, y - 14)
      if (dsonne < 7) c = [255, 215 - dsonne * 6, 90]
      const huegel1 = 27 + 4 * Math.sin(x / 7)
      const huegel2 = 31 + 3 * Math.sin(x / 5 + 2)
      if (y > huegel1) c = [70, 130, 60]
      if (y > huegel2) c = [40, 95, 45]
      // Bäume
      for (const bx of [10, 18, 54]) {
        if (Math.abs(x - bx) < 3 - (y - 18) / 6 && y > 16 && y < 29) c = [25, 70, 35]
        if (Math.abs(x - bx) < 1 && y >= 29 && y < 32) c = [90, 55, 30]
      }
      if (y > 36) c = [60 + 20 * Math.sin(x), 110, 170] // Wasser
      px.push(c.map((v) => Math.max(0, Math.min(255, v + (r() - 0.5) * 18))))
    }
  }
  return px
}
const PIXEL = maleBild()

function kMeans(punkte, anzahl) {
  const r = zufall(11)
  let zentren = Array.from({ length: anzahl }, () => [...punkte[Math.floor(r() * punkte.length)]])
  let zuordnung = new Array(punkte.length).fill(0)
  for (let runde = 0; runde < 12; runde++) {
    zuordnung = punkte.map((p) => {
      let best = 0, bd = Infinity
      zentren.forEach((z, i) => { const d = (p[0] - z[0]) ** 2 + (p[1] - z[1]) ** 2 + (p[2] - z[2]) ** 2; if (d < bd) { bd = d; best = i } })
      return best
    })
    zentren = zentren.map((z, i) => {
      const meine = punkte.filter((_, j) => zuordnung[j] === i)
      if (!meine.length) return z
      return [0, 1, 2].map((c) => meine.reduce((a, p) => a + p[c], 0) / meine.length)
    })
  }
  return { zentren, zuordnung }
}

function zeichne(canvas, farben) {
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const bild = ctx.createImageData(BR, HO)
  farben.forEach((c, i) => { bild.data.set([c[0], c[1], c[2], 255], i * 4) })
  ctx.putImageData(bild, 0, 0)
}
function aktualisiere() {
  const { zentren, zuordnung } = kMeans(PIXEL, k.value)
  palette.value = zentren.map((z) => z.map(Math.round))
  zeichne(rechts.value, zuordnung.map((i) => zentren[i]))
}
onMounted(() => { zeichne(links.value, PIXEL); aktualisiere() })
watch(k, aktualisiere)
const bits = computed(() => Math.ceil(Math.log2(k.value)))
const rgb = (c) => `rgb(${c[0]},${c[1]},${c[2]})`
</script>

<template>
  <div class="kgf">
    <div class="kgf-bilder">
      <div>
        <p class="kg-titel">Original</p>
        <canvas ref="links" :width="BR" :height="HO" class="kgf-canvas" aria-label="Originalbild mit vielen Farben" />
        <p class="kgf-info">bis zu 2.560 Farben (fast jedes Pixel anders) · 24 Bit pro Pixel</p>
      </div>
      <div class="kgf-pfeil" aria-hidden="true">→</div>
      <div>
        <p class="kg-titel">Mit {{ k }} Farben</p>
        <canvas ref="rechts" :width="BR" :height="HO" class="kgf-canvas" :aria-label="`Bild mit ${k} Farben`" />
        <p class="kgf-info">{{ k }} Farben · {{ bits }} Bit pro Pixel + Farbtabelle</p>
      </div>
    </div>
    <div class="kg-zeile">
      <span class="kg-label">Anzahl Farben (Gruppen) k:</span>
      <button v-for="n in [2, 4, 8, 16]" :key="n" class="kg-btn" :aria-pressed="k === n" @click="k = n">{{ n }}</button>
    </div>
    <div class="kg-zeile">
      <span class="kg-label">Gefundene Farben:</span>
      <span v-for="(c, i) in palette" :key="i" class="kgf-feld" :style="{ background: rgb(c) }" :title="`R ${c[0]}, G ${c[1]}, B ${c[2]}`" />
    </div>
  </div>
</template>

<style>
.kgf-bilder { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px 16px; }
.kgf-bilder > div:not(.kgf-pfeil) { flex: 1 1 220px; max-width: 300px; }
.kgf-canvas { width: 100%; image-rendering: pixelated; border-radius: 8px; border: 1px solid var(--vp-c-divider); display: block; }
.kgf-info { margin: 6px 0 0 !important; font-size: 12.5px; color: var(--vp-c-text-2); text-align: center; }
.kgf-pfeil { font-size: 28px; color: var(--vp-c-text-2); }
.kgf-feld { width: 26px; height: 26px; border-radius: 6px; border: 1px solid var(--vp-c-divider); display: inline-block; }
</style>
