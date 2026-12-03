<script setup>
// Cäsar-Scheibe als zwei Alphabetleisten: Die untere Leiste ist um k Stellen verschoben.
import { computed, ref, watch } from 'vue'
import { ALPHABET, buchstabe, caesar, normalisieren, nr } from './krypto.js'
import { useAbspielen } from './useAbspielen.js'

const k = ref(3)
const eingabe = ref('Hallo')
const klar = computed(() => normalisieren(eingabe.value) || 'HALLO')
const zeichen = computed(() => [...klar.value])
const geheim = computed(() => caesar(klar.value, k.value))
const { index, laeuft, weiter, zurueck, abspielen, neu, alles } = useAbspielen(() => zeichen.value.length, 800)

watch([klar, k], () => alles(), { immediate: true })

const aktiv = computed(() => (index.value >= 0 ? zeichen.value[index.value] : null))
const aktivNr = computed(() => (aktiv.value ? nr(aktiv.value) : -1))
const unten = computed(() => [...ALPHABET].map((_, i) => buchstabe(i + k.value)))
</script>

<template>
  <div class="kc">
    <div class="ka-zeile">
      <label class="ka-label" for="kc-text">Klartext</label>
      <input id="kc-text" v-model="eingabe" class="ka-input" maxlength="40" />
    </div>
    <div class="ka-zeile">
      <label class="ka-label" for="kc-k">Schlüssel k = <b class="ka-key">{{ k }}</b></label>
      <input id="kc-k" v-model.number="k" type="range" min="0" max="25" />
    </div>

    <div class="ka-scroll">
      <div class="kc-leisten">
        <div class="ka-kaestchen">
          <span class="kc-rand ka-label">klar</span>
          <span v-for="(b, i) in ALPHABET" :key="'o' + i" class="ka-k ka-k--klar"
            :class="{ 'ka-k--aktiv': i === aktivNr }">{{ b.toLowerCase() }}</span>
        </div>
        <div class="kc-pfeile ka-kaestchen" aria-hidden="true">
          <span class="kc-rand"></span>
          <span v-for="i in 26" :key="'p' + i" class="kc-pfeil" :class="{ 'kc-pfeil--aktiv': i - 1 === aktivNr }">↓</span>
        </div>
        <div class="ka-kaestchen">
          <span class="kc-rand ka-label">geheim</span>
          <span v-for="(b, i) in unten" :key="'u' + i" class="ka-k ka-k--geheim"
            :class="{ 'ka-k--aktiv': i === aktivNr }">{{ b }}</span>
        </div>
      </div>
    </div>

    <div class="ka-zeile">
      <button class="ka-btn" :disabled="index < 0" @click="zurueck">◀ Zurück</button>
      <button class="ka-btn ka-btn--haupt" @click="abspielen">{{ laeuft ? '⏸ Pause' : '▶ Buchstabe für Buchstabe' }}</button>
      <button class="ka-btn" :disabled="index >= zeichen.length - 1" @click="weiter">Weiter ▶</button>
      <button class="ka-btn" @click="neu">↺ Neu</button>
    </div>

    <div class="ka-scroll">
      <div class="ka-kaestchen">
        <span v-for="(b, i) in zeichen" :key="'k' + i" class="ka-k ka-k--klar"
          :class="{ 'ka-k--aktiv': i === index, 'ka-k--leer': b === ' ' }">{{ b === ' ' ? '' : b.toLowerCase() }}</span>
      </div>
      <div class="ka-kaestchen" style="margin-top: 4px">
        <span v-for="(b, i) in geheim" :key="'g' + i" class="ka-k ka-k--geheim"
          :class="{ 'ka-k--aktiv': i === index, 'ka-k--blass': i > index, 'ka-k--leer': b === ' ' }">{{ i > index || b === ' ' ? '' : b }}</span>
      </div>
    </div>

    <div class="ka-erklaerung" aria-live="polite">
      <template v-if="aktiv && aktiv !== ' '">
        <span class="ka-mono ka-klar">{{ aktiv.toLowerCase() }}</span> ist der {{ aktivNr + 1 }}. Buchstabe.
        {{ k }} Stellen weiter steht <span class="ka-mono ka-geheim">{{ buchstabe(aktivNr + k) }}</span>.
        <template v-if="aktivNr + k > 25"> (Nach Z geht es wieder bei A los.)</template>
      </template>
      <template v-else-if="aktiv === ' '">Leerzeichen bleiben, wie sie sind.</template>
      <template v-else>Jeder Buchstabe wird durch den Buchstaben <b>{{ k }} Stellen weiter</b> im Alphabet ersetzt.</template>
    </div>
  </div>
</template>

<style scoped>
.kc-leisten { padding: 6px 0; }
.kc-rand { width: 52px; flex: none; display: flex; align-items: center; }
.kc-pfeile { height: 18px; }
.kc-pfeil { width: 26px; text-align: center; font-size: 12px; line-height: 18px; color: var(--vp-c-text-3); }
.kc-pfeil--aktiv { color: var(--vp-c-brand-1); font-weight: 700; }
</style>
