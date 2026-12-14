---
title: "Problemlösen"
description: "Wie kommst du von einer Aufgabe zum Algorithmus? Entwickle Schritt für Schritt ein Python-Programm für die längste Siegesserie."
---

# Problemlösen

## Ziele
- Eine Aufgabe von Hand lösen und daraus einen Algorithmus entwickeln
- Begründen, welche Variablen, Schleifen und Verzweigungen du brauchst
- Mit eigenen Beispielen prüfen, ob dein Programm funktioniert

## Die Aufgabe · Wie lang war die längste Siegesserie?

Bei einem Computerspiel wird nach jeder Runde gespeichert, ob eine Spielerin gewonnen (`1`)
oder verloren (`0`) hat. Das sind die Ergebnisse eines Spielabends.

```python
ergebnisse = [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1]
```

Entwickle einen Algorithmus, der ermittelt, wie viele Spiele die Spielerin höchstens
**hintereinander** gewonnen hat.

## 1 · Was genau ist gesucht?

Markiere die längste Folge von Einsen. Schreib auf, welche Zahl dein Programm ausgeben soll.

Jemand schlägt vor, alle Einsen zu zählen. Probiere das mit `[1, 1, 0]` und `[1, 0, 1]` aus.
Was fällt dir auf?

::: details Auflösung
Beide Listen enthalten zwei Siege. In der ersten Liste folgen sie direkt aufeinander,
in der zweiten unterbricht die Niederlage die Serie. Die richtigen Ausgaben sind also **2** und **1**.

Am Spielabend gewinnt die Spielerin die Runden **6 bis 9** hintereinander. Gesucht ist die **4**.
:::

## 2 · Wie löst du das von Hand?

Decke die Liste mit einem Blatt Papier ab. Lege eine Zahl nach der anderen frei.
Zähle laut mit, wie viele Siege du **gerade in Folge** hast.

Halte nach Runde 5 an. Dein Zähler steht jetzt auf `0`. Stell dir vor, der Abend endet hier.
**Welche Zahl müsstest du ausgeben?** Woher weißt du sie noch?

::: details Tipp
In Runde 3 und 4 hat die Spielerin zweimal hintereinander gewonnen. Die Niederlage in
Runde 5 beendet die Serie. Der Rekord von **2** bleibt bestehen.
:::

Du brauchst also zwei Zahlen. Verfolge beide in der Tabelle und ergänze die letzten
beiden Spalten für die restlichen Runden auf Papier.

| Runde | Ergebnis | Aktuelle Serie | Bisheriger Rekord |
| --- | --- | --- | --- |
| Start | – | 0 | 0 |
| 1 | 1 | 1 | 1 |
| 2 | 0 | 0 | 1 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 2 | 2 |
| 5 | 0 | 0 | 2 |

::: details Kontrolle für Runde 6 bis 12
| Runde | Ergebnis | Aktuelle Serie | Bisheriger Rekord |
| --- | --- | --- | --- |
| 6 | 1 | 1 | 2 |
| 7 | 1 | 2 | 2 |
| 8 | 1 | 3 | 3 |
| 9 | 1 | 4 | 4 |
| 10 | 0 | 0 | 4 |
| 11 | 1 | 1 | 4 |
| 12 | 1 | 2 | 4 |

Am Ende steht die aktuelle Serie bei **2**, der Rekord bleibt bei **4**.
:::

## 3 · Welche Bausteine brauchst du?

Schau dir an, was du beim Ausfüllen der Tabelle getan hast.

| Frage | Deine Beobachtung | Python |
| --- | --- | --- |
| Was ist schon da? | Alle Ergebnisse in der richtigen Reihenfolge | [Liste](./einsteiger/listen) |
| Was muss ich mir merken? | Aktuelle Serie und bisheriger Rekord | Zwei Variablen |
| Was wiederholt sich? | Ich betrachte jede Runde genau einmal. | [for-Schleife](./einsteiger/for-schleife) |
| Wann handle ich unterschiedlich? | Bei einem Sieg zähle ich weiter, bei einer Niederlage fange ich wieder bei null an. | [if und else](./einsteiger/selektion) |
| Wann ändert sich der Rekord? | Nur wenn die Serie länger ist als der bisherige Rekord. | Ein weiteres `if` |

