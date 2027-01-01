---
title: "KI Oberstufe · Stunde 8 · Logik aus Gewichten"
aside: false
---
# Stunde 8 · Logik aus Gewichten

**Ziel** · Die Lernenden können Schwellenneuronen für Wahrheitstabellen konstruieren.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Was verschiebt der Bias?](./stunde-07).

**Vorbereitung** · Vier Eingabepaare vorgeben. Die Tinfo-Tabelle mit fertigen Gewichten erst nach dem eigenen Entwurf zeigen.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-08) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [Schaltungen](/ab/informatik/AB_NeuronaleNetze.pdf) · [AB04 · Das Neuron als Schalter](/ab/informatik/oberstufe/AB04.pdf) ([Lösung](/ab/informatik/oberstufe/AB04_Loesung.pdf))

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Kann ein negatives Gewicht aus einem Eingang ein Verbot machen? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Konstruiere mit 0 und 1 die Funktionen UND, ODER, NICHT und NAND. Nutze die strikte Schwelle. Teste alle Zeilen vor dem Vergleich mit der Tinfo-Simulation. | Tandem |
| 22–32 | Auswertung | Tauscht verdeckte Regelsätze aus. Rekonstruiert die Funktion eines anderen Teams aus Gewichten und Schwelle. Prüft besonders die Eingabe (0,0). | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Warum kann s = 1 bei Gewichten (1,1) UND darstellen? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Bei Gewichten (1,1) liefert s = 1,5 UND, s = 0,5 ODER. NICHT verwendet −1 und −0,5. NAND nutzt (−1,−1) und −1,5. In der Reihenfolge 00, 01, 10, 11 liefert NAND 1,1,1,0.

**Stolperstelle** · „Negative Gewichte bedeuten negative Ausgaben.“ Entscheidungsstufe und Summe trennen.

**Einzelcheck** · Nur 11 ergibt eine Summe größer als 1.

## Differenzierung

- **Hilfsimpuls** · Schreibe zuerst alle Summen auf. Die Schwelle muss die beiden Ausgabeklassen trennen.
- **Bei Zeitdruck** · NAND gemeinsam lösen und NICHT als Übung aufgeben. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Baue „erster Eingang an, zweiter aus“. **Erwartung** · (1,−1) und s = 0,5 treffen nur 10.
- **Vertiefung · 8–15 Minuten** · Charakterisiere sämtliche reellen Parameter für UND bei strikter Schwelle.

**Lösung zur Vertiefung** · Die ersten drei Zeilen erzwingen max(0,w₁,w₂) ≤ s, die letzte s < w₁ + w₂. Zusammen sind die Bedingungen notwendig und hinreichend.

[← Stunde 7](./stunde-07) · [Übersicht](./index) · [Stunde 9 →](./stunde-09)
