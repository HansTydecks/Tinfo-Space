---
title: "KI Oberstufe · 6 · Wir sind der Lernalgorithmus"
---
# 6 · Wir sind der Lernalgorithmus

> Alle Regler stehen auf null. Darf die Maschine einfach raten?

**Dein Ziel** · Du kannst die bipolare Perzeptronregel inklusive Bias korrekt ausführen.

## Dein Versuch

Bearbeite das 2×2-Training aus dem Lab. Eine Person liest das Muster, die zweite rechnet die Summe, die dritte aktualisiert die Regler. Wechselt nach jedem Muster. Notiert alte und neue Werte getrennt.

[Lab 1.3](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/learning-rule/) · [Python](/students/informatik/algorithmen/python-kurs/) · [Training von Hand](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-training/) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf)

::: details Ein Tipp für den nächsten Schritt
Bei y·z ≤ 0 addiere η·y·xᵢ zum Gewicht und η·y zum Bias. Sonst bleibt alles gleich.
:::

## Vergleichen und erklären

Kontrolliert am Trainer einen Fehler mit negativem Ziel. Vergleicht mit einem richtigen Fall und einem Messwert von null.

::: details Kontrolle nach dem Versuch
Für x = (1,−1), y = −1, η = 10 und Start null wird w = (−10,10), b = −10. Nun ist z = −30. Das Blatt verwendet vier Eingänge, im selben Fall steigt der vorzeichenrichtige Abstand bei vier Schaltern um 50.
:::

## Weiterdenken

Implementiere die Regel in Python und teste beide Vorzeichen und den Nullfall. Erkläre den Zuwachs des vorzeichenrichtigen Messwerts bei 16 Eingängen.

::: details Lösungsweg prüfen
Bei Fehlern wächst y·z für dasselbe Muster um η·(Σxᵢ² + 1) = 17η ohne Begrenzung der Regler. Das zusätzliche Eins stammt vom Bias. Referenzcode im Lernpfad.
:::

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

**Ohne Hilfe** · Woran erkennst du, dass ein ganzer Durchlauf fehlerfrei war?

::: details Kurzcheck
Jedes Muster trifft sein Ziel ohne Korrektur. Ein Messwert null genügt nicht.
:::

[← Stunde 5](./stunde-05) · [Übersicht](./index) · [Stunde 7 →](./stunde-07)
