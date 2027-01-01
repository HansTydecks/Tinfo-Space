---
title: "KI Oberstufe · Stunde 13 · Bergab zum Minimum"
aside: false
---
# Stunde 13 · Bergab zum Minimum

**Ziel** · Die Lernenden können einen LMS-Schritt durchführen und die Rolle der Lernrate untersuchen.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Wie weit daneben?](./stunde-12).

**Vorbereitung** · Fehlerkurve aus Stunde 12 sichtbar lassen. Teil A von AB 8 abschließen.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-13) · [Lab 1.10](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/gradient/) · [AB08 · Vom Fehler zum Lernschritt](/ab/informatik/oberstufe/AB08.pdf) ([Lösung](/ab/informatik/oberstufe/AB08_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-gradient/)

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Kann ein Schritt in die richtige Richtung den Fehler vergrößern? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Nutze ŷ = 2w ohne Bias, Ziel 1 und Start w = 0. Berechne unabhängig je einen Schritt mit α = 0,1 und 0,6. Vergleiche dann im Lab die Richtung des Gradienten mit der Bewegungsrichtung. | Tandem |
| 22–32 | Auswertung | Stellt die beiden neuen Punkte auf der Fehlerkurve dar. Erklärt, warum die Perzeptronregel bei richtigem Vorzeichen aufhören kann, LMS aber weiter anpasst. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Wann ändert LMS ein Gewicht trotz richtiger Klasse? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Bei α = 0,1 wird w′ = 0,2 und E′ = 0,36. Bei 0,6 wird w′ = 1,2 und E′ = 1,96. Der Gradient zeigt zum stärksten lokalen Anstieg. Für kleine Schritte geht es entgegengesetzt bergab.

**Stolperstelle** · „Größer lernt schneller.“ Den Fehler nach dem Schritt ausrechnen lassen.

**Einzelcheck** · Bei verbleibender Abweichung und aktivem Eingang trotz richtigem Vorzeichen.

## Differenzierung

- **Hilfsimpuls** · Verwende w′ = w + α·x·(y − ŷ). Der Faktor zwei der Ableitung ist hier in α enthalten.
- **Bei Zeitdruck** · Die zweite Lernrate im Plenum rechnen. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Welche Lernrate landet in einem Schritt am Minimum? **Erwartung** · α = 0,25 ergibt w′ = 0,5.
- **Vertiefung · 8–15 Minuten** · Leite für wiederholtes Training an diesem Beispiel das Intervall der Lernraten her, für das jeder Startwert konvergiert.

**Lösung zur Vertiefung** · w′ − 0,5 = (1 − 4α)(w − 0,5). Der Betrag des Faktors muss kleiner als 1 sein, also 0 < α < 0,5. Bei 0,5 pendelt ein Start außerhalb des Minimums.

[← Stunde 12](./stunde-12) · [Übersicht](./index) · [Stunde 14 →](./stunde-14)
