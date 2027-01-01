---
title: "KI Oberstufe · 5 · T oder J?"
---
# 5 · T oder J?

> Welche Pixel verraten den Buchstaben auch nach einer Verschiebung?

**Dein Ziel** · Du kannst eine Gewichtsbelegung entwerfen und ihre Empfindlichkeit prüfen.

## Dein Versuch

Zeichne die vier 4×4-Muster aus dem Lab übereinander. Markiere T-typische und J-typische Felder. Finde zu zweit eine gemeinsame Reglerstellung für beide Positionen. Notiere alle vier Messwerte und friere die Regler ein.

[Lab 1.2](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/t-or-j/) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf)

::: details Ein Tipp für den nächsten Schritt
Zähle die eingeschalteten Felder der untersten Zeile. Vergleiche ihre Zahl bei beiden Buchstaben.
:::

## Vergleichen und erklären

Tauscht die Gewichtskarten. Prüft ein zusätzliches Muster mit einem gekippten Pixel. Berichtet, welche Änderung die kleinste Reserve zum Grenzwert hatte.

::: details Kontrolle nach dem Versuch
Eine Lösung aus Lab 1.2 nutzt nur die letzte Zeile. Alle vier Gewichte dort auf −10, sonst alles null. Ein eingeschaltetes Feld beim T liefert insgesamt +20, drei beim J ergeben −20. Ein Feld mit +10 trägt bei T mit Schalter +1 den Wert +10 bei, bei J mit −1 den Wert −10. Akzeptiert wird jede gemeinsame Einstellung mit beiden T positiv und beiden J negativ. Alle vier Muster wurden zur Einstellung benutzt.
:::

## Weiterdenken

Beweise eine hinreichende Bedingung für Sicherheit gegen einen einzelnen Pixelfehler.

::: details Lösungsweg prüfen
Kippen von Pixel i ändert z um −2wᵢxᵢ. Ist der Betrag jedes Ausgangswerts größer als zweimal das größte absolute Gewicht, bleibt sein Vorzeichen sicher erhalten.
:::

**Ohne Hilfe** · Warum genügt ein einzelnes korrekt erkanntes T nicht?

::: details Kurzcheck
Die Stellung könnte nur genau dieses Pixelmuster treffen.
:::

[← Stunde 4](./stunde-04) · [Übersicht](./index) · [Stunde 6 →](./stunde-06)
