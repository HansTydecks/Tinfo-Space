---
title: "Vigenère-Verschlüsselung"
description: "Die Vigenère-Verschlüsselung: Cäsar mit einem Schlüsselwort. Schritt für Schritt erklärt, mit Animation, Vigenère-Quadrat und Aufgaben."
---

# Vigenère-Verschlüsselung <Badge type="tip" text="Klasse 8" />

Die [Cäsar-Verschlüsselung](./caesar) hat zwei Schwächen: nur 25 Schlüssel, und gleiche Buchstaben werden immer gleich verschlüsselt. Im 16. Jahrhundert beschrieb der Franzose **Blaise de Vigenère** ein Verfahren, das beides deutlich schwieriger macht. Es galt fast 300 Jahre lang als **unknackbar**.

## Die Idee: ein Schlüsselwort statt einer Zahl

Statt einer einzigen Verschiebung nimmst du ein **Schlüsselwort**, z. B. `KEY`. Jeder Buchstabe des Schlüsselworts steht für eine eigene Cäsar-Verschiebung:

```text:no-line-numbers
A = 0   B = 1   C = 2   D = 3   E = 4   …   K = 10   …   Y = 24   Z = 25
```

Das Schlüsselwort schreibst du so oft unter den Klartext, bis jeder Buchstabe einen Schlüsselbuchstaben hat:

```text:no-line-numbers
Klartext:     h  a  l  l  o
Schlüssel:    K  E  Y  K  E
Verschiebung: 10 4  24 10 4
Geheimtext:   R  E  J  V  S
```

Sieh genau hin: Das doppelte `ll` wird zu `JV`. **Gleiche Klartextbuchstaben ergeben verschiedene Geheimbuchstaben.** Damit funktioniert der Trick mit dem häufigsten Buchstaben nicht mehr so einfach.

<KryptoAnimation verfahren="vigenere" />

::: info Merke: Vigenère-Verschlüsselung
1. Schreibe das **Schlüsselwort** wiederholt unter den Klartext (Leerzeichen überspringen).
2. Jeder Schlüsselbuchstabe gibt eine **Verschiebung** an: A = 0, B = 1, … Z = 25.
3. Verschiebe jeden Klartextbuchstaben wie bei Cäsar um **seine** Verschiebung.

**Entschlüsseln:** genauso, aber jeden Buchstaben um seine Verschiebung **zurück**.
:::

::: details Hilfsmittel: das Vigenère-Quadrat
Statt zu zählen, kannst du im **Vigenère-Quadrat** ablesen: Suche die Zeile des Schlüsselbuchstabens und die Spalte des Klartextbuchstabens. Im Kreuzungsfeld steht der Geheimbuchstabe.

```text:no-line-numbers
      a b c d e f g h i j k l m n o p q r s t u v w x y z
   A  A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
   B  B C D E F G H I J K L M N O P Q R S T U V W X Y Z A
   C  C D E F G H I J K L M N O P Q R S T U V W X Y Z A B
   D  D E F G H I J K L M N O P Q R S T U V W X Y Z A B C
   E  E F G H I J K L M N O P Q R S T U V W X Y Z A B C D
   …
   K  K L M N O P Q R S T U V W X Y Z A B C D E F G H I J
   …
   Y  Y Z A B C D E F G H I J K L M N O P Q R S T U V W X
```
Beispiel: Zeile **K**, Spalte **h** → **R**.
:::

## Warum ist Vigenère ein Substitutionsverfahren?

::: info Merke: Substitutionsverfahren
Auch bei Vigenère wird jeder Buchstabe durch einen **anderen ersetzt** (lat. *substituere* = ersetzen) und **bleibt an seiner Stelle**. Der Unterschied zu Cäsar: Nicht alle Buchstaben werden gleich weit verschoben, sondern jeder nach seinem Schlüsselbuchstaben.
:::

## Ist Vigenère sicher?

Bei einem Schlüsselwort mit 5 Buchstaben gibt es schon 26⁵ ≈ **12 Millionen** Schlüssel. Von Hand probiert die niemand alle aus. Im 19. Jahrhundert fanden Charles Babbage und Friedrich Kasiski trotzdem einen Weg: Weil sich das Schlüsselwort **wiederholt**, wiederholen sich auch Muster im Geheimtext. Daraus kann man die Länge des Schlüsselworts erraten und den Text in mehrere Cäsar-Rätsel zerlegen. Für einen Computer ist das heute kein Problem.

::: tip Gut zu wissen
Ist das Schlüsselwort **genauso lang wie die Nachricht**, völlig zufällig und wird **nur ein einziges Mal** benutzt, kann man den Geheimtext nachweislich nicht knacken. Dieses Verfahren heißt **One-Time-Pad**.
:::

## Aufgaben

1. Verschlüssle `geheim` mit dem Schlüsselwort `BOB`.
2. Verschlüssle `eeee` mit dem Schlüsselwort `KEY`. Was fällt dir auf? Vergleiche mit Cäsar.
3. Entschlüssle `IOVESPEU` mit dem Schlüsselwort `ABC`.
4. Warum ist das Schlüsselwort `AAA` eine schlechte Wahl?

::: details Lösungen
1. `geheim` → `HSIFWN` (Verschiebungen 1, 14, 1, 1, 14, 1)
2. `eeee` → `OICO`: Derselbe Buchstabe wird zu verschiedenen Geheimbuchstaben. Bei Cäsar wäre es viermal derselbe.
3. `IOVESPEU` → `internet`
4. `A` bedeutet Verschiebung 0. Der Geheimtext wäre gleich dem Klartext.
:::

**Weiter:** Bei der [Skytale](./skytale) werden die Buchstaben nicht ersetzt, sondern umgestellt.
