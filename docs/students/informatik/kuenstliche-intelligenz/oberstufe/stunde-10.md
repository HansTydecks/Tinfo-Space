---
title: "KI Oberstufe · 10 · Warum scheitert XOR?"
---
# 10 · Warum scheitert XOR?

> Zwei Wechselschalter steuern ein Licht. Es leuchtet genau dann, wenn einer an ist. Wo könnte die Gerade liegen?

**Dein Ziel** · Du kannst die Unmöglichkeit einer linearen Trennung mit Gegenargument und Rechnung belegen.

## Dein Versuch

Zeichne die vier binären Punkte und ihre Zielwerte. Versuche eine Trennung, dann beobachte im Lab zwei Trainingsdurchläufe. Übersetze jede Zeile in eine Ungleichung.

[Lab 1.7](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/xor/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [AB05 · Eine Gerade genügt nicht](/ab/informatik/oberstufe/AB05.pdf)

::: details Ein Tipp für den nächsten Schritt
Addiere die Bedingungen der beiden positiven Punkte. Vergleiche mit 00 und 11.
:::

## Vergleichen und erklären

Vergleicht „wir haben keine Lösung gefunden“ mit „es kann keine geben“. Entwickelt einen Widerspruch. Haltet die Idee für zwei Teilentscheidungen verdeckt für Stunde 14 fest.

::: details Kontrolle nach dem Versuch
00 verlangt s ≥ 0. Aus 10 und 01 folgt w₁ + w₂ > 2s ≥ s. 11 verlangt zugleich w₁ + w₂ ≤ s. Der Widerspruch gilt für alle reellen Gewichte.
:::

## Weiterdenken

Erweitere die Eingabe um e₁·e₂. Konstruiere damit ein einziges Neuron und erkläre, wo jetzt die Nichtlinearität steckt.

::: details Lösungsweg prüfen
(1,1,−2) mit s = 0,5 liefert die Summen 0,1,1,0. Die Multiplikation findet vor dem Neuron statt. Der ursprüngliche Beweis gilt weiter für die zwei unveränderten Merkmale.
:::

**Ohne Hilfe** · Warum beweist eine erfolglose Trainingsrunde noch keine Unmöglichkeit?

::: details Kurzcheck
Ein einzelner Versuch deckt nicht alle Parameter ab.
:::

[← Stunde 9](./stunde-09) · [Übersicht](./index) · [Stunde 11 →](./stunde-11)
