---
title: "KI Oberstufe · Stunde 15 · Wie lernt eine verborgene Schicht?"
aside: false
---
# Stunde 15 · Wie lernt eine verborgene Schicht?

**Ziel** · Die Lernenden können eine Vorwärtsrechnung ausführen und die Rückgabe von Fehlerinformation erklären.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Drei Neuronen für XOR](./stunde-14).

**Vorbereitung** · Vorzeichen und ReLU an der Tafel wiederholen. AB 8 Teil B für den Versuch. AB 7 für eine anschließende selbstständige Übung.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-15) · [Lab 1.11](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/activation/) · [Lab 1.12](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/scale/) · [AB07 · Vorwärts durch das Netz](/ab/informatik/oberstufe/AB07.pdf) ([Lösung](/ab/informatik/oberstufe/AB07_Loesung.pdf)) · [AB08 · Vom Fehler zum Lernschritt](/ab/informatik/oberstufe/AB08.pdf) ([Lösung](/ab/informatik/oberstufe/AB08_Loesung.pdf))

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Welche Rückmeldung bekommt ein verborgenes Neuron, wenn nur das Endergebnis bekannt ist? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Berechne für x = (2,1) die Werte h₁ = ReLU(x₁ − x₂), h₂ = ReLU(x₂ − 2) und ŷ = 2h₁ − h₂ + 1. Vergleiche mit Ziel 2. Verwende E = ½(ŷ − 2)². Zeichne einen Vorwärtspfeil für Werte und einen Rückwärtspfeil für Ableitungen. | Tandem |
| 22–32 | Auswertung | Untersucht im Lab Sprungfunktion, Sigmoid und ReLU. Erklärt, was ohne nichtlineare Zwischenschicht verloren geht. Unterscheidet Berechnung der Gradienten und Aktualisierung der Gewichte. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Warum braucht das XOR-Netz eine Nichtlinearität zwischen den Schichten? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

h₁ = 1, h₂ = 0, ŷ = 3. Bei E = ½(ŷ − y)² gilt E = 0,5. Backpropagation verknüpft lokale Ableitungen vom Ausgang zurück. Der Optimierer nutzt diese Gradienten. Die Sprungfunktion ist fast überall flach.

**Stolperstelle** · „Rückwärts fließt die richtige Antwort.“ Am Pfeil die Empfindlichkeit des Fehlers beschriften.

**Einzelcheck** · Ohne sie bliebe vor der letzten Schwelle nur eine affine Abbildung.

## Differenzierung

- **Hilfsimpuls** · ReLU lässt positive Werte durch und setzt negative auf null. Speichere die Summen vor der Aktivierung.
- **Bei Zeitdruck** · AB 7 Aufgabe 4 als Hausaufgabe. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Was ergeben ReLU und Sigmoid bei null? **Erwartung** · ReLU(0) = 0, Sigmoid(0) = 0,5. ReLU hat dort einen Knick.
- **Vertiefung · 8–15 Minuten** · Ersetze das erste Gewicht von x₁ durch u = 1. Berechne mit der Kettenregel einen Schritt nur für u bei Lernrate 0,05. Zeige zusätzlich, was zwei affine Schichten ohne Aktivierung ergeben.

**Lösung zur Vertiefung** · ∂E/∂u = (3−2)·2·1·2 = 4. Neu u = 0,8, h₁ = 0,6, ŷ = 2,2, E = 0,02. B(Ax+a)+b = BAx + (Ba+b) ist wieder affin.

[← Stunde 14](./stunde-14) · [Übersicht](./index) · [Stunde 16 →](./stunde-16)
