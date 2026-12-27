<script setup>
// Maschinelles Lernen in zwei Phasen: Training (Daten → Lernverfahren → Modell) und Anwenden (neue Daten → Modell → Vorhersage)
</script>

<template>
  <svg viewBox="0 0 760 270" role="img" aria-label="Trainingsdaten gehen in ein Lernverfahren, das ein Modell erzeugt. Neue Daten gehen in das Modell, das eine Vorhersage liefert.">
    <defs>
      <marker id="kgp-spitze" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" class="kgp-spitze" />
      </marker>
    </defs>

    <!-- Phasen -->
    <text x="10" y="16" class="kgp-phase" style="fill: var(--kg-orange)">① TRAINIEREN</text>
    <text x="190" y="262" class="kgp-phase" style="fill: var(--kg-gruen)">② ANWENDEN</text>

    <!-- 1 Trainingsdaten -->
    <g transform="translate(10,28)">
      <rect width="130" height="104" rx="12" class="karte" />
      <g transform="translate(30,14)">
        <rect x="10" y="0" width="56" height="38" rx="6" class="kgp-blatt" />
        <rect x="5" y="6" width="56" height="38" rx="6" class="kgp-blatt" />
        <rect x="0" y="12" width="56" height="38" rx="6" class="kgp-blatt" />
        <circle cx="16" cy="31" r="9" fill="#e5484d" />
        <path d="M16,22 q2,-5 6,-6" stroke="#6b4423" stroke-width="2" fill="none" />
        <rect x="30" y="25" width="20" height="5" rx="2.5" fill="var(--kg-orange)" />
        <rect x="30" y="34" width="14" height="4" rx="2" class="kgp-strich" />
      </g>
      <text x="65" y="84" text-anchor="middle" class="kgp-name">Trainingsdaten</text>
      <text x="65" y="98" text-anchor="middle" class="kgp-klein t2">viele Beispiele</text>
    </g>

    <path d="M146,80 H184" class="pfeil kgp-fluss" marker-end="url(#kgp-spitze)" />

    <!-- 2 Lernverfahren -->
    <g transform="translate(190,28)">
      <rect width="130" height="104" rx="12" class="karte" />
      <g transform="translate(65,40)">
        <circle r="20" fill="none" stroke="var(--kg-orange)" stroke-width="10" stroke-dasharray="7.85 7.85" />
        <circle r="15" fill="var(--kg-orange)" />
        <circle r="6" class="kgp-loch" />
      </g>
      <text x="65" y="84" text-anchor="middle" class="kgp-name">Lernverfahren</text>
      <text x="65" y="98" text-anchor="middle" class="kgp-klein t2">sucht Muster</text>
    </g>

    <path d="M326,80 H364" class="pfeil kgp-fluss" marker-end="url(#kgp-spitze)" />

    <!-- 3 Modell -->
    <g transform="translate(370,28)">
      <rect width="130" height="104" rx="12" class="kgp-modell" />
      <g transform="translate(35,14)" class="kgp-netz">
        <line x1="0" y1="10" x2="30" y2="0" /><line x1="0" y1="10" x2="30" y2="25" /><line x1="0" y1="10" x2="30" y2="50" />
        <line x1="0" y1="40" x2="30" y2="0" /><line x1="0" y1="40" x2="30" y2="25" /><line x1="0" y1="40" x2="30" y2="50" />
        <line x1="30" y1="0" x2="60" y2="25" /><line x1="30" y1="25" x2="60" y2="25" /><line x1="30" y1="50" x2="60" y2="25" />
        <circle cx="0" cy="10" r="6" /><circle cx="0" cy="40" r="6" />
        <circle cx="30" cy="0" r="6" /><circle cx="30" cy="25" r="6" /><circle cx="30" cy="50" r="6" />
        <circle cx="60" cy="25" r="6" />
      </g>
      <text x="65" y="84" text-anchor="middle" class="kgp-name">Modell</text>
      <text x="65" y="98" text-anchor="middle" class="kgp-klein t2">das Gelernte</text>
    </g>

    <!-- 4 Neue Daten -->
    <g transform="translate(190,150)">
      <rect width="130" height="90" rx="12" class="karte" />
      <g transform="translate(37,10)">
        <rect width="56" height="40" rx="6" class="kgp-blatt" />
        <circle cx="17" cy="20" r="9" fill="#f5c518" />
        <path d="M17,11 q2,-5 6,-6" stroke="#6b4423" stroke-width="2" fill="none" />
        <text x="41" y="27" text-anchor="middle" class="kgp-frage">?</text>
      </g>
      <text x="65" y="68" text-anchor="middle" class="kgp-name">neue Daten</text>
      <text x="65" y="82" text-anchor="middle" class="kgp-klein t2">noch nie gesehen</text>
    </g>

    <path d="M326,195 H435 V138" class="pfeil kgp-fluss" marker-end="url(#kgp-spitze)" />
    <path d="M506,80 H625 V144" class="pfeil kgp-fluss" marker-end="url(#kgp-spitze)" />

    <!-- 5 Vorhersage -->
    <g transform="translate(550,150)">
      <path d="M12,0 H138 a12,12 0 0 1 12,12 V66 a12,12 0 0 1 -12,12 H40 L22,92 L26,78 H12 a12,12 0 0 1 -12,-12 V12 a12,12 0 0 1 12,-12 z" class="kgp-blase" />
      <text x="75" y="34" text-anchor="middle" class="kgp-name">„Apfel“</text>
      <text x="75" y="56" text-anchor="middle" class="kgp-klein t2">Sicherheit: 92 %</text>
    </g>
    <text x="700" y="252" text-anchor="end" class="kgp-klein t2">Vorhersage / Entscheidung</text>
  </svg>
</template>

<style>
.kgp-phase { font-size: 12.5px; font-weight: 800; letter-spacing: 0.08em; }
.kgp-name { font-size: 15px; font-weight: 700; }
.kgp-klein { font-size: 12px; }
.kgp-frage { font-size: 22px; font-weight: 800; fill: var(--kg-blau) !important; }
.kgp-blatt { fill: var(--vp-c-bg-soft); stroke: var(--vp-c-text-3); stroke-width: 1.3; }
.kgp-strich { fill: var(--vp-c-text-3); }
.kgp-loch { fill: var(--kg-flaeche); }
.kgp-spitze { fill: var(--vp-c-text-2); }
.kgp-modell { fill: color-mix(in srgb, var(--kg-blau) 12%, var(--kg-flaeche)); stroke: var(--kg-blau); stroke-width: 2.5; }
.kgp-netz line { stroke: var(--kg-blau); stroke-width: 1.5; opacity: 0.55; }
.kgp-netz circle { fill: var(--kg-blau); }
.kgp-blase { fill: color-mix(in srgb, var(--kg-gruen) 14%, var(--kg-flaeche)); stroke: var(--kg-gruen); stroke-width: 2.5; }
.kgp-fluss { stroke-dasharray: 6 5; animation: kgp-fliessen 1.2s linear infinite; }
@keyframes kgp-fliessen { to { stroke-dashoffset: -11; } }
</style>
