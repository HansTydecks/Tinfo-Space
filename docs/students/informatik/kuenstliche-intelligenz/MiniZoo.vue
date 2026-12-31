<script setup>
import { computed, ref } from 'vue'

const examples = [
  { name: 'rot und rund', red: true, round: true, bites: true },
  { name: 'blau und eckig', red: false, round: false, bites: false },
  { name: 'blau und rund', red: false, round: true, bites: true },
  { name: 'rot und rund', red: true, round: true, bites: false }
]
const extra = ref(false)
const noise = ref(false)
const tested = ref(false)
const training = computed(() => examples.filter((_, i) => i < 2 || (i === 2 ? extra.value : noise.value)))
const score = key => training.value.filter(row => row[key] === row.bites).length
const feature = computed(() => score('red') >= score('round') ? 'red' : 'round')
</script>

<template>
  <section class="zoo" aria-label="Mini-Zoo">
    <strong>Welche Regel gewinnt?</strong>
    <p>Dieses Modell wählt zwischen „Rot beißt“ und „Rund beißt“. Es zählt richtige Vorhersagen im Training. Bei Gleichstand gewinnt die Farbe.</p>
    <table>
      <thead><tr><th>Trainingstier</th><th>Beißt?</th></tr></thead>
      <tbody><tr v-for="(row, i) in training" :key="i">
        <td><span :class="{ red: row.red, round: row.round }"></span>{{ row.name }}</td>
        <td>{{ row.bites ? 'ja' : 'nein' }}</td>
      </tr></tbody>
    </table>
    <p>Das Testtier ist rot und eckig. Notiere vor dem Test deine Vorhersage. Teste zuerst mit zwei Tieren. Ändere danach einen Haken und erkläre, warum die Regel wechselt oder bleibt.</p>
    <label><input v-model="extra" type="checkbox" @change="tested = false"> Blaues rundes Tier mit Biss hinzufügen</label>
    <label><input v-model="noise" type="checkbox" @change="tested = false"> Weiteres rotes rundes Tier ohne Biss hinzufügen</label>
    <div aria-live="polite">
      <p>Trainingstreffer · Farbe {{ score('red') }}/{{ training.length }} · Form {{ score('round') }}/{{ training.length }}</p>
      <strong>Gewählte Regel · {{ feature === 'red' ? 'Rot' : 'Rund' }} beißt</strong>
      <p v-if="tested">Vorhersage für das Testtier · {{ feature === 'red' ? 'beißt' : 'beißt nicht' }}. Beobachtung · Es beißt nicht. {{ feature === 'red' ? 'Fehler' : 'Treffer' }} im Test.</p>
    </div>
    <button type="button" @click="tested = !tested">{{ tested ? 'Test ausblenden' : 'Testtier prüfen' }}</button>
    <p>Was kann keine der beiden Regeln unterscheiden? Warum brauchst du nach mehreren Versuchen einen frischen Testfall?</p>
  </section>
</template>

<style scoped>
.zoo { border: 1px solid var(--vp-c-divider); padding: 1rem; border-radius: 12px; }
label { display: block; padding: .3rem 0; cursor: pointer; }
input { appearance: auto; }
button { margin-top: 1rem; padding: .5rem 1rem; border-radius: 6px; background: var(--vp-button-brand-bg); color: var(--vp-button-brand-text); }
span { display: inline-block; width: 1em; height: 1em; margin-right: .5rem; background: #3273ce; }
.red { background: #d04438; }
.round { border-radius: 50%; }
</style>
