<script setup>
// Ein kleines Expertensystem schließt Schritt für Schritt vorwärts: Fakten + Regeln → neue Fakten → Schluss.
import { computed } from 'vue'
import { useAbspielen } from '../krypto/useAbspielen.js'

const FAKTEN = [
  { id: 'federn', text: 'hat Federn', icon: 'feder' },
  { id: 'fliegt-nicht', text: 'kann nicht fliegen', icon: 'nichtfliegen' },
  { id: 'antarktis', text: 'lebt in der Antarktis', icon: 'eis' },
]
const REGELN = [
  { nr: 1, wenn: ['federn'], dann: { id: 'vogel', text: 'ist ein Vogel', icon: 'vogel' } },
  { nr: 2, wenn: ['vogel', 'fliegt-nicht', 'antarktis'], dann: { id: 'pinguin', text: 'ist ein Pinguin', icon: 'pinguin' } },
]
const NAME = { federn: 'hat Federn', 'fliegt-nicht': 'kann nicht fliegen', antarktis: 'lebt in der Antarktis', vogel: 'ist ein Vogel' }

// Schritte: Regel 1 prüfen, Regel 1 feuert, Regel 2 prüfen, Regel 2 feuert, Schluss
const SCHRITTE = [
  { regel: 1, art: 'pruefen' }, { regel: 1, art: 'feuert' },
  { regel: 2, art: 'pruefen' }, { regel: 2, art: 'feuert' },
  { art: 'schluss' },
]
const { index, laeuft, weiter, zurueck, abspielen, neu } = useAbspielen(() => SCHRITTE.length, 1500)
const s = computed(() => (index.value >= 0 ? SCHRITTE[index.value] : null))

const neueFakten = computed(() => {
  const i = index.value
  const liste = []
  if (i >= 1) liste.push(REGELN[0].dann)
  if (i >= 3) liste.push(REGELN[1].dann)
  return liste
})
const bekannt = computed(() => new Set([...FAKTEN.map((f) => f.id), ...neueFakten.value.map((f) => f.id)]))
const regelZustand = (r) => {
  const st = s.value
  if (!st) return ''
  if (st.regel === r.nr) return st.art === 'pruefen' ? 'aktiv' : 'feuert'
  if (index.value >= (r.nr === 1 ? 1 : 3)) return 'erledigt'
  return ''
}
const faktAktiv = (id) => {
  const st = s.value
  return !!(st && st.regel && REGELN[st.regel - 1].wenn.includes(id))
}
</script>

