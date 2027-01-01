---
title: "KI Oberstufe · 13 · Bergab zum Minimum"
---
# 13 · Bergab zum Minimum

> Kann ein Schritt in die richtige Richtung den Fehler vergrößern?

**Dein Ziel** · Du kannst einen LMS-Schritt durchführen und die Rolle der Lernrate untersuchen.

## Dein Versuch

Nutze ŷ = 2w ohne Bias, Ziel 1 und Start w = 0. Berechne unabhängig je einen Schritt mit α = 0,1 und 0,6. Vergleiche dann im Lab die Richtung des Gradienten mit der Bewegungsrichtung.

[Lab 1.10](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/gradient/) · [AB08 · Vom Fehler zum Lernschritt](/ab/informatik/oberstufe/AB08.pdf)

::: details Ein Tipp für den nächsten Schritt
Verwende w′ = w + α·x·(y − ŷ). Der Faktor zwei der Ableitung ist hier in α enthalten.
:::

## Vergleichen und erklären

Stellt die beiden neuen Punkte auf der Fehlerkurve dar. Erklärt, warum die Perzeptronregel bei richtigem Vorzeichen aufhören kann, LMS aber weiter anpasst.

::: details Kontrolle nach dem Versuch
Bei α = 0,1 wird w′ = 0,2 und E′ = 0,36. Bei 0,6 wird w′ = 1,2 und E′ = 1,96. Der Gradient zeigt zum stärksten lokalen Anstieg. Für kleine Schritte geht es entgegengesetzt bergab.
:::

## Weiterdenken

Leite für wiederholtes Training an diesem Beispiel das Intervall der Lernraten her, für das jeder Startwert konvergiert.

::: details Lösungsweg prüfen
w′ − 0,5 = (1 − 4α)(w − 0,5). Der Betrag des Faktors muss kleiner als 1 sein, also 0 < α < 0,5. Bei 0,5 pendelt ein Start außerhalb des Minimums.
:::

**Ohne Hilfe** · Wann ändert LMS ein Gewicht trotz richtiger Klasse?

::: details Kurzcheck
Bei verbleibender Abweichung und aktivem Eingang trotz richtigem Vorzeichen.
:::

[← Stunde 12](./stunde-12) · [Übersicht](./index) · [Stunde 14 →](./stunde-14)
