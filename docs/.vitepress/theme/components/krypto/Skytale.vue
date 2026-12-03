<script setup>
// Skytale: Der Streifen ist um einen Stab gewickelt. Man schreibt zeilenweise entlang des Stabs.
// Wickelt man ab, liest man die Buchstaben spaltenweise – die Reihenfolge ist durcheinander.
import { computed, ref, watch } from 'vue'
import { skytale } from './krypto.js'
import { useAbspielen } from './useAbspielen.js'

const eingabe = ref('Geheimes Treffen')
const zeilen = ref(3)
const sky = computed(() => skytale(eingabe.value || 'HALLO', zeilen.value))
const { index, laeuft, weiter, zurueck, abspielen, neu, alles } = useAbspielen(() => sky.value.reihenfolge.length, 450)

watch([sky], () => neu())

// Position jedes Buchstabens in der Lesereihenfolge
const position = computed(() => {
  const p = {}
  sky.value.reihenfolge.forEach(([z, s], i) => (p[z + ',' + s] = i))
  return p
})
const aktiv = computed(() => (index.value >= 0 ? sky.value.reihenfolge[index.value] : null))
const farbe = (z) => `kst-z${z % 6}`
</script>

<template>
  <div class="kst">
    <div class="ka-zeile">
      <label class="ka-label" for="kst-text">Klartext</label>
      <input id="kst-text" v-model="eingabe" class="ka-input" maxlength="36" />
    </div>
    <div class="ka-zeile">
      <label class="ka-label" for="kst-n">Stabdicke (Buchstaben pro Umdrehung) = <b class="ka-key">{{ zeilen }}</b></label>
      <input id="kst-n" v-model.number="zeilen" type="range" min="2" max="6" />
    </div>

    <p class="ka-label kst-titel">① Auf den Stab geschrieben (zeilenweise, von links nach rechts)</p>
    <div class="ka-scroll">
      <div class="kst-stab">
        <div v-for="(zeile, z) in sky.raster" :key="'z' + z" class="ka-kaestchen kst-zeile">
          <span v-for="(f, s) in zeile" :key="s" class="ka-k" :class="[
            farbe(z),
            {
              'ka-k--aktiv': aktiv && aktiv[0] === z && aktiv[1] === s,
              'ka-k--blass': index >= position[z + ',' + s] && !(aktiv && aktiv[0] === z && aktiv[1] === s),
              'kst-fueller': f.fueller,
            },
          ]">{{ f.b }}</span>
        </div>
      </div>
    </div>

    <div class="ka-zeile">
      <button class="ka-btn" :disabled="index < 0" @click="zurueck">◀ Zurück</button>
      <button class="ka-btn ka-btn--haupt" @click="abspielen">{{ laeuft ? '⏸ Pause' : '▶ Abwickeln' }}</button>
      <button class="ka-btn" :disabled="index >= sky.reihenfolge.length - 1" @click="weiter">Weiter ▶</button>
      <button class="ka-btn" @click="alles">⏭ Ganz</button>
      <button class="ka-btn" @click="neu">↺ Neu</button>
    </div>

    <p class="ka-label kst-titel">② Abgewickelter Streifen (das sieht ein Bote oder Lauscher)</p>
    <div class="ka-scroll">
      <div class="ka-kaestchen kst-streifen">
        <span v-for="(zs, i) in sky.reihenfolge" :key="'r' + i" class="ka-k" :class="[
          i <= index ? farbe(zs[0]) : '',
          { 'ka-k--aktiv': i === index, 'ka-k--leer': i > index },
        ]">{{ i <= index ? sky.raster[zs[0]][zs[1]].b : '' }}</span>
      </div>
    </div>

    <div class="ka-erklaerung" aria-live="polite">
      <template v-if="aktiv">
        Spalte {{ aktiv[1] + 1 }}, Zeile {{ aktiv[0] + 1 }}: Wir lesen immer <b>von oben nach unten</b>, dann die nächste Spalte.
        <template v-if="index === sky.reihenfolge.length - 1">
          Geheimtext: <span class="ka-mono ka-geheim">{{ sky.geheim }}</span>. Es sind <b>dieselben Buchstaben</b>, nur
          umgestellt.
        </template>
      </template>
      <template v-else>
        Die Farben zeigen die Zeilen auf dem Stab. Fehlende Felder am Ende füllen wir mit <b>X</b> auf. Klicke auf
        „Abwickeln“.
      </template>
    </div>
  </div>
</template>

<style scoped>
.kst-titel { margin: 12px 0 4px; }
.kst-stab {
  display: grid;
  gap: 3px;
  width: max-content;
  padding: 8px 10px;
  border-radius: 14px;
  background: linear-gradient(180deg, #c89b6d, #8b5e34);
}
.kst-zeile .ka-k { background: #f6ead8; color: #3b2a1a; border-color: transparent; }
.kst-zeile .ka-k--aktiv { background: #fff; outline: 2px solid var(--vp-c-brand-1); }
.kst-fueller { font-style: italic; opacity: 0.55; }
.kst-streifen .ka-k:not(.ka-k--leer) { color: #3b2a1a; }
.kst-z0 { box-shadow: inset 0 -4px 0 #2f80ed; }
.kst-z1 { box-shadow: inset 0 -4px 0 #e5484d; }
.kst-z2 { box-shadow: inset 0 -4px 0 #30a46c; }
.kst-z3 { box-shadow: inset 0 -4px 0 #a78bfa; }
.kst-z4 { box-shadow: inset 0 -4px 0 #f5a524; }
.kst-z5 { box-shadow: inset 0 -4px 0 #14b8a6; }
.kst-streifen .ka-k:not(.ka-k--leer) { background: #f6ead8; }
</style>
