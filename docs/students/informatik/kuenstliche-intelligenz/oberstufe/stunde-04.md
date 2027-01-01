---
title: "KI Oberstufe · 4 · Wie viel zählt ein Schalter?"
---
# 4 · Wie viel zählt ein Schalter?

> Was passiert, wenn ein ausgeschalteter Schalter ein negatives Gewicht hat?

**Dein Ziel** · Du kannst eine gewichtete Summe samt Bias berechnen und Vorzeichen deuten.

## Vier Rechenschritte

1. Lies die Schalter als −1 oder +1.
2. Multipliziere jeden Wert mit seinem Reglerwert.
3. Addiere alle Produkte und den Bias. Ein Regler auf null schaltet den Einfluss eines Feldes aus.
4. Lies das Vorzeichen ab. Positiv steht für die eine Klasse, negativ für die andere. Bei null liegt das Muster auf der Grenze.

## Dein Versuch

Stelle in der virtuellen Maschine zuerst alle Regler auf null. Nutze für zwei Schalter +1 und −1, Gewichte 20 und −10 sowie Bias −5. Sage den Wert voraus. Prüfe ihn und kippe nur den zweiten Schalter. Bearbeite danach das Blatt zu gewichteten Summen.

[Lab 1.0](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/start/) · [Lab 1.1](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/machine/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [Gewichtete Summen](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-weighted-sum/) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf)

::: details Ein Tipp für den nächsten Schritt
Schreibe jeden Schalterwert mit Vorzeichen in Klammern.
:::

## Vergleichen und erklären

Vergleicht Rechenwege auf dem Blatt. Kennzeichnet Eingabe, Produkt, Summe und Entscheidung in vier Farben oder mit Symbolen.

::: details Kontrolle nach dem Versuch
Die Maschine bildet z = Σwᵢxᵢ + b. Hier gilt 20 + 10 − 5 = 25. Nach dem Kippen gilt 20 − 10 − 5 = 5. Der Messwert ist noch keine Wahrscheinlichkeit.
:::

## Weiterdenken

Begründe, wann ein gemeinsamer Faktor für alle Gewichte und den Bias die Entscheidungen erhält.

::: details Lösungsweg prüfen
Für c > 0 gilt z′ = cz mit gleichem Vorzeichen, auch null bleibt null. Negative Faktoren kehren Vorzeichen um, null löscht alle Unterschiede. Reglergrenzen beachten.
:::

**Ohne Hilfe** · Um wie viel ändert sich z beim Wechsel von −1 auf +1?

::: details Kurzcheck
Um 2w des gekippten Eingangs, einschließlich Vorzeichen.
:::

[← Stunde 3](./stunde-03) · [Übersicht](./index) · [Stunde 5 →](./stunde-05)