Die Tabelle hilft dir beim Nachdenken. Im Programm reichen für die beiden rechten Spalten
jeweils die **letzten Werte**. Du brauchst also keine zweite Liste.

## 4 · Wie lautet dein Plan?

Erkläre jemandem, wie du die nächste Tabellenzeile ausfüllst. Die Person darf nur
die beiden letzten Werte und das neue Ergebnis sehen. Funktioniert deine Anleitung
für einen Sieg **und** für eine Niederlage?

::: details Vergleiche deinen Plan
1. Starte mit Serie und Rekord bei null.
2. Gehe die Ergebnisse der Reihe nach durch.
   - Bei einem Sieg erhöhe die Serie um eins. Bei einer Niederlage setze sie auf null.
   - Ist die Serie jetzt länger als der Rekord, übernimm ihre Länge als neuen Rekord.
3. Gib nach der letzten Runde den Rekord aus.
:::

## 5 · Programmiere und teste

Setze deinen Plan im Code-Fenster um.

<PyRunner>

```python
ergebnisse = [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1]

# Was merkst du dir vor der ersten Runde?

# Was machst du für jedes Ergebnis?

# Was gibst du nach der letzten Runde aus?
```

</PyRunner>

Ersetze die Liste im Code-Fenster durch die folgenden Testfälle. Sage jeweils **vor dem
Ausführen** die Ausgabe voraus.

| Testfall | Was prüfst du damit? |
| --- | --- |
| `[0, 0, 0]` | Was passiert, wenn die Spielerin nie gewinnt? |
| `[1, 1, 0, 1]` | Bleibt ein früher Rekord erhalten? |
| `[0, 1, 1, 1]` | Erkennt dein Programm eine Serie, die erst mit dem Spielabend endet? |
| `[]` | Was passiert, wenn noch keine Runde gespielt wurde? |

::: details Testergebnisse und mögliche Lösung
Die erwarteten Ausgaben sind der Reihe nach **0**, **2**, **3** und **0**.

<PyRunner>

```python
ergebnisse = [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1]
serie = 0
rekord = 0

for ergebnis in ergebnisse:
    if ergebnis == 1:
        serie = serie + 1
    else:
        serie = 0

    if serie > rekord:
        rekord = serie

print(rekord)
```

</PyRunner>

Füge direkt nach dem zweiten `if`-Block die Zeile `print(ergebnis, serie, rekord)` ein.
Rücke sie genauso weit ein wie das zweite `if`. Vergleiche die Ausgabe mit deiner Tabelle.
:::

## Jetzt du · Längste Regenserie

Eine Wetterstation speichert für jeden Tag die Regenmenge in Millimetern.
Wie viele Tage hintereinander hat es höchstens geregnet? Jeder Wert über `0` zählt als Regentag.

<PyRunner>

```python
regen = [0, 3, 5, 0, 2, 1, 6, 0]
# Dein Code
```

</PyRunner>

::: details Tipp
Markiere zuerst alle Regentage. Welche Bedingung ersetzt `ergebnis == 1`?
Überprüfe, ob dein Programm die drei Regentage mit `2`, `1` und `6` Millimetern erkennt.
:::

::: tip Wenn du bei der nächsten Aufgabe feststeckst
Löse ein kleines Beispiel von Hand. Frag dich bei jedem Schritt, **was du dir merkst**,
**was du wiederholst** und **wann du anders handelst**. Schreib deinen Plan in eigenen
Worten auf. Überlege dir einen Testfall, an dem ein Fehler auffallen würde.
:::
