---
title: "KI Oberstufe · Stunde 16 · Was bedeutet „Bank“?"
aside: false
---
# Stunde 16 · Was bedeutet „Bank“?

**Ziel** · Die Lernenden können Tokenisierung, Embedding und kontextabhängige Gewichtung an einem Sprachbeispiel trennen.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Wie lernt eine verborgene Schicht?](./stunde-15).

**Vorbereitung** · Die beiden Sätze getrennt anzeigen. Je Tandem nur eine Station aus 2.0–2.4 zeigen lassen. Für die Mischrechnung nutzen alle den gemeinsamen Schülerauftrag.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-16) · [Tinfo](/students/informatik/kuenstliche-intelligenz/text-generieren) · [Lab 2.0](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/next-word/) · [Lab 2.1](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/embeddings/) · [Lab 2.2](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/attention/) · [Lab 2.3](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/layers/) · [Lab 2.4](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/generate/) · [AB09 · Vom Neuron zum Sprachmodell](/ab/informatik/oberstufe/AB09.pdf) ([Lösung](/ab/informatik/oberstufe/AB09_Loesung.pdf))

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | „Sie saß auf der Bank.“ „Sie überwies Geld an die Bank.“ Welche Wörter verändern die Deutung? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Markiere Hinweise in beiden Sätzen. Untersuche in Kapitel 2 die Zerlegung und die Vektordarstellung. Nutze als vereinfachte Attention zwei Werte (1,0) und (0,1) mit Gewichten 0,8 und 0,2. Vertausche die Gewichte. | Tandem |
| 22–32 | Auswertung | Skizziert den Weg von Tokens über Vektoren und Kontext zur Verteilung des nächsten Tokens. Entwerft eine flüssige Fortsetzung mit einem absichtlichen Sachfehler und nennt eine unabhängige Prüfung. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Was fehlt einer sprachlich überzeugenden Antwort als Beleg? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Die Kontextvektoren sind (0,8 | 0,2) und (0,2 | 0,8). Attention bildet kontextabhängige Mischungen von Wertvektoren. Ein Transformer kombiniert mehrere solche Schritte mit weiteren Schichten. Wahrscheinliche Fortsetzung garantiert keine Wahrheit.

**Stolperstelle** · „Ein Gewicht pro Wort bleibt immer gleich.“ Zwischen trainierten Parametern und eingabeabhängigen Attention-Gewichten unterscheiden.

**Einzelcheck** · Eine unabhängige Quelle für die konkrete Behauptung.

## Differenzierung

- **Hilfsimpuls** · Ein Token kann ein Wortteil sein. Berechne die gewichtete Summe für jede Koordinate getrennt.
- **Bei Zeitdruck** · Die Tokenisierung gemeinsam vorgeben. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Warum kann dasselbe Wort im zweiten Satz anders weiterverarbeitet werden? **Erwartung** · Andere umgebende Tokens verändern die kontextuelle Darstellung.
- **Vertiefung · 8–15 Minuten** · Zeige an drei Werten 0, 1 und 2, dass unterschiedliche Attention-Verteilungen denselben Mischwert erzeugen können. Beurteile die Erklärungskraft eines einzelnen Gewichts.

**Lösung zur Vertiefung** · (0,2 | 0,6 | 0,2) und (0,4 | 0,2 | 0,4) liefern beide 1. Ein einzelner Wert erklärt die gesamte Netzentscheidung nicht.

[← Stunde 15](./stunde-15) · [Übersicht](./index) · [Stunde 17 →](./stunde-17)
