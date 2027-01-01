---
title: "KI Oberstufe · 15 · Wie lernt eine verborgene Schicht?"
---
# 15 · Wie lernt eine verborgene Schicht?

> Welche Rückmeldung bekommt ein verborgenes Neuron, wenn nur das Endergebnis bekannt ist?

**Dein Ziel** · Du kannst eine Vorwärtsrechnung ausführen und die Rückgabe von Fehlerinformation erklären.

## Vom Messwert zur Aktivierung

Jedes Neuron bildet eine gewichtete Summe samt Bias. Die **Aktivierungsfunktion** bestimmt, was es weitergibt. Eine harte Schwelle erzeugt zwei Werte. ReLU gibt für negative Summen null und sonst die Summe selbst aus. Die Sigmoidfunktion bildet die Summe glatt auf Werte zwischen null und eins ab. So kann man bei einem mehrschichtigen Netz verfolgen, wie kleine Gewichtsänderungen den Fehler beeinflussen.

## Dein Versuch

Berechne für x = (2,1) die Werte h₁ = ReLU(x₁ − x₂), h₂ = ReLU(x₂ − 2) und ŷ = 2h₁ − h₂ + 1. Vergleiche mit Ziel 2. Verwende E = ½(ŷ − 2)². Zeichne einen Vorwärtspfeil für Werte und einen Rückwärtspfeil für Ableitungen.

[Lab 1.11](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/activation/) · [Lab 1.12](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/scale/) · [AB07 · Vorwärts durch das Netz](/ab/informatik/oberstufe/AB07.pdf) · [AB08 · Vom Fehler zum Lernschritt](/ab/informatik/oberstufe/AB08.pdf)

::: details Ein Tipp für den nächsten Schritt
ReLU lässt positive Werte durch und setzt negative auf null. Speichere die Summen vor der Aktivierung.
:::

## Vergleichen und erklären

Untersucht im Lab Sprungfunktion, Sigmoid und ReLU. Erklärt, was ohne nichtlineare Zwischenschicht verloren geht. Unterscheidet Berechnung der Gradienten und Aktualisierung der Gewichte.

::: details Kontrolle nach dem Versuch
h₁ = 1, h₂ = 0, ŷ = 3. Bei E = ½(ŷ − y)² gilt E = 0,5. Backpropagation verknüpft lokale Ableitungen vom Ausgang zurück. Der Optimierer nutzt diese Gradienten. Die Sprungfunktion ist fast überall flach.
:::

## Weiterdenken

Ersetze das erste Gewicht von x₁ durch u = 1. Berechne mit der Kettenregel einen Schritt nur für u bei Lernrate 0,05. Zeige zusätzlich, was zwei affine Schichten ohne Aktivierung ergeben.

::: details Lösungsweg prüfen
∂E/∂u = (3−2)·2·1·2 = 4. Neu u = 0,8, h₁ = 0,6, ŷ = 2,2, E = 0,02. B(Ax+a)+b = BAx + (Ba+b) ist wieder affin.
:::

**Ohne Hilfe** · Warum braucht das XOR-Netz eine Nichtlinearität zwischen den Schichten?

::: details Kurzcheck
Ohne sie bliebe vor der letzten Schwelle nur eine affine Abbildung.
:::

[← Stunde 14](./stunde-14) · [Übersicht](./index) · [Stunde 16 →](./stunde-16)
