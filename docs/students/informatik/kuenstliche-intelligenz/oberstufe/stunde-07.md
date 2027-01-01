---
title: "KI Oberstufe · 7 · Was verschiebt der Bias?"
---
# 7 · Was verschiebt der Bias?

> Kann ein Neuron ohne Bias für den Nullvektor einen positiven Messwert liefern?

**Dein Ziel** · Du kannst zwischen binärer und bipolarer Codierung übersetzen und den Nullfall unterscheiden.

## Zwei Schreibweisen

Bei Tinfo gilt e ∈ {0,1}. Die Ausgabe wird 1, wenn die gewichtete Summe **größer** als s ist. Im Lab schaltet x zwischen −1 und +1. Der Bias wird zum Messwert addiert und verschiebt die Grenze. Achtung beim Vergleich mit null. Bei einem Lab-Training mit Ziel −1 oder +1 zählt der Messwert null als Fehler.

## Dein Versuch

Vergleiche die Modelle im Lab und bei Tinfo. Übersetze das binäre ODER mit Gewichten (1,1) und Schwelle 0,5 in eine bipolare Eingabe. Prüfe alle vier Zeilen auf AB 3.

[Lab 1.4](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/rosenblatt/) · [Lab 1.5](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/bias/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [AB03 · Zwei Darstellungen, ein Prinzip](/ab/informatik/oberstufe/AB03.pdf)

::: details Ein Tipp für den nächsten Schritt
Setze eᵢ = (xᵢ+1)/2 in die binäre Summe ein. Multipliziere erst danach mit zwei.
:::

## Vergleichen und erklären

<KiGrafik art="neuron" />

Vergleicht anschließend Schwelle 1 mit 0,5. Trennt einen Grenzfall vom falschen Vorzeichen. Prüft an Rosenblatts Versprechen, welche Daten eine erfolgreiche Trennung voraussetzt.

::: details Kontrolle nach dem Versuch
Bei gleicher Codierung gilt b = −s. Für x = 2e−1 ergibt der doppelte Abstand z = Σwᵢxᵢ + Σwᵢ − 2s. Bei ODER ist b = 1. Tinfo gibt bei Gleichheit 0 aus. Im Lab-Training ist null für beide Zielvorzeichen ein Fehler.
:::

## Weiterdenken

Finde für ODER mit festen Gewichten (1,1) alle binären Schwellen und die entsprechenden bipolaren Biaswerte ohne Gleichstand.

::: details Lösungsweg prüfen
Binär 0 ≤ s < 1. Für dieselben Gewichte bipolar gilt b = 2 − 2s. Ohne Gleichstand muss 0 < b < 2 gelten, also auch s > 0.
:::

**Ohne Hilfe** · Was bedeutet genau null in den beiden Systemen?

::: details Kurzcheck
Bei Tinfo feuert es an der Schwelle nicht. Bei Lab-Ziel ±1 muss bei null korrigiert werden.
:::

[← Stunde 6](./stunde-06) · [Übersicht](./index) · [Stunde 8 →](./stunde-08)
