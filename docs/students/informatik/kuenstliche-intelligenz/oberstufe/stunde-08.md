---
title: "KI Oberstufe · 8 · Logik aus Gewichten"
---
# 8 · Logik aus Gewichten

> Kann ein negatives Gewicht aus einem Eingang ein Verbot machen?

**Dein Ziel** · Du kannst Schwellenneuronen für Wahrheitstabellen konstruieren.

## Dein Versuch

Konstruiere mit 0 und 1 die Funktionen UND, ODER, NICHT und NAND. Nutze die strikte Schwelle. Teste alle Zeilen vor dem Vergleich mit der Tinfo-Simulation.

[Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [Schaltungen](/ab/informatik/AB_NeuronaleNetze.pdf) · [AB04 · Das Neuron als Schalter](/ab/informatik/oberstufe/AB04.pdf)

::: details Ein Tipp für den nächsten Schritt
Schreibe zuerst alle Summen auf. Die Schwelle muss die beiden Ausgabeklassen trennen.
:::

## Vergleichen und erklären

<KiGrafik art="neuron" />

Tauscht verdeckte Regelsätze aus. Rekonstruiert die Funktion eines anderen Teams aus Gewichten und Schwelle. Prüft besonders die Eingabe (0,0).

::: details Kontrolle nach dem Versuch
Bei Gewichten (1,1) liefert s = 1,5 UND, s = 0,5 ODER. NICHT verwendet −1 und −0,5. NAND nutzt (−1,−1) und −1,5. In der Reihenfolge 00, 01, 10, 11 liefert NAND 1,1,1,0.
:::

## Weiterdenken

Charakterisiere sämtliche reellen Parameter für UND bei strikter Schwelle.

::: details Lösungsweg prüfen
Die ersten drei Zeilen erzwingen max(0,w₁,w₂) ≤ s, die letzte s < w₁ + w₂. Zusammen sind die Bedingungen notwendig und hinreichend.
:::

**Ohne Hilfe** · Warum kann s = 1 bei Gewichten (1,1) UND darstellen?

::: details Kurzcheck
Nur 11 ergibt eine Summe größer als 1.
:::

[← Stunde 7](./stunde-07) · [Übersicht](./index) · [Stunde 9 →](./stunde-09)
