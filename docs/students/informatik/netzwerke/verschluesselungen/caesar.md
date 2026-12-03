---
title: "Cäsar-Verschlüsselung"
description: "Die Cäsar-Verschlüsselung Schritt für Schritt: Buchstaben verschieben, ver- und entschlüsseln, warum sie ein Substitutionsverfahren ist und wie man sie knackt."
---

# Cäsar-Verschlüsselung <Badge type="tip" text="Klasse 8" />

Vor über 2000 Jahren schickte der römische Feldherr **Gaius Julius Cäsar** Befehle per Bote an seine Truppen. Fiel ein Bote dem Gegner in die Hände, sollte der mit dem Brief nichts anfangen können. Deshalb verschob Cäsar jeden Buchstaben um **3 Stellen** im Alphabet.

## So funktioniert es

Schreibe das Alphabet zweimal untereinander. Die untere Reihe verschiebst du um den Schlüssel *k*. Zu jedem Klartextbuchstaben oben liest du den Geheimbuchstaben unten ab.

```text:no-line-numbers
Klartext:   a b c d e f g h i j k l m n o p q r s t u v w x y z
k = 3       ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓
Geheimtext: D E F G H I J K L M N O P Q R S T U V W X Y Z A B C

hallo  →  KDOOR
```

Am Ende des Alphabets geht es **vorne wieder los**: x → A, y → B, z → C. Du kannst dir das Alphabet als Kreis vorstellen, wie bei einer Uhr.

<KryptoAnimation verfahren="caesar" />

::: info Merke: Cäsar-Verschlüsselung
- **Verschlüsseln:** Jeden Buchstaben um *k* Stellen **nach hinten** im Alphabet verschieben.
- **Entschlüsseln:** Jeden Buchstaben um *k* Stellen **zurück** verschieben.
- Der **Schlüssel** ist die Zahl *k*. Alice und Bob müssen ihn beide kennen.
:::

## Warum ist Cäsar ein Substitutionsverfahren?

::: info Merke: Substitutionsverfahren
*Substituere* ist Latein und heißt **ersetzen**. Bei Cäsar wird jeder Buchstabe durch einen **anderen Buchstaben ersetzt**. Er bleibt aber **an seiner Stelle** im Wort.
Aus `hallo` wird `KDOOR`: Der 1. Buchstabe bleibt der 1., der 2. bleibt der 2. … Nur die Zeichen selbst sind ausgetauscht.
:::

## Die Schwäche: nur 25 Schlüssel

Eve kennt das Verfahren. Sie weiß also: Es gibt nur die Verschiebungen 1 bis 25 (bei 26 käme der Klartext heraus). Sie probiert einfach **alle Schlüssel aus**, bis ein sinnvolles Wort erscheint. Das nennt man **Brute-Force-Angriff** (engl. *brute force* = rohe Gewalt).

```text:no-line-numbers
Geheimtext: KDOOR
k = 1:  jcnnq
k = 2:  ibmmp
k = 3:  hallo   ← ein echtes Wort!
```

Mit Papier dauert das ein paar Minuten, ein Computer schafft es in weniger als einer Millisekunde.

::: warning Noch eine Schwäche
Gleiche Klartextbuchstaben werden **immer** zum gleichen Geheimbuchstaben: Das doppelte `ll` in `hallo` wird zum doppelten `OO`. Weil im Deutschen **e** der häufigste Buchstabe ist, verrät der häufigste Buchstabe im Geheimtext oft den Schlüssel.
:::

## Aufgaben

1. Verschlüssle `schule` mit dem Schlüssel *k* = 5.
2. Entschlüssle `NSYJWSJY` mit dem Schlüssel *k* = 5.
3. Eve hat den Geheimtext `DSHU` abgefangen. Den Schlüssel kennt sie nicht. Knacke ihn mit Brute Force. *Tipp: Das Wort kommt im Kapitel „Netzwerke“ vor.*
4. Verschlüssle eine kurze Nachricht für deine Banknachbarin. Verrate ihr den Schlüssel **mündlich** und lass sie entschlüsseln.

::: details Lösungen
1. `schule` → `XHMZQJ`
2. `NSYJWSJY` → `internet`
3. Mit *k* = 7 ergibt sich `wlan`.
:::

**Weiter:** [Vigenère](./vigenere) behebt die größte Schwäche von Cäsar.
