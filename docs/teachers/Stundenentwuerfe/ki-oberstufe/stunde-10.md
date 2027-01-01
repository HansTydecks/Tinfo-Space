---
title: "KI Oberstufe · Stunde 10 · Warum scheitert XOR?"
aside: false
---
# Stunde 10 · Warum scheitert XOR?

**Ziel** · Die Lernenden können die Unmöglichkeit einer linearen Trennung mit Gegenargument und Rechnung belegen.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Die Grenze im Koordinatensystem](./stunde-09).

**Vorbereitung** · Vier Magnete auf einem Einheitsquadrat platzieren. Die Lösung aus 1.11 bleibt geschlossen. Bei Zeitmangel die vier Ungleichungen von AB 5 an der Tafel vorbereiten.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-10) · [Lab 1.7](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/xor/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [AB05 · Eine Gerade genügt nicht](/ab/informatik/oberstufe/AB05.pdf) ([Lösung](/ab/informatik/oberstufe/AB05_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-xor/)

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Zwei Wechselschalter steuern ein Licht. Es leuchtet genau dann, wenn einer an ist. Wo könnte die Gerade liegen? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Zeichne die vier binären Punkte und ihre Zielwerte. Versuche eine Trennung, dann beobachte im Lab zwei Trainingsdurchläufe. Übersetze jede Zeile in eine Ungleichung. | Tandem |
| 22–32 | Auswertung | Vergleicht „wir haben keine Lösung gefunden“ mit „es kann keine geben“. Entwickelt einen Widerspruch. Haltet die Idee für zwei Teilentscheidungen verdeckt für Stunde 14 fest. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Warum beweist eine erfolglose Trainingsrunde noch keine Unmöglichkeit? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

00 verlangt s ≥ 0. Aus 10 und 01 folgt w₁ + w₂ > 2s ≥ s. 11 verlangt zugleich w₁ + w₂ ≤ s. Der Widerspruch gilt für alle reellen Gewichte.

**Stolperstelle** · „Mehr Epochen lösen jedes Problem.“ Auch ein beobachteter Zyklus allein ist kein vollständiger Unmöglichkeitsbeweis.

**Einzelcheck** · Ein einzelner Versuch deckt nicht alle Parameter ab.

## Differenzierung

- **Hilfsimpuls** · Addiere die Bedingungen der beiden positiven Punkte. Vergleiche mit 00 und 11.
- **Bei Zeitdruck** · Nur einen Trainingsdurchlauf zeigen. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Welche einzelne Zieländerung macht aus XOR ein ODER? **Erwartung** · 11 auf 1 setzen.
- **Vertiefung · 8–15 Minuten** · Erweitere die Eingabe um e₁·e₂. Konstruiere damit ein einziges Neuron und erkläre, wo jetzt die Nichtlinearität steckt.

**Lösung zur Vertiefung** · (1,1,−2) mit s = 0,5 liefert die Summen 0,1,1,0. Die Multiplikation findet vor dem Neuron statt. Der ursprüngliche Beweis gilt weiter für die zwei unveränderten Merkmale.

[← Stunde 9](./stunde-09) · [Übersicht](./index) · [Stunde 11 →](./stunde-11)
