#!/usr/bin/env node
/**
 * build-arbeitsblaetter.mjs
 *
 * Sammelt die Arbeitsblätter (AB) zu den Seiten der Website ein und erzeugt die Übersichtsseite.
 *
 *   node scripts/build-arbeitsblaetter.mjs            PDFs kopieren + Übersicht schreiben
 *   node scripts/build-arbeitsblaetter.mjs --render   vorher alle HTML-Quellen neu rendern
 *
 * Quelle der Wahrheit ist arbeitsblaetter/seiten.json (eine Zeile pro Website-Seite, in Sidebar-Reihenfolge):
 *   fach, gruppe, stufe, titel   → Anzeige auf der Übersichtsseite
 *   seite                        → Link auf die Website-Seite
 *   ordner, datei                → arbeitsblaetter/<ordner>/<datei>.html (Quelle) und .pdf / _Musterloesung.pdf
 *   pdf                          → öffentlicher Pfad unter docs/public (z. B. /ab/informatik/AB_Binaerzahlen.pdf)
 *
 * Die HTML-Quellen werden mit dem Skill „arbeitsblatt“ (scripts/render.cjs) in PDFs umgewandelt.
 * Für --render den Pfad zu render.cjs in ARBEITSBLATT_RENDER angeben, falls er nicht automatisch gefunden wird.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const seiten = JSON.parse(fs.readFileSync(path.join(root, 'arbeitsblaetter/seiten.json'), 'utf8'));
const publicDir = path.join(root, 'docs/public');
const seiteMd = path.join(root, 'docs/arbeitsblaetter/index.md');

// ---------------------------------------------------------------- optional: neu rendern
function findeRenderer() {
  if (process.env.ARBEITSBLATT_RENDER) return process.env.ARBEITSBLATT_RENDER;
  const suche = (dir, tiefe) => {
    if (tiefe < 0 || !fs.existsSync(dir)) return null;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      const p = path.join(dir, e.name);
      const kandidat = path.join(p, 'scripts', 'render.cjs');
      if (e.name === 'arbeitsblatt' && fs.existsSync(kandidat)) return kandidat;
      const tiefer = suche(p, tiefe - 1);
      if (tiefer) return tiefer;
    }
    return null;
  };
  return suche(path.join(os.homedir(), '.claude'), 7);
}

if (process.argv.includes('--render')) {
  const renderer = findeRenderer();
  if (!renderer) {
    console.error('render.cjs des Skills „arbeitsblatt“ nicht gefunden. Pfad in ARBEITSBLATT_RENDER setzen.');
    process.exit(1);
  }
  for (const s of seiten) {
    const html = path.join(root, s.ordner, s.datei + '.html');
    if (!fs.existsSync(html)) continue;
    console.log('Rendere ' + path.relative(root, html));
    try {
      execFileSync('node', [renderer, html, '--keine-vorschau'], { stdio: 'inherit' });
    } catch {
      console.warn('  ! Render-Meldungen prüfen: ' + s.datei);
    }
  }
}

// ---------------------------------------------------------------- PDFs kopieren
const fehlend = [];
const vorhanden = new Set();
for (const s of seiten) {
  const quelle = path.join(root, s.ordner, s.datei);
  const ziel = path.join(publicDir, s.pdf.replace(/\.pdf$/, ''));
  if (!fs.existsSync(quelle + '.pdf')) {
    // Frischer Checkout: die gerenderten PDFs liegen nur unter docs/public (Quell-PDFs sind in .gitignore)
    if (fs.existsSync(ziel + '.pdf')) vorhanden.add(s.datei); else fehlend.push(s);
    continue;
  }
  fs.mkdirSync(path.dirname(ziel), { recursive: true });
  fs.copyFileSync(quelle + '.pdf', ziel + '.pdf');
  if (fs.existsSync(quelle + '_Musterloesung.pdf')) fs.copyFileSync(quelle + '_Musterloesung.pdf', ziel + '_Musterloesung.pdf');
  vorhanden.add(s.datei);
}

// ---------------------------------------------------------------- Übersichtsseite schreiben
const fachTitel = { Informatik: 'Informatik', Englisch: 'Englisch', DaZ: 'Deutsch als Zweitsprache' };
const esc = (t) => t.replace(/\|/g, '\\|');
const link = (url) => url.replace(/ /g, '%20');

let md = `---
title: "Arbeitsblätter"
description: "Alle Arbeitsblätter zu den Seiten von Tinfo.Space: Zusammenfassung und Übungen als PDF zum Ausdrucken, jeweils mit Musterlösung."
outline: [2, 3]
---

<!-- Diese Seite wird von scripts/build-arbeitsblaetter.mjs erzeugt. Änderungen bitte in arbeitsblaetter/seiten.json vornehmen. -->

# Arbeitsblätter

Zu jeder fertigen Seite dieser Website gibt es ein **Arbeitsblatt**: meist zwei Seiten A4 mit einer Zusammenfassung zum Ausfüllen
und Übungen vom Wiederholen bis zum Weiterdenken. Die Blätter sind für den **Farbdruck** gestaltet, bleiben aber auch in Schwarz-Weiß lesbar.
Zu jedem Blatt gibt es eine **Musterlösung** im gleichen Layout.

::: tip So nutzt du die Arbeitsblätter
Lies zuerst die passende Seite auf der Website (Link in der ersten Spalte), dann bearbeite das Arbeitsblatt.
Kontrolliere deine Antworten am Ende mit der Musterlösung.
:::

`;

for (const fach of Object.keys(fachTitel)) {
  const ausFach = seiten.filter((s) => s.fach === fach && vorhanden.has(s.datei));
  if (!ausFach.length) continue;
  md += `## ${fachTitel[fach]}\n\n`;
  const gruppen = [...new Set(ausFach.map((s) => s.gruppe))];
  for (const g of gruppen) {
    md += `### ${g}\n\n| Thema | Stufe | Arbeitsblatt | Musterlösung |\n|---|---|---|---|\n`;
    for (const s of ausFach.filter((x) => x.gruppe === g)) {
      const loes = s.pdf.replace(/\.pdf$/, '_Musterloesung.pdf');
      md += `| [${esc(s.titel)}](${link(s.seite)}) | ${s.stufe} | [📄 PDF](${s.pdf}){target="_blank"} | [✅ PDF](${loes}){target="_blank"} |\n`;
    }
    md += '\n';
  }
}

fs.mkdirSync(path.dirname(seiteMd), { recursive: true });
fs.writeFileSync(seiteMd, md);
console.log(`Übersicht geschrieben: ${path.relative(root, seiteMd)} (${vorhanden.size} von ${seiten.length} Arbeitsblättern)`);
if (fehlend.length) console.log(`Noch ohne PDF (${fehlend.length}): ${fehlend.map((s) => s.datei).join(', ')}`);
