---
title: "KI Oberstufe · Stunde 5 · T oder J?"
aside: false
---
# Stunde 5 · T oder J?

**Ziel** · Die Lernenden können eine Gewichtsbelegung entwerfen und ihre Empfindlichkeit prüfen.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Wie viel zählt ein Schalter?](./stunde-04).

**Vorbereitung** · Je Paar vier Buchstabenmuster aus Lektion 1.2 auf Karopapier übertragen.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-05) · [Lab 1.2](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/t-or-j/) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-t-or-j/)

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Welche Pixel verraten den Buchstaben auch nach einer Verschiebung? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Zeichne die vier 4×4-Muster aus dem Lab übereinander. Markiere T-typische und J-typische Felder. Finde zu zweit eine gemeinsame Reglerstellung für beide Positionen. Notiere alle vier Messwerte und friere die Regler ein. | Tandem |
| 22–32 | Auswertung | Tauscht die Gewichtskarten. Prüft ein zusätzliches Muster mit einem gekippten Pixel. Berichtet, welche Änderung die kleinste Reserve zum Grenzwert hatte. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Warum genügt ein einzelnes korrekt erkanntes T nicht? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Eine Lösung aus Lab 1.2 nutzt nur die letzte Zeile. Alle vier Gewichte dort auf −10, sonst alles null. Ein eingeschaltetes Feld beim T liefert insgesamt +20, drei beim J ergeben −20. Ein Feld mit +10 trägt bei T mit Schalter +1 den Wert +10 bei, bei J mit −1 den Wert −10. Akzeptiert wird jede gemeinsame Einstellung mit beiden T positiv und beiden J negativ. Alle vier Muster wurden zur Einstellung benutzt.

**Stolperstelle** · „Vier Treffer sind ein unabhängiger Test.“ Den ersten wirklich neuen Fall benennen lassen.

**Einzelcheck** · Die Stellung könnte nur genau dieses Pixelmuster treffen.

## Differenzierung

- **Hilfsimpuls** · Zähle die eingeschalteten Felder der untersten Zeile. Vergleiche ihre Zahl bei beiden Buchstaben.
- **Bei Zeitdruck** · Eine vorgegebene Gewichtsbelegung testen lassen. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Was passiert bei einem Pixel mit Gewicht null? **Erwartung** · Das Produkt bleibt null, auch wenn der Schalter kippt.
- **Vertiefung · 8–15 Minuten** · Beweise eine hinreichende Bedingung für Sicherheit gegen einen einzelnen Pixelfehler.

**Lösung zur Vertiefung** · Kippen von Pixel i ändert z um −2wᵢxᵢ. Ist der Betrag jedes Ausgangswerts größer als zweimal das größte absolute Gewicht, bleibt sein Vorzeichen sicher erhalten.

[← Stunde 4](./stunde-04) · [Übersicht](./index) · [Stunde 6 →](./stunde-06)
