---
title: "KI Oberstufe · 14 · Drei Neuronen für XOR"
---
# 14 · Drei Neuronen für XOR

> Wie lässt sich „genau einer“ durch zwei einfachere Aussagen ausdrücken?

**Dein Ziel** · Du kannst ein Netz aus Teilentscheidungen konstruieren und vollständig testen.

## Dein Versuch

Lasst die Lab-Lösung zunächst geschlossen. Formuliert „mindestens einer“ und „nicht beide“ als Gatter. Zeichnet zwei verborgene Neuronen und einen Ausgang mit Gewichten und Schwellen. Prüft jede Eingabe. Nutzt dafür AB 6.

[Lab 1.11](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/activation/) · [AB06 · Wir bauen ein Netz](/ab/informatik/oberstufe/AB06.pdf)

::: details Ein Tipp für den nächsten Schritt
Schreibe h₁ und h₂ als eigene Spalten. Erst diese beiden Werte erreichen den Ausgang.
:::

## Vergleichen und erklären

Vergleicht eure vier Zeilen mit der Animation in 1.11. Erklärt, wie sich die vier Punkte im Raum der versteckten Ausgaben verteilen.

::: details Kontrolle nach dem Versuch
Für ODER gelten (1,1) und 0,5, für NAND (−1,−1) und −1,5. UND am Ausgang nutzt (1,1) und 1,5. Verborgene Paare sind 01,11,11,10 und die Ausgaben 0,1,1,0.
:::

## Die neue Darstellung

Trage zuerst die verborgenen Ausgaben ein. Die beiden ursprünglichen Eingänge erreichen den Ausgang nur über diese Zwischenschicht.

| e₁ | e₂ | h₁ · mindestens einer | h₂ · nicht beide | a · beide Bedingungen |
|---|---|---|---|---|
| 0 | 0 | … | … | … |
| 0 | 1 | … | … | … |
| 1 | 0 | … | … | … |
| 1 | 1 | … | … | … |

## Weiterdenken

Konstruiere eine zweite Lösung, die zwei einseitige Unterschiede erkennt. Gib alle Parameter an.

::: details Lösungsweg prüfen
Die verborgenen Neuronen mit (1,−1) und (−1,1) bei s = 0,5 erkennen 10 und 01. ODER mit (1,1), s = 0,5 verbindet sie.
:::

**Ohne Hilfe** · Welche früher getrennten Eingaben landen jetzt am selben positiven Punkt?

::: details Kurzcheck
01 und 10 ergeben beide das verborgene Paar 11.
:::

[← Stunde 13](./stunde-13) · [Übersicht](./index) · [Stunde 15 →](./stunde-15)
