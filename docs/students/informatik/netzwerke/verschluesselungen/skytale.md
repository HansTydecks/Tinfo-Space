---
title: "Skytale"
description: "Die Skytale der Spartaner: Nachrichten mit einem Stab verschlüsseln, warum sie ein Transpositionsverfahren ist, mit Animation, Bastelanleitung und Aufgaben."
---

# Skytale <Badge type="tip" text="Klasse 8" />

Die **Skytale** ist eines der ältesten bekannten Verschlüsselungsverfahren. Schon vor rund 2500 Jahren nutzten die **Spartaner** im antiken Griechenland einen Holzstab, um geheime Befehle zu übermitteln.

## So funktioniert es

1. Ein schmaler **Lederstreifen** wird eng und ohne Lücken um einen **Stab** gewickelt.
2. Die Nachricht wird **längs des Stabs** auf den Streifen geschrieben, Zeile für Zeile.
3. Der Streifen wird **abgewickelt**. Jetzt stehen die Buchstaben scheinbar wild durcheinander.
4. Der Bote trägt den Streifen z. B. als Gürtel. Wer einen **gleich dicken Stab** hat, wickelt ihn wieder auf und kann lesen.

Der **Schlüssel** ist die **Dicke des Stabs**: Sie bestimmt, wie viele Buchstaben auf eine Umdrehung passen.

<KryptoAnimation verfahren="skytale" />

## Auf Papier: das Raster

Ohne Stab geht es mit einem Raster. Die Zahl der **Zeilen** entspricht der Stabdicke.

```text:no-line-numbers
Klartext: geheimes treffen,  Schlüssel: 3 Zeilen

  zeilenweise schreiben:     spaltenweise lesen:
  g e h e i                  ↓ ↓ ↓ ↓ ↓
  m e s t r                  G M E | E E F | H S F | E T E | I R N
  e f f e n

Geheimtext: GMEEEFHSFETEIRN
```

**Entschlüsseln:** Schreibe den Geheimtext **spaltenweise** in ein Raster mit 3 Zeilen und lies ihn **zeilenweise**. Bleiben am Ende Felder frei, füllt man beim Verschlüsseln mit `X` auf.

::: info Merke: Skytale
- **Verschlüsseln:** Klartext **zeilenweise** ins Raster schreiben, Geheimtext **spaltenweise** lesen.
- **Entschlüsseln:** Geheimtext **spaltenweise** ins Raster schreiben, Klartext **zeilenweise** lesen.
- **Schlüssel:** die Anzahl der Zeilen (die Dicke des Stabs).
:::

## Warum ist die Skytale ein Transpositionsverfahren?

::: info Merke: Transpositionsverfahren
*Transponere* ist Latein und heißt **versetzen, umstellen**. Bei der Skytale wird **kein einziger Buchstabe ersetzt**. Im Geheimtext `GMEEEFHSFETEIRN` stehen genau die Buchstaben von `geheimes treffen`. Nur ihre **Reihenfolge** ist anders. Die Buchstaben werden also **an andere Stellen versetzt**.
:::

| | Cäsar, Vigenère | Skytale |
|---|---|---|
| Buchstaben im Geheimtext | **andere** als im Klartext | **dieselben** wie im Klartext |
| Reihenfolge | bleibt | wird **umgestellt** |
| Familie | Substitution | **Transposition** |

::: warning Die Schwäche
Es gibt nur wenige sinnvolle Stabdicken. Eve probiert einfach 2, 3, 4, 5 … Zeilen aus, bis ein lesbarer Text entsteht. Außerdem verrät die Buchstabenhäufigkeit sofort, dass es deutscher Text ist, der nur umgestellt wurde.
:::

## Bastelanleitung: deine eigene Skytale

Du brauchst einen **Papierstreifen** (ca. 1 cm breit, 40 cm lang), **Klebeband** und einen **Stift** oder eine **Küchenrolle** als Stab.

1. Klebe den Anfang des Streifens am Stab fest und wickle ihn schräg und **ohne Lücken** auf.
2. Schreibe deine Nachricht längs des Stabs, pro Windung ein Buchstabe. Ist die Zeile voll, drehe den Stab weiter.
3. Wickle ab und gib den Streifen weiter. Wer kann ihn mit einem anderen Stift lesen?

## Aufgaben

1. Verschlüssle `morgen frei` mit einer Skytale mit **2 Zeilen**.
2. Entschlüssle `PEIAAOUMSSKK`. Der Schlüssel ist **3 Zeilen**.
3. Eve hat einen Skytale-Geheimtext abgefangen, kennt aber den Schlüssel nicht. Beschreibe, wie sie vorgehen kann.
4. Ist `KDOOR` (aus `hallo`) mit Skytale oder mit Cäsar verschlüsselt? Begründe.

::: details Lösungen
1. Raster `morge` / `nfrei` → `MNOFRRGEEI`
2. Raster `paus` / `eamk` / `iosk` → `pause am kiosk`
3. Sie probiert nacheinander 2, 3, 4 … Zeilen aus, bis ein sinnvoller Text erscheint (Brute Force).
4. Cäsar: `K`, `D`, `O`, `R` kommen in `hallo` gar nicht vor, also wurden Buchstaben **ersetzt**.
:::

**Zurück zur Übersicht:** [Verschlüsselungen](./)
