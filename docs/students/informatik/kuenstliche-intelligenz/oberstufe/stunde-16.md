---
title: "KI Oberstufe · 16 · Was bedeutet „Bank“?"
---
# 16 · Was bedeutet „Bank“?

> „Sie saß auf der Bank.“ „Sie überwies Geld an die Bank.“ Welche Wörter verändern die Deutung?

**Dein Ziel** · Du kannst Tokenisierung, Embedding und kontextabhängige Gewichtung an einem Sprachbeispiel trennen.

## Vom Text zur Rechnung

Der Tokenizer zerlegt Text in Einheiten. Ein Embedding ordnet jeder Einheit einen gelernten Vektor zu. Bei **Attention** bildet das Modell aus den bisherigen Darstellungen Abfragen, Schlüssel und Werte. Die Passung von Abfrage und Schlüsseln bestimmt, wie stark die Werte in eine neue Mischung eingehen. Unsere zwei Koordinaten dienen der Rechnung. Reale Vektoren haben viel mehr Einträge.

## Dein Versuch

Markiere Hinweise in beiden Sätzen. Untersuche in Kapitel 2 die Zerlegung und die Vektordarstellung. Nutze als vereinfachte Attention zwei Werte (1,0) und (0,1) mit Gewichten 0,8 und 0,2. Vertausche die Gewichte.

[Tinfo](/students/informatik/kuenstliche-intelligenz/text-generieren) · [Lab 2.0](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/next-word/) · [Lab 2.1](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/embeddings/) · [Lab 2.2](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/attention/) · [Lab 2.3](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/layers/) · [Lab 2.4](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/generate/) · [AB09 · Vom Neuron zum Sprachmodell](/ab/informatik/oberstufe/AB09.pdf)

::: details Ein Tipp für den nächsten Schritt
Ein Token kann ein Wortteil sein. Berechne die gewichtete Summe für jede Koordinate getrennt.
:::

## Vergleichen und erklären

<KiGrafik art="wortraum" />

Skizziert den Weg von Tokens über Vektoren und Kontext zur Verteilung des nächsten Tokens. Entwerft eine flüssige Fortsetzung mit einem absichtlichen Sachfehler und nennt eine unabhängige Prüfung.

::: details Kontrolle nach dem Versuch
Die Kontextvektoren sind (0,8 | 0,2) und (0,2 | 0,8). Attention bildet kontextabhängige Mischungen von Wertvektoren. Ein Transformer kombiniert mehrere solche Schritte mit weiteren Schichten. Wahrscheinliche Fortsetzung garantiert keine Wahrheit.
:::

## Weiterdenken

Zeige an drei Werten 0, 1 und 2, dass unterschiedliche Attention-Verteilungen denselben Mischwert erzeugen können. Beurteile die Erklärungskraft eines einzelnen Gewichts.

::: details Lösungsweg prüfen
(0,2 | 0,6 | 0,2) und (0,4 | 0,2 | 0,4) liefern beide 1. Ein einzelner Wert erklärt die gesamte Netzentscheidung nicht.
:::

**Ohne Hilfe** · Was fehlt einer sprachlich überzeugenden Antwort als Beleg?

::: details Kurzcheck
Eine unabhängige Quelle für die konkrete Behauptung.
:::

[← Stunde 15](./stunde-15) · [Übersicht](./index) · [Stunde 17 →](./stunde-17)