<template>
  <div class="kge">
    <div class="kge-spalten">
      <section class="kge-spalte">
        <p class="kg-titel">Wissensbasis · Fakten</p>
        <TransitionGroup name="kge-rein" tag="ul" class="kge-fakten">
          <li v-for="f in [...FAKTEN, ...neueFakten]" :key="f.id" class="kge-fakt"
            :class="{ 'kge-fakt--neu': neueFakten.includes(f), 'kge-fakt--aktiv': faktAktiv(f.id), 'kge-fakt--ziel': f.id === 'pinguin' }">
            <svg viewBox="0 0 24 24" class="kge-icon" aria-hidden="true">
              <template v-if="f.icon === 'feder'">
                <path d="M20 3C11 4 6 9 5 18l-1 3 2-1c8-1 13-6 14-17z" fill="#8e4ec6" />
                <path d="M6 19L16 8" stroke="#fff" stroke-width="1.4" />
              </template>
              <template v-else-if="f.icon === 'nichtfliegen'">
                <path d="M3 13c3-4 6-4 9 0 3-4 6-4 9 0-3-1-6 0-9 3-3-3-6-4-9-3z" fill="#2f80ed" />
                <path d="M4 4l16 16" stroke="#e5484d" stroke-width="2.4" stroke-linecap="round" />
              </template>
              <template v-else-if="f.icon === 'eis'">
                <path d="M2 18l6-9 3 3 3-6 8 12z" fill="#9ad5f5" stroke="#2f80ed" stroke-width="1.2" stroke-linejoin="round" />
                <path d="M1 20h22" stroke="#2f80ed" stroke-width="1.6" />
              </template>
              <template v-else-if="f.icon === 'vogel'">
                <circle cx="11" cy="13" r="7" fill="#f5a524" /><circle cx="17" cy="8" r="4" fill="#f5a524" />
                <path d="M20 8l3 1-3 1z" fill="#e5484d" /><circle cx="18" cy="7.5" r="0.9" fill="#222" />
              </template>
              <template v-else>
                <ellipse cx="12" cy="14" rx="7" ry="8.5" fill="#1f2937" /><ellipse cx="12" cy="15.5" rx="4.6" ry="6.2" fill="#fff" />
                <circle cx="10.3" cy="8.5" r="1" fill="#fff" /><circle cx="13.7" cy="8.5" r="1" fill="#fff" />
                <path d="M11 10.2h2l-1 1.6z" fill="#f5a524" /><path d="M8 22.4h3M13 22.4h3" stroke="#f5a524" stroke-width="1.8" stroke-linecap="round" />
              </template>
            </svg>
            <span>Tier {{ f.text }}</span>
          </li>
        </TransitionGroup>
      </section>

      <section class="kge-spalte">
        <p class="kg-titel">Regeln</p>
        <div v-for="r in REGELN" :key="r.nr" class="kge-regel" :class="'kge-regel--' + regelZustand(r)">
          <span class="kge-nr">R{{ r.nr }}</span>
          <div>
            <div v-for="(w, i) in r.wenn" :key="w" class="kge-bed">
              <b>{{ i === 0 ? 'WENN' : 'UND' }}</b> Tier {{ NAME[w] }}
              <span v-if="regelZustand(r)" class="kge-haken" :class="bekannt.has(w) ? 'ja' : 'nein'">{{ bekannt.has(w) ? '✓' : '✗' }}</span>
            </div>
            <div class="kge-bed kge-dann"><b>DANN</b> Tier {{ r.dann.text }}</div>
          </div>
        </div>
      </section>
    </div>

    <div class="kg-zeile">
      <button class="kg-btn" :disabled="index < 0" @click="zurueck">◀ Zurück</button>
      <button class="kg-btn kg-btn--haupt" @click="abspielen">{{ laeuft ? '⏸ Pause' : '▶ Schlussfolgern' }}</button>
      <button class="kg-btn" :disabled="index >= SCHRITTE.length - 1" @click="weiter">Weiter ▶</button>
      <button class="kg-btn" @click="neu">↺ Neu</button>
    </div>
    <div class="kg-erklaerung" aria-live="polite">
      <template v-if="!s">Drei Fakten sind bekannt. Das Expertensystem prüft jetzt seine Regeln der Reihe nach.</template>
      <template v-else-if="s.art === 'pruefen' && s.regel === 1">Regel 1: Ist die Bedingung „Tier hat Federn“ erfüllt? <b>Ja</b>, das steht in den Fakten.</template>
      <template v-else-if="s.art === 'feuert' && s.regel === 1">Regel 1 <b>feuert</b>: Der neue Fakt „Tier ist ein Vogel“ kommt in die Wissensbasis.</template>
      <template v-else-if="s.art === 'pruefen'">Regel 2: Alle drei Bedingungen sind jetzt erfüllt, auch „Tier ist ein Vogel“, den das System gerade selbst abgeleitet hat.</template>
      <template v-else-if="s.art === 'feuert'">Regel 2 <b>feuert</b>: „Tier ist ein Pinguin“.</template>
      <template v-else>Keine Regel liefert noch etwas Neues. <b>Schluss: Das Tier ist ein Pinguin.</b> Jeder Schritt lässt sich genau nachvollziehen.</template>
    </div>
  </div>
</template>

<style>
.kge-spalten { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 14px; }
.kge-fakten { list-style: none; margin: 0 !important; padding: 0 !important; display: flex; flex-direction: column; gap: 6px; }
.kge-fakt {
  display: flex; align-items: center; gap: 10px; margin: 0; padding: 8px 10px;
  border: 1.5px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg);
  transition: border-color 0.3s, box-shadow 0.3s;
}
.kge-icon { width: 26px !important; height: 26px; flex: 0 0 26px; }
.kge-fakt--neu { border-color: var(--kg-orange); background: color-mix(in srgb, var(--kg-orange) 10%, var(--vp-c-bg)); }
.kge-fakt--ziel { border-color: var(--kg-gruen); background: color-mix(in srgb, var(--kg-gruen) 14%, var(--vp-c-bg)); font-weight: 700; }
.kge-fakt--aktiv { box-shadow: 0 0 0 3px color-mix(in srgb, var(--kg-blau) 35%, transparent); border-color: var(--kg-blau); }
.kge-regel {
  display: flex; gap: 10px; align-items: flex-start; margin: 0 0 8px; padding: 10px;
  border: 1.5px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg);
  font-size: 14px; transition: border-color 0.3s, background 0.3s;
}
.kge-nr { font: 700 12px var(--vp-font-family-mono); padding: 3px 6px; border-radius: 6px; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); }
.kge-bed { line-height: 1.6; }
.kge-bed b { font-family: var(--vp-font-family-mono); font-size: 12.5px; color: var(--kg-blau); }
.kge-dann b { color: var(--kg-orange); }
.kge-haken { margin-left: 4px; font-weight: 800; }
.kge-haken.ja { color: var(--kg-gruen); }
.kge-haken.nein { color: var(--kg-rot); }
.kge-regel--aktiv { border-color: var(--kg-blau); }
.kge-regel--feuert { border-color: var(--kg-orange); background: color-mix(in srgb, var(--kg-orange) 10%, var(--vp-c-bg)); }
.kge-regel--erledigt { opacity: 0.75; }
.kge-rein-enter-active { transition: all 0.45s ease; }
.kge-rein-enter-from { opacity: 0; transform: translateX(-12px); }
</style>
