<script setup>
// Wie ein Chatbot entsteht: drei Trainingsphasen – und jede nutzt eine Lernart, die du schon kennst.
const PHASEN = [
  {
    nr: 1, titel: 'Vortraining', art: 'selbstüberwacht', farbe: 'var(--kg-gruen)',
    daten: 'riesige Mengen Text aus Büchern und dem Internet',
    was: 'Lücken füllen und das nächste Wort vorhersagen',
    ergebnis: 'kann Texte fortsetzen, aber noch nicht gut antworten',
  },
  {
    nr: 2, titel: 'Feintuning', art: 'überwacht', farbe: 'var(--kg-blau)',
    daten: 'Tausende Beispiel-Gespräche, von Menschen geschrieben',
    was: 'lernen, wie eine hilfreiche Antwort aussieht',
    ergebnis: 'antwortet wie ein Assistent',
  },
  {
    nr: 3, titel: 'Menschliches Feedback', art: 'bestärkend', farbe: 'var(--kg-orange)',
    daten: 'Menschen bewerten, welche von zwei Antworten besser ist',
    was: 'bessere Antworten werden belohnt',
    ergebnis: 'antwortet hilfreicher und vorsichtiger',
  },
]
</script>

<template>
  <div class="kgp3">
    <div v-for="(p, i) in PHASEN" :key="p.nr" class="kgp3-phase" :style="{ '--f': p.farbe }">
      <div class="kgp3-kopf">
        <span class="kgp3-nr">{{ p.nr }}</span>
        <div>
          <h4>{{ p.titel }}</h4>
          <span class="kgp3-art">{{ p.art }}es Lernen</span>
        </div>
      </div>
      <svg viewBox="0 0 160 70" aria-hidden="true">
        <template v-if="p.nr === 1">
          <g v-for="(b, k) in [[10, '#30a46c'], [30, '#2f80ed'], [50, '#f5a524'], [70, '#8e4ec6'], [90, '#e5484d']]" :key="k">
            <rect :x="b[0]" y="12" width="17" height="50" rx="3" :fill="b[1]" />
            <rect :x="b[0] + 3" y="20" width="11" height="3" rx="1" fill="#fff" opacity="0.7" />
          </g>
          <circle cx="132" cy="36" r="22" fill="none" stroke="var(--kg-gruen)" stroke-width="3" />
          <path d="M110,36 h44 M132,14 c-12,12 -12,32 0,44 M132,14 c12,12 12,32 0,44" stroke="var(--kg-gruen)" stroke-width="2" fill="none" />
        </template>
        <template v-else-if="p.nr === 2">
          <rect x="8" y="8" width="90" height="24" rx="10" fill="var(--kg-blau)" opacity="0.85" />
          <rect x="16" y="17" width="60" height="5" rx="2.5" fill="#fff" />
          <rect x="58" y="38" width="94" height="26" rx="10" class="kgp3-blase" />
          <rect x="66" y="47" width="70" height="4" rx="2" class="kgp3-strich" /><rect x="66" y="55" width="48" height="4" rx="2" class="kgp3-strich" />
        </template>
        <template v-else>
          <rect x="6" y="10" width="64" height="50" rx="10" class="kgp3-blase" />
          <text x="16" y="25" class="kgp3-ab">A</text>
          <path d="M28,42 l5,-10 c2,-4 7,-3 6,2 l-1,5 h8 c3,0 4,3 3,5 l-3,8 c-1,2 -2,3 -4,3 h-14 z" fill="var(--kg-gruen)" />
          <rect x="90" y="10" width="64" height="50" rx="10" class="kgp3-blase" />
          <text x="100" y="25" class="kgp3-ab">B</text>
          <path d="M112,38 l5,10 c2,4 7,3 6,-2 l-1,-5 h8 c3,0 4,-3 3,-5 l-3,-8 c-1,-2 -2,-3 -4,-3 h-14 z" fill="var(--kg-rot)" transform="translate(0,4)" />
        </template>
      </svg>
      <dl>
        <dt>Daten</dt><dd>{{ p.daten }}</dd>
        <dt>Was wird gelernt?</dt><dd>{{ p.was }}</dd>
        <dt>Danach</dt><dd>{{ p.ergebnis }}</dd>
      </dl>
      <span v-if="i < PHASEN.length - 1" class="kgp3-weiter" aria-hidden="true">➜</span>
    </div>
  </div>
</template>

<style>
.kgp3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(165px, 1fr)); gap: 18px; }
.kgp3-phase { position: relative; background: var(--vp-c-bg); border: 1.5px solid var(--vp-c-divider); border-top: 5px solid var(--f); border-radius: 12px; padding: 12px; }
.kgp3-kopf { display: flex; gap: 10px; align-items: center; }
.kgp3-nr { width: 32px; height: 32px; border-radius: 50%; background: var(--f); color: #fff; font-weight: 800; display: grid; place-items: center; flex: 0 0 32px; }
.kgp3-kopf h4 { margin: 0 !important; font-size: 16px; }
.kgp3-art { font-size: 12.5px; font-weight: 700; color: var(--f); }
.kgp3-phase svg { margin: 10px auto 4px; max-width: 180px !important; }
.kgp3-phase dl { margin: 6px 0 0; font-size: 13.5px; }
.kgp3-phase dt { font-weight: 700; color: var(--vp-c-text-2); font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; margin-top: 6px; }
.kgp3-phase dd { margin: 0; line-height: 1.4; }
.kgp3-blase { fill: var(--vp-c-bg-soft); stroke: var(--vp-c-text-3); stroke-width: 1.5; }
.kgp3-strich { fill: var(--vp-c-text-3); }
.kgp3-ab { font-size: 13px; font-weight: 800; }
.kgp3-weiter { position: absolute; right: -16px; top: 46%; font-size: 18px; color: var(--vp-c-text-3); z-index: 1; }
@media (max-width: 700px) { .kgp3-weiter { display: none; } }
</style>
