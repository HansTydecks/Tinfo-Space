---
title: "Generative KI: Musik"
description: "Wie KI Musik erzeugt: Klang als Zahlen, Note für Note vorhersagen wie bei Text oder Entrauschen wie bei Bildern, und die Frage nach dem Urheberrecht."
---

# Generative KI: Musik

Inzwischen gibt es Programme, die aus einem Satz wie „ein fröhlicher Popsong über den Sommer, mit Gitarre“ in Sekunden ein komplettes Lied machen, mit Gesang. Auch hier steckt nichts völlig Neues dahinter, sondern die beiden Ideen, die du von Text und Bildern kennst.

## Musik als Zahlen

Ein Computer kann nur mit Zahlen rechnen. Musik lässt sich auf zwei Arten in Zahlen verwandeln:
- als **Noten**: welcher Ton, wann und wie lange, so wie auf einem Notenblatt,
- als **Klang**: Ein Mikrofon misst viele tausend Mal pro Sekunde, wie stark die Luft gerade schwingt. Bei einer CD sind das 44.100 Zahlen pro Sekunde, für jeden der beiden Stereokanäle.

## Ton für Ton, wie bei Text

Viele Musikgeneratoren machen es wie ein Sprachmodell: Sie zerlegen Musik in kleine Stücke (wie Tokens bei Text) und sagen immer das **nächste Stück** voraus. In der Grafik siehst du das vereinfacht mit Noten. Gib den Anfang vor und lass das Modell weitermachen:

<KiGrafik art="naechste-note" />

Andere Musikgeneratoren arbeiten wie Bildgeneratoren: Sie starten mit Rauschen und **entrauschen** es Schritt für Schritt, bis Musik entsteht. Viele echte Systeme kombinieren beide Ideen.

::: info Merke: Musikgenerierung
Ein Musikgenerator hat aus sehr vielen Musikstücken gelernt, wie Musik **typischerweise weitergeht**. Er erzeugt Musik entweder **Stück für Stück**, wie ein Sprachmodell Wörter, oder durch **Entrauschen**, wie ein Bildgenerator. Der Prompt bestimmt Stil, Stimmung und Instrumente.
:::

## Wem gehört die Musik?

Um so gut zu werden, brauchen Musikgeneratoren riesige Mengen an Liedern zum Lernen, oft ohne dass die Musikerinnen und Musiker gefragt wurden. Musikverlage, Plattenfirmen und in Deutschland die GEMA, die die Rechte vieler Musikschaffender vertritt, haben deshalb gegen KI-Anbieter geklagt. Umgekehrt ist unklar, wem ein KI-Lied gehört: Nach deutschem Recht ist nur geschützt, was ein **Mensch** geschaffen hat. Ein Lied, das allein die KI erzeugt hat, gilt deshalb in der Regel nicht als geschütztes Werk.

Was das alles für unsere Gesellschaft bedeutet, besprechen wir bei [KI & Gesellschaft](./ki-und-gesellschaft).

<small>📖 Zum Weiterlesen: [logo!: KI, Musik und Kunst einfach erklärt](https://www.logo.de/kuenstliche-intelligenz-geistiges-eigentum-musik-kunst-einfach-erklaert-100.html)</small>
