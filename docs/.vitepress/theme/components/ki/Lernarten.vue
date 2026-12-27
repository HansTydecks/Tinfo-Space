<script setup>
// Die drei Lernarten auf einen Blick: Was bekommt das Lernverfahren außer den Daten?
const ARTEN = [
  { k: 'rl', titel: 'Bestärkendes Lernen', farbe: 'var(--kg-orange)', bekommt: 'Belohnung oder Bestrafung', ziel: 'langfristig möglichst viel Belohnung' },
  { k: 'sl', titel: 'Überwachtes Lernen', farbe: 'var(--kg-blau)', bekommt: 'Daten mit der richtigen Antwort (Label)', ziel: 'neue Daten richtig einordnen' },
  { k: 'ul', titel: 'Unüberwachtes Lernen', farbe: 'var(--kg-gruen)', bekommt: 'nur die Daten, sonst nichts', ziel: 'Gruppen und Auffälligkeiten finden' },
]
const UL_PUNKTE = [[16, 20], [24, 14], [22, 28], [12, 30], [62, 18], [70, 26], [58, 30], [66, 12], [40, 58], [48, 64], [34, 66], [44, 72]]
const GRUPPE = (i) => (i < 4 ? 0 : i < 8 ? 1 : 2)
const GFARBEN = ['#2f80ed', '#e5484d', '#f5a524']
</script>

<template>
  <div class="kgl">
    <article v-for="a in ARTEN" :key="a.k" class="kgl-karte" :style="{ '--f': a.farbe }">
      <svg viewBox="0 0 180 96" aria-hidden="true">
        <template v-if="a.k === 'rl'">
          <!-- Agent probiert, Umgebung belohnt -->
          <rect x="10" y="30" width="44" height="44" rx="10" fill="var(--kg-orange)" />
          <circle cx="25" cy="48" r="4" fill="#fff" /><circle cx="39" cy="48" r="4" fill="#fff" />
          <path d="M24,60 Q32,66 40,60" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" />
          <path d="M62,40 C90,18 110,18 128,34" class="kgl-pf" /><text x="96" y="20" text-anchor="middle" class="kgl-mini">Aktion</text>
          <path d="M128,66 C110,84 90,84 62,64" class="kgl-pf" />
          <circle cx="150" cy="50" r="22" fill="#ffd84d" stroke="#d99a00" stroke-width="3" />
          <text x="150" y="58" text-anchor="middle" class="kgl-muenze">+1</text>
          <text x="96" y="94" text-anchor="middle" class="kgl-mini">Belohnung</text>
        </template>
        <template v-else-if="a.k === 'sl'">
          <!-- Beispiele mit Etikett -->
          <g v-for="(b, i) in [{ x: 8, f: '#e5484d', t: 'Apfel' }, { x: 66, f: '#9bd04a', t: 'Birne' }, { x: 124, f: '#e5484d', t: 'Apfel' }]" :key="i" :transform="`translate(${b.x},10)`">
            <rect width="48" height="48" rx="8" class="kgl-blatt" />
            <circle v-if="b.t === 'Apfel'" cx="24" cy="26" r="13" :fill="b.f" />
            <path v-else d="M24,12 C30,12 30,22 33,28 C37,36 32,42 24,42 C16,42 11,36 15,28 C18,22 18,12 24,12 z" :fill="b.f" />
            <path d="M24,13 q2,-6 7,-7" stroke="#6b4423" stroke-width="2" fill="none" />
            <path d="M4,54 h40 l6,8 l-6,8 h-40 z" fill="var(--kg-blau)" />
            <text x="24" y="67" text-anchor="middle" class="kgl-etikett">{{ b.t }}</text>
          </g>
        </template>
        <template v-else>
          <!-- Punkte ohne Beschriftung, die sich zu Gruppen ordnen -->
          <g transform="translate(0,10) scale(0.92)">
            <circle v-for="(p, i) in UL_PUNKTE" :key="'a' + i" :cx="p[0]" :cy="p[1]" r="4" class="kgl-grau" />
          </g>
          <path d="M76,46 H96" class="kgl-pf" /><path d="M94,41 L100,46 L94,51" class="kgl-pf" style="stroke-dasharray:none" />
          <g transform="translate(104,8)">
            <circle v-for="g in [[18, 24], [64, 20], [42, 64]]" :key="g.join()" :cx="g[0]" :cy="g[1]" r="17" class="kgl-wolke" />
            <circle v-for="(p, i) in UL_PUNKTE" :key="'b' + i" :cx="p[0]" :cy="p[1]" r="4" :fill="GFARBEN[GRUPPE(i)]" />
          </g>
        </template>
      </svg>
      <h4>{{ a.titel }}</h4>
      <p><span class="kgl-k">Bekommt:</span> {{ a.bekommt }}</p>
      <p><span class="kgl-k">Ziel:</span> {{ a.ziel }}</p>
    </article>
  </div>
</template>

<style>
.kgl { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; }
.kgl-karte { background: var(--vp-c-bg); border: 1.5px solid var(--vp-c-divider); border-top: 5px solid var(--f); border-radius: 12px; padding: 12px 12px 10px; }
.kgl-karte svg { margin: 0 auto 6px; max-width: 200px !important; }
.kgl-karte h4 { margin: 4px 0 6px !important; font-size: 15.5px; color: var(--f); }
.kgl-karte p { margin: 2px 0 !important; font-size: 13.5px; line-height: 1.4; }
.kgl-k { font-weight: 700; color: var(--vp-c-text-2); }
.kgl-pf { stroke: var(--vp-c-text-2); stroke-width: 2.5; fill: none; stroke-dasharray: 5 4; }
.kgl-mini { font-size: 11px; fill: var(--vp-c-text-2) !important; font-weight: 600; }
.kgl-muenze { font-size: 16px; font-weight: 800; fill: #7a5200 !important; }
.kgl-blatt { fill: var(--vp-c-bg-soft); stroke: var(--vp-c-text-3); stroke-width: 1.3; }
.kgl-etikett { font-size: 10.5px; font-weight: 700; fill: #fff !important; }
.kgl-grau { fill: var(--vp-c-text-3); }
.kgl-wolke { fill: color-mix(in srgb, var(--kg-gruen) 16%, transparent); stroke: var(--kg-gruen); stroke-dasharray: 3 3; }
</style>
