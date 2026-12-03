<script setup>
// Alice schickt Bob eine Nachricht über den Router. Eve liest am Router mit.
import { computed, ref } from 'vue'
import { caesar, normalisieren } from './krypto.js'

const nachricht = ref('Treffen um acht')
const verschluesselt = ref(false)
const phase = ref(0) // 0 = bei Alice, 1 = am Router (Eve liest), 2 = bei Bob
const laeuft = ref(false)
const KEY = 3

const klar = computed(() => normalisieren(nachricht.value) || 'HALLO')
const unterwegs = computed(() => (verschluesselt.value ? caesar(klar.value, KEY) : klar.value.toLowerCase()))
const reduziert = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function senden() {
  if (laeuft.value) return
  laeuft.value = true
  phase.value = 0
  const t = reduziert() ? 50 : 1100
  setTimeout(() => (phase.value = 1), 60)
  setTimeout(() => (phase.value = 2), 60 + t)
  setTimeout(() => (laeuft.value = false), 60 + 2 * t)
}
function umschalten() {
  phase.value = 0
}
</script>

<template>
  <div class="kab">
    <div class="ka-zeile">
      <label class="ka-label" for="kab-text">Nachricht von Alice</label>
      <input id="kab-text" v-model="nachricht" class="ka-input" maxlength="40" @input="phase = 0" />
    </div>
    <div class="ka-zeile">
      <label class="kab-schalter">
        <input v-model="verschluesselt" type="checkbox" @change="umschalten" />
        <span>vorher verschlüsseln (Cäsar, Schlüssel {{ KEY }})</span>
      </label>
      <button class="ka-btn ka-btn--haupt" :disabled="laeuft" @click="senden">✉️ Nachricht senden</button>
    </div>

    <div class="kab-buehne" :data-phase="phase">
      <div class="kab-knoten kab-alice"><span class="kab-icon">👩‍💻</span><b>Alice</b></div>
      <div class="kab-knoten kab-router"><span class="kab-icon">📡</span><b>Router / Internet</b></div>
      <div class="kab-knoten kab-bob"><span class="kab-icon">🧑‍💻</span><b>Bob</b></div>
      <div class="kab-leitung" aria-hidden="true"></div>
      <div class="kab-paket" :class="{ 'kab-paket--zu': verschluesselt }" aria-hidden="true">
        {{ verschluesselt ? '🔒' : '✉️' }}
      </div>
      <div class="kab-eve" :class="{ 'kab-eve--aktiv': phase >= 1 }">
        <span class="kab-icon">🕵️</span>
        <div>
          <b>Eve hört mit und liest:</b>
          <div class="ka-mono" :class="verschluesselt ? 'ka-geheim' : 'ka-klar'">{{ phase >= 1 ? unterwegs : '…' }}</div>
        </div>
      </div>
    </div>

    <div class="ka-erklaerung" aria-live="polite">
      <template v-if="phase < 2">Klicke auf „Nachricht senden“ und beobachte, was Eve unterwegs sieht.</template>
      <template v-else-if="!verschluesselt">
        😱 Eve kann alles lesen: <span class="ka-mono ka-klar">{{ klar.toLowerCase() }}</span>. Die Nachricht war <b>Klartext</b>.
      </template>
      <template v-else>
        😌 Eve sieht nur <span class="ka-mono ka-geheim">{{ unterwegs }}</span> (<b>Geheimtext</b>). Bob kennt den Schlüssel
        {{ KEY }} und entschlüsselt: <span class="ka-mono ka-klar">{{ klar.toLowerCase() }}</span>.
      </template>
    </div>
  </div>
</template>

<style scoped>
.kab-schalter { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; }
.kab-schalter input { width: 18px; height: 18px; accent-color: var(--vp-c-brand-1); }
.kab-buehne {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: start;
  margin-top: 10px;
  padding: 10px 0 0;
  min-height: 190px;
}
.kab-knoten { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 13px; text-align: center; z-index: 1; }
.kab-icon { font-size: 30px; line-height: 1.2; }
.kab-leitung {
  position: absolute;
  top: 34px;
  left: 16.6%;
  right: 16.6%;
  border-top: 3px dashed var(--vp-c-divider);
}
.kab-paket {
  position: absolute;
  top: 20px;
  left: calc(16.6% - 16px);
  font-size: 24px;
  transition: left 1s ease-in-out;
  z-index: 2;
}
.kab-buehne[data-phase='1'] .kab-paket { left: calc(50% - 16px); }
.kab-buehne[data-phase='2'] .kab-paket { left: calc(83.3% - 16px); }
.kab-eve {
  grid-column: 1 / -1;
  justify-self: center;
  display: flex;
  gap: 10px;
  align-items: center;
  margin-top: 18px;
  padding: 8px 12px;
  max-width: 100%;
  border-radius: 10px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg);
  font-size: 13px;
  transition: border-color 0.3s, box-shadow 0.3s;
}
.kab-eve--aktiv { border: 1px solid var(--ka-geheim); box-shadow: 0 0 0 3px rgba(229, 72, 77, 0.15); }
</style>
