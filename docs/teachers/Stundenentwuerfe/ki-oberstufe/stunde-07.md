---
title: "KI Oberstufe · Stunde 7 · Was verschiebt der Bias?"
aside: false
---
# Stunde 7 · Was verschiebt der Bias?

**Ziel** · Die Lernenden können zwischen binärer und bipolarer Codierung übersetzen und den Nullfall unterscheiden.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Wir sind der Lernalgorithmus](./stunde-06).

**Vorbereitung** · Zwei Spalten für Tinfo und Lab vorbereiten.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-07) · [Lab 1.4](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/rosenblatt/) · [Lab 1.5](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/bias/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [AB03 · Zwei Darstellungen, ein Prinzip](/ab/informatik/oberstufe/AB03.pdf) ([Lösung](/ab/informatik/oberstufe/AB03_Loesung.pdf))

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Kann ein Neuron ohne Bias für den Nullvektor einen positiven Messwert liefern? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Vergleiche die Modelle im Lab und bei Tinfo. Übersetze das binäre ODER mit Gewichten (1,1) und Schwelle 0,5 in eine bipolare Eingabe. Prüfe alle vier Zeilen auf AB 3. | Tandem |
| 22–32 | Auswertung | Vergleicht anschließend Schwelle 1 mit 0,5. Trennt einen Grenzfall vom falschen Vorzeichen. Prüft an Rosenblatts Versprechen, welche Daten eine erfolgreiche Trennung voraussetzt. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Was bedeutet genau null in den beiden Systemen? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Bei gleicher Codierung gilt b = −s. Für x = 2e−1 ergibt der doppelte Abstand z = Σwᵢxᵢ + Σwᵢ − 2s. Bei ODER ist b = 1. Tinfo gibt bei Gleichheit 0 aus. Im Lab-Training ist null für beide Zielvorzeichen ein Fehler.

**Stolperstelle** · „Einfach b = −s einsetzen.“ Erst prüfen, ob sich auch die Eingabecodierung ändert.

**Einzelcheck** · Bei Tinfo feuert es an der Schwelle nicht. Bei Lab-Ziel ±1 muss bei null korrigiert werden.

## Differenzierung

- **Hilfsimpuls** · Setze eᵢ = (xᵢ+1)/2 in die binäre Summe ein. Multipliziere erst danach mit zwei.
- **Bei Zeitdruck** · Historischen Rückblick ins Selbststudium geben. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Welche Gerade erhältst du bei b = 0 und w = (1,2)? **Erwartung** · x₂ = −x₁/2 geht durch den Ursprung.
- **Vertiefung · 8–15 Minuten** · Finde für ODER mit festen Gewichten (1,1) alle binären Schwellen und die entsprechenden bipolaren Biaswerte ohne Gleichstand.

**Lösung zur Vertiefung** · Binär 0 ≤ s < 1. Für dieselben Gewichte bipolar gilt b = 2 − 2s. Ohne Gleichstand muss 0 < b < 2 gelten, also auch s > 0.

[← Stunde 6](./stunde-06) · [Übersicht](./index) · [Stunde 8 →](./stunde-08)
