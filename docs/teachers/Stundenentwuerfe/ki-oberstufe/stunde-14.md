---
title: "KI Oberstufe · Stunde 14 · Drei Neuronen für XOR"
aside: false
---
# Stunde 14 · Drei Neuronen für XOR

**Ziel** · Die Lernenden können ein Netz aus Teilentscheidungen konstruieren und vollständig testen.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Bergab zum Minimum](./stunde-13).

**Vorbereitung** · Vier Eingabezeilen und leere Kreise für drei Neuronen zeichnen. AB 6 vor Lab 1.11 bearbeiten.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-14) · [Lab 1.11](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/activation/) · [AB06 · Wir bauen ein Netz](/ab/informatik/oberstufe/AB06.pdf) ([Lösung](/ab/informatik/oberstufe/AB06_Loesung.pdf))

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Wie lässt sich „genau einer“ durch zwei einfachere Aussagen ausdrücken? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Lasst die Lab-Lösung zunächst geschlossen. Formuliert „mindestens einer“ und „nicht beide“ als Gatter. Zeichnet zwei verborgene Neuronen und einen Ausgang mit Gewichten und Schwellen. Prüft jede Eingabe. Nutzt dafür AB 6. | Tandem |
| 22–32 | Auswertung | Vergleicht eure vier Zeilen mit der Animation in 1.11. Erklärt, wie sich die vier Punkte im Raum der versteckten Ausgaben verteilen. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Welche früher getrennten Eingaben landen jetzt am selben positiven Punkt? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Für ODER gelten (1,1) und 0,5, für NAND (−1,−1) und −1,5. UND am Ausgang nutzt (1,1) und 1,5. Verborgene Paare sind 01,11,11,10 und die Ausgaben 0,1,1,0.

**Stolperstelle** · „Zwei Geraden addieren genügt.“ Ausgaben vor und nach der Aktivierung vergleichen.

**Einzelcheck** · 01 und 10 ergeben beide das verborgene Paar 11.

## Differenzierung

- **Hilfsimpuls** · Schreibe h₁ und h₂ als eigene Spalten. Erst diese beiden Werte erreichen den Ausgang.
- **Bei Zeitdruck** · Die erste versteckte Funktion vorgeben. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Was passiert, wenn der Ausgang ODER statt UND verwendet? **Erwartung** · Alle vier Fälle ergeben 1.
- **Vertiefung · 8–15 Minuten** · Konstruiere eine zweite Lösung, die zwei einseitige Unterschiede erkennt. Gib alle Parameter an.

**Lösung zur Vertiefung** · Die verborgenen Neuronen mit (1,−1) und (−1,1) bei s = 0,5 erkennen 10 und 01. ODER mit (1,1), s = 0,5 verbindet sie.

[← Stunde 13](./stunde-13) · [Übersicht](./index) · [Stunde 15 →](./stunde-15)
