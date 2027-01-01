---
title: "KI Oberstufe · 12 · Wie weit daneben?"
---
# 12 · Wie weit daneben?

> Sind zwei positive Messwerte für dasselbe positive Ziel gleich gut?

**Dein Ziel** · Du kannst Klassenfehler von quadratischem Fehler unterscheiden.

## Was wird gemessen?

Bei einer Klassifikation zählt zunächst die Seite der Grenze. Für die nächsten Rechnungen betrachten wir die Zahl vor der Entscheidung. Die Abweichung vom Ziel wird quadriert. Das ergibt **E = (y − ŷ)²**. Der mittlere quadratische Fehler über viele Fälle heißt MSE.

## Dein Versuch

Setze y = 1 und vergleiche Vorhersagen 0,2 und 1,3. Berechne die quadratischen Fehler. Öffne die Fehlerkurve im Lab. Untersuche das lineare Modell ŷ = 2w für w = 0, 0,5 und 1.

[Lab 1.9](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/error/) · [AB08 · Vom Fehler zum Lernschritt](/ab/informatik/oberstufe/AB08.pdf)

::: details Ein Tipp für den nächsten Schritt
Bilde erst die Differenz, dann das Quadrat. Hier wird der stetige Messwert bewertet.
:::

## Vergleichen und erklären

Zeichnet die Fehlerkurve und begründet die Lage des Minimums. Vergleicht mit der reinen Vorzeichenentscheidung. Zeigt am Lab die zusätzliche Richtung eines zweiten Gewichts.

::: details Kontrolle nach dem Versuch
Die Vorzeichen stimmen beide. Die Fehler sind 0,64 und 0,09. E(w) = (1 − 2w)² liefert 1, 0, 1. Das Minimum liegt bei w = 0,5.
:::

## Weiterdenken

Für das Modell ŷ = w mit Zielwerten 0, 0 und 9 vergleiche w = 0 und w = 3 mit beiden Maßen.

::: details Lösungsweg prüfen
Bei 0 gelten MAE 3 und MSE 27, bei 3 gelten MAE 4 und MSE 18. Große Abstände beeinflussen das Quadrat stärker.
:::

**Ohne Hilfe** · Warum kann ein korrekt klassifizierter Fall trotzdem großen quadratischen Fehler haben?

::: details Kurzcheck
Auch ein großer positiver Wert kann weit vom Ziel +1 entfernt sein.
:::

[← Stunde 11](./stunde-11) · [Übersicht](./index) · [Stunde 13 →](./stunde-13)
