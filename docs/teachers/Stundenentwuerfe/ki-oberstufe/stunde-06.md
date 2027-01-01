---
title: "KI Oberstufe · Stunde 6 · Wir sind der Lernalgorithmus"
aside: false
---
# Stunde 6 · Wir sind der Lernalgorithmus

**Ziel** · Die Lernenden können die bipolare Perzeptronregel inklusive Bias korrekt ausführen.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [T oder J?](./stunde-05).

**Vorbereitung** · Vier Schalter auf Papier zeichnen, Lab-Blatt und Stifte in zwei Farben bereitlegen. Für das 20-minütige Blatt drei Minuten der Auswertung mitnutzen.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-06) · [Lab 1.3](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/learning-rule/) · [Python](/students/informatik/algorithmen/python-kurs/) · [Training von Hand](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-training/) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-learning-rule/)

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Alle Regler stehen auf null. Darf die Maschine einfach raten? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Bearbeite das 2×2-Training aus dem Lab. Eine Person liest das Muster, die zweite rechnet die Summe, die dritte aktualisiert die Regler. Wechselt nach jedem Muster. Notiert alte und neue Werte getrennt. | Dreierteam |
| 22–32 | Auswertung | Kontrolliert am Trainer einen Fehler mit negativem Ziel. Vergleicht mit einem richtigen Fall und einem Messwert von null. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Dreierteam |
| 42–45 | Einzelcheck | Woran erkennst du, dass ein ganzer Durchlauf fehlerfrei war? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Für x = (1,−1), y = −1, η = 10 und Start null wird w = (−10,10), b = −10. Nun ist z = −30. Das Blatt verwendet vier Eingänge, im selben Fall steigt der vorzeichenrichtige Abstand bei vier Schaltern um 50.

**Stolperstelle** · „Beim negativen Ziel sinken alle Regler.“ Das Produkt aus zwei Minuszeichen ausrechnen lassen.

**Einzelcheck** · Jedes Muster trifft sein Ziel ohne Korrektur. Ein Messwert null genügt nicht.

## Differenzierung

- **Hilfsimpuls** · Bei y·z ≤ 0 addiere η·y·xᵢ zum Gewicht und η·y zum Bias. Sonst bleibt alles gleich.
- **Bei Zeitdruck** · Nur zwei Muster vollständig rechnen. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Was passiert beim sofortigen Wiederholen desselben Beispiels im Zweierbeispiel? **Erwartung** · Der Messwert ist korrekt negativ. Es gibt keine Änderung.
- **Vertiefung · 8–15 Minuten** · Implementiere die Regel in Python und teste beide Vorzeichen und den Nullfall. Erkläre den Zuwachs des vorzeichenrichtigen Messwerts bei 16 Eingängen.

**Lösung zur Vertiefung** · Bei Fehlern wächst y·z für dasselbe Muster um η·(Σxᵢ² + 1) = 17η ohne Begrenzung der Regler. Das zusätzliche Eins stammt vom Bias. Referenzcode im Lernpfad.

::: details Python · Ein Lernschritt ohne Begrenzung der Regler
```python
def schritt(x, y, w, b, eta):
    z = sum(a * v for a, v in zip(x, w)) + b
    if y * z > 0:
        return w, b
    return [v + eta * y * a for a, v in zip(x, w)], b + eta * y

assert schritt([1, -1], -1, [0, 0], 0, 10) == ([-10, 10], -10)
assert schritt([1, -1], 1, [0, 0], 0, 10) == ([10, -10], 10)
assert schritt([1, -1], 1, [2, 0], 0, 10) == ([2, 0], 0)
```
:::

[← Stunde 5](./stunde-05) · [Übersicht](./index) · [Stunde 7 →](./stunde-07)
