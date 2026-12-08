---
title: "Iterativ & rekursiv"
description: "Zwei Wege zum selben Ziel: Wiederholung mit einer Schleife oder eine Funktion, die sich selbst aufruft."
---

## Ziele
- Iterative und rekursive Lösungen unterscheiden
- Basisfall und Rekursionsfall benennen
- Den Aufrufstapel und die Rekursionstiefe verstehen

<SilentTeacherButton kapitel="iterativ-rekursiv" />

## Zwei Denkweisen

**Iterativ** heißt: Ein Codeblock wird mit einer **Schleife** wiederholt, bis eine Bedingung erreicht
ist. Der Zwischenstand steckt in Variablen.

**Rekursiv** heißt: Eine Funktion **ruft sich selbst** auf – mit einem kleineren Teilproblem – bis
ein einfachster Fall erreicht ist (der **Basisfall**). Dann lösen sich die Aufrufe rückwärts auf.

## Merkbild: die Matrjoschka

Eine Matrjoschka ist eine russische Holzpuppe. Öffnest du sie, steckt darin **dieselbe Puppe, nur kleiner**.
Die öffnest du auch – und so weiter, bis die **kleinste Puppe** kommt, die sich nicht mehr öffnen lässt.
Danach steckst du alles rückwärts wieder zusammen.

Genau so arbeitet Rekursion: dieselbe Aufgabe in kleiner (**Rekursionsfall**), bis es nicht mehr kleiner geht
(**Basisfall**), dann lösen sich die Aufrufe rückwärts auf.

<RekursionAnimation bild="matrjoschka" />

::: tip Eselsbrücke
Rekursion = Matrjoschka: **Gleiches im Kleineren** – und irgendwo muss die **kleinste Puppe** sein.
:::

## Beispiel: Summe von 1 bis n – die Würfeltreppe

Wie viele Würfel braucht man für eine Treppe mit `n` Stufen? Oben liegt 1 Würfel, darunter 2, darunter 3 …
Die Treppe hat also `1 + 2 + … + n` Würfel.

Der rekursive Trick: Eine Treppe mit `n` Stufen ist **die Treppe mit `n − 1` Stufen plus eine neue Reihe
mit `n` Würfeln** darunter.

- **Basisfall:** Eine Treppe mit 1 Stufe ist ein einzelner Würfel → `summe(1) = 1`
- **Rekursionsfall:** `summe(n) = summe(n − 1) + n`

<RekursionAnimation bild="treppe" />

Rekursiv – genau wie die Treppe gebaut:

<PyRunner>

```python
def summe_rekursiv(n):
    if n == 1:                         # Basisfall: ein einzelner Würfel
        return 1
    return summe_rekursiv(n - 1) + n   # Rekursionsfall: kleinere Treppe + neue Reihe

print(summe_rekursiv(5))
```

</PyRunner>

:::details Wie läuft die Rekursion ab?
```
summe_rekursiv(4)
= summe_rekursiv(3) + 4
= (summe_rekursiv(2) + 3) + 4
= ((summe_rekursiv(1) + 2) + 3) + 4
= ((1 + 2) + 3) + 4        ← Basisfall erreicht
= 10
```
Jeder Aufruf wartet auf das Ergebnis des nächsten. Diese wartenden Aufrufe liegen auf dem
**Aufrufstapel**. Ohne Basisfall würde der Stapel überlaufen (`RecursionError`).
:::

::: info Basisfall n == 0
Man kann auch bei `n == 0` aufhören (`return 0` – eine Treppe ohne Stufen hat keine Würfel).
Das ergibt dasselbe Ergebnis und funktioniert zusätzlich für `n = 0`. Diese Form siehst du in den Übungen.
:::

Iterativ – Reihe für Reihe mit einer Schleife stapeln:

<PyRunner>

```python
def summe_iterativ(n):
    ergebnis = 0
    for reihe in range(1, n + 1):
        ergebnis += reihe
    return ergebnis

print(summe_iterativ(5))
```

</PyRunner>

## Fakultät – beide Varianten

<PyRunner>

```python
def fak_iterativ(n):
    e = 1
    for i in range(2, n + 1):
        e *= i
    return e

def fak_rekursiv(n):
    if n <= 1:
        return 1
    return n * fak_rekursiv(n - 1)

print(fak_iterativ(6), fak_rekursiv(6))
```

</PyRunner>

## Wann was?

| | iterativ | rekursiv |
|---|---|---|
| Speicher | konstant | wächst mit der Tiefe (Aufrufstapel) |
| große `n` | gut geeignet | kann überlaufen |
| Baum-/Teilprobleme | umständlich | oft die natürliche Lösung |

Rekursion glänzt bei baumartigen Strukturen – z. B. beim Aufdecken im
[Minesweeper-Projekt](../profis/minesweeper).

## Aufgaben

Löse die folgenden Aufgaben selbstständig oder mit einem Partner oder Partnerin.

### Aufgabe 1: Potenz rekursiv
Schreibe `potenz(basis, exponent)` rekursiv: `basis ** exponent` ohne den `**`-Operator.

<PyRunner>

```python
def potenz(basis, exponent):
    # Basisfall: exponent == 0 -> 1
    pass

print(potenz(2, 10))
```

</PyRunner>

:::details Tipp
`potenz(b, e) = b * potenz(b, e - 1)`, und `potenz(b, 0) = 1`.
:::

### Aufgabe 2: String umkehren rekursiv
Kehre einen String um, ohne `[::-1]`.

<PyRunner>

```python
def umkehren(text):
    if text == "":
        return ""
    # letztes Zeichen + Rest umgekehrt
    pass

print(umkehren("Rekursion"))
```

</PyRunner>

### Aufgabe 3: Vergleich
Berechne `summe_rekursiv(1000)`. Erhöhe schrittweise (2000, 5000 …), bis ein `RecursionError` kommt.
Notiere, ab wann. Die iterative Version schafft auch `1_000_000` mühelos – probiere es.

<PyRunner>

```python
def summe_rekursiv(n):
    if n == 0:
        return 0
    return n + summe_rekursiv(n - 1)

print(summe_rekursiv(1000))
```

</PyRunner>
