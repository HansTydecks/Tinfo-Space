<script setup>
// Vigenère: Jeder Buchstabe bekommt seine eigene Cäsar-Verschiebung aus dem Schlüsselwort.
import { computed, ref, watch } from 'vue'
import { ALPHABET, buchstabe, normalisieren, nr, vigenereSchritte } from './krypto.js'
import { useAbspielen } from './useAbspielen.js'

const eingabe = ref('Hallo')
const schluesselEingabe = ref('Key')
const klar = computed(() => normalisieren(eingabe.value) || 'HALLO')
const schluessel = computed(() => normalisieren(schluesselEingabe.value, false) || 'A')
const schritte = computed(() => vigenereSchritte(klar.value, schluessel.value))
const { index, laeuft, weiter, zurueck, abspielen, neu } = useAbspielen(() => schritte.value.length, 1100)

watch([klar, schluessel], () => neu())

const aktiv = computed(() => (index.value >= 0 ? schritte.value[index.value] : null))
const zeigeRechnung = computed(() => aktiv.value && aktiv.value.schluessel)
const verschobenesAlphabet = computed(() =>
  zeigeRechnung.value ? [...ALPHABET].map((_, i) => buchstabe(i + nr(aktiv.value.schluessel))) : [],
)
</script>

<template>
  <div class="kv">
    <div class="ka-zeile">
      <label class="ka-label" for="kv-text">Klartext</label>
      <input id="kv-text" v-model="eingabe" class="ka-input" maxlength="30" />
    </div>
    <div class="ka-zeile">
      <label class="ka-label" for="kv-key">Schlüsselwort</label>
      <input id="kv-key" v-model="schluesselEingabe" class="ka-input" maxlength="10" />
    </div>

    <div class="ka-scroll">
      <div class="kv-tabelle">
        <span class="ka-label">Klartext</span>
        <div class="ka-kaestchen">
          <span v-for="(s, i) in schritte" :key="'k' + i" class="ka-k ka-k--klar"
            :class="{ 'ka-k--aktiv': i === index, 'ka-k--leer': s.klar === ' ' }">{{ s.klar === ' ' ? '' : s.klar.toLowerCase() }}</span>
        </div>
        <span class="ka-label">Schlüssel</span>
        <div class="ka-kaestchen">
          <span v-for="(s, i) in schritte" :key="'s' + i" class="ka-k ka-k--key"
            :class="{ 'ka-k--aktiv': i === index, 'ka-k--leer': !s.schluessel }">{{ s.schluessel }}</span>
        </div>
        <span class="ka-label">Geheimtext</span>
        <div class="ka-kaestchen">
          <span v-for="(s, i) in schritte" :key="'g' + i" class="ka-k ka-k--geheim"
            :class="{ 'ka-k--aktiv': i === index, 'ka-k--leer': s.klar === ' ' || i > index }">{{ i > index || s.klar === ' ' ? '' : s.geheim }}</span>
        </div>
      </div>
    </div>

    <div class="ka-zeile">
      <button class="ka-btn" :disabled="index < 0" @click="zurueck">◀ Zurück</button>
      <button class="ka-btn ka-btn--haupt" @click="abspielen">{{ laeuft ? '⏸ Pause' : '▶ Abspielen' }}</button>
      <button class="ka-btn" :disabled="index >= schritte.length - 1" @click="weiter">Weiter ▶</button>
      <button class="ka-btn" @click="neu">↺ Neu</button>
    </div>

    <div v-if="zeigeRechnung" class="ka-scroll" aria-hidden="true">
      <div class="kv-mini">
        <div class="ka-kaestchen">
          <span v-for="(b, i) in ALPHABET" :key="'a' + i" class="ka-k ka-k--klar kv-klein"
            :class="{ 'ka-k--aktiv': i === nr(aktiv.klar) }">{{ b.toLowerCase() }}</span>
        </div>
        <div class="ka-kaestchen">
          <span v-for="(b, i) in verschobenesAlphabet" :key="'b' + i" class="ka-k ka-k--geheim kv-klein"
            :class="{ 'ka-k--aktiv': i === nr(aktiv.klar) }">{{ b }}</span>
        </div>
      </div>
    </div>

    <div class="ka-erklaerung" aria-live="polite">
      <template v-if="zeigeRechnung">
        Schlüsselbuchstabe <span class="ka-mono ka-key">{{ aktiv.schluessel }}</span> bedeutet: Cäsar mit
        <b>k = {{ nr(aktiv.schluessel) }}</b>.
        <span class="ka-mono ka-klar">{{ aktiv.klar.toLowerCase() }}</span> + {{ nr(aktiv.schluessel) }} Stellen →
        <span class="ka-mono ka-geheim">{{ aktiv.geheim }}</span>
      </template>
      <template v-else-if="aktiv">Leerzeichen überspringen wir. Der Schlüssel geht beim nächsten Buchstaben weiter.</template>
      <template v-else>
        Das Schlüsselwort <span class="ka-mono ka-key">{{ schluessel }}</span> wird so oft wiederholt, bis es unter
        jedem Buchstaben steht. A = 0, B = 1, C = 2 … Z = 25 Stellen Verschiebung.
      </template>
    </div>
  </div>
</template>

<style scoped>
.kv-tabelle { display: grid; grid-template-columns: auto auto; gap: 4px 10px; align-items: center; width: max-content; padding: 6px 0; }
.kv-mini { margin-top: 6px; display: grid; gap: 3px; width: max-content; }
.kv-klein { width: 21px; height: 24px; font-size: 12px; }
</style>
