---
title: "KI Oberstufe · Stunde 4 · Wie viel zählt ein Schalter?"
aside: false
---
# Stunde 4 · Wie viel zählt ein Schalter?

**Ziel** · Die Lernenden können eine gewichtete Summe samt Bias berechnen und Vorzeichen deuten.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Wie gut ist unsere Regel?](./stunde-03).

**Vorbereitung** · Vier Schalter am Beamer zeigen, Lab-Blatt drucken. In der 17-minütigen Erprobung nach dem Kipptest nur die erste Aufgabe beginnen, im Vergleich abschließen.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-04) · [Lab 1.0](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/start/) · [Lab 1.1](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/machine/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [Gewichtete Summen](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-weighted-sum/) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-machine/)

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Was passiert, wenn ein ausgeschalteter Schalter ein negatives Gewicht hat? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Stelle in der virtuellen Maschine zuerst alle Regler auf null. Nutze für zwei Schalter +1 und −1, Gewichte 20 und −10 sowie Bias −5. Sage den Wert voraus. Prüfe ihn und kippe nur den zweiten Schalter. Bearbeite danach das Blatt zu gewichteten Summen. | Tandem |
| 22–32 | Auswertung | Vergleicht Rechenwege auf dem Blatt. Kennzeichnet Eingabe, Produkt, Summe und Entscheidung in vier Farben oder mit Symbolen. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Um wie viel ändert sich z beim Wechsel von −1 auf +1? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Die Maschine bildet z = Σwᵢxᵢ + b. Hier gilt 20 + 10 − 5 = 25. Nach dem Kippen gilt 20 − 10 − 5 = 5. Der Messwert ist noch keine Wahrscheinlichkeit.

**Stolperstelle** · „Aus bedeutet null.“ Am ausgeschalteten Eingang den Wert −1 ablesen.

**Einzelcheck** · Um 2w des gekippten Eingangs, einschließlich Vorzeichen.

## Differenzierung

- **Hilfsimpuls** · Schreibe jeden Schalterwert mit Vorzeichen in Klammern.
- **Bei Zeitdruck** · Zwei Schalter genügen für die Vorzeichenprüfung. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Kippe nur den ersten Schalter im Ausgangszustand. **Erwartung** · −20 + 10 − 5 = −15.
- **Vertiefung · 8–15 Minuten** · Begründe, wann ein gemeinsamer Faktor für alle Gewichte und den Bias die Entscheidungen erhält.

**Lösung zur Vertiefung** · Für c > 0 gilt z′ = cz mit gleichem Vorzeichen, auch null bleibt null. Negative Faktoren kehren Vorzeichen um, null löscht alle Unterschiede. Reglergrenzen beachten.

[← Stunde 3](./stunde-03) · [Übersicht](./index) · [Stunde 5 →](./stunde-05)
