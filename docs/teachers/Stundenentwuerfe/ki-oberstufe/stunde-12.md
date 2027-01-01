---
title: "KI Oberstufe · Stunde 12 · Wie weit daneben?"
aside: false
---
# Stunde 12 · Wie weit daneben?

**Ziel** · Die Lernenden können Klassenfehler von quadratischem Fehler unterscheiden.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Ziffern im Test](./stunde-11).

**Vorbereitung** · Karopapier und Taschenrechner bereitlegen. Nur Teil A von AB 8 beginnen.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-12) · [Lab 1.9](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/error/) · [AB08 · Vom Fehler zum Lernschritt](/ab/informatik/oberstufe/AB08.pdf) ([Lösung](/ab/informatik/oberstufe/AB08_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-error/)

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Sind zwei positive Messwerte für dasselbe positive Ziel gleich gut? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Setze y = 1 und vergleiche Vorhersagen 0,2 und 1,3. Berechne die quadratischen Fehler. Öffne die Fehlerkurve im Lab. Untersuche das lineare Modell ŷ = 2w für w = 0, 0,5 und 1. | Tandem |
| 22–32 | Auswertung | Zeichnet die Fehlerkurve und begründet die Lage des Minimums. Vergleicht mit der reinen Vorzeichenentscheidung. Zeigt am Lab die zusätzliche Richtung eines zweiten Gewichts. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Warum kann ein korrekt klassifizierter Fall trotzdem großen quadratischen Fehler haben? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Die Vorzeichen stimmen beide. Die Fehler sind 0,64 und 0,09. E(w) = (1 − 2w)² liefert 1, 0, 1. Das Minimum liegt bei w = 0,5.

**Stolperstelle** · „Die Differenzen heben sich auf.“ Fehler +1 und −1 quadrieren lassen.

**Einzelcheck** · Auch ein großer positiver Wert kann weit vom Ziel +1 entfernt sein.

## Differenzierung

- **Hilfsimpuls** · Bilde erst die Differenz, dann das Quadrat. Hier wird der stetige Messwert bewertet.
- **Bei Zeitdruck** · Zweiten Regler nur demonstrieren. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Vergleiche bei Fehlern 1 und 3 den mittleren absoluten und mittleren quadratischen Fehler. **Erwartung** · MAE = 2, MSE = 5. Die Maße haben unterschiedliche Einheiten.
- **Vertiefung · 8–15 Minuten** · Für das Modell ŷ = w mit Zielwerten 0, 0 und 9 vergleiche w = 0 und w = 3 mit beiden Maßen.

**Lösung zur Vertiefung** · Bei 0 gelten MAE 3 und MSE 27, bei 3 gelten MAE 4 und MSE 18. Große Abstände beeinflussen das Quadrat stärker.

[← Stunde 11](./stunde-11) · [Übersicht](./index) · [Stunde 13 →](./stunde-13)
