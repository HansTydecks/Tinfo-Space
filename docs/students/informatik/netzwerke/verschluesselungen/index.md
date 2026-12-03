---
title: "Verschlüsselungen – Nachrichten vor dem Abhören schützen"
description: "Warum Nachrichten im Internet abgehört werden können, was Klartext, Geheimtext und Schlüssel sind und wie sich Substitutions- und Transpositionsverfahren unterscheiden."
---

# Verschlüsselungen <Badge type="tip" text="Klasse 8" />

**Wie kann ich meine Nachrichten im Internet davor schützen, dass jemand mitliest?**

Wenn du einer Freundin eine Nachricht schickst, reist sie nicht direkt zu ihr. Sie läuft über dein WLAN, den Router, die Leitungen deines Internetanbieters und viele weitere Rechner (→ [Vernetzte Systeme](../vernetzte-systeme)). An jeder dieser Stationen könnte jemand die Datenpakete **abfangen und lesen**.

In der Kryptologie heißen die Beteiligten meist so:

| | Rolle |
|---|---|
| 👩‍💻 **Alice** | schickt die Nachricht |
| 🧑‍💻 **Bob** | soll die Nachricht empfangen |
| 🕵️ **Eve** | hört heimlich mit (engl. *eavesdropper* = Lauscher) |

## Probiere es aus

Schicke eine Nachricht von Alice zu Bob, einmal **ohne** und einmal **mit** Verschlüsselung. Achte darauf, was Eve zu sehen bekommt.

<KryptoAnimation verfahren="abhoeren" />

Das Abfangen können wir im Internet kaum verhindern. Wir können aber dafür sorgen, dass Eve mit den abgefangenen Daten **nichts anfangen kann**.

::: info Merke: Verschlüsselung
- **Klartext**: die lesbare Nachricht, z. B. `treffen um acht`
- **Geheimtext**: die verschlüsselte Nachricht, z. B. `WUHIIHQ XP DFKW`
- **Schlüssel**: das Geheimnis, mit dem Alice **verschlüsselt** und Bob **entschlüsselt**

Ein Verschlüsselungsverfahren ist eine genaue Vorschrift, die aus Klartext und Schlüssel den Geheimtext macht. Eve darf das Verfahren kennen. Solange sie den **Schlüssel nicht kennt**, kann sie die Nachricht nicht lesen.
:::

::: tip Tipp: Klartext klein, Geheimtext groß
Auf diesen Seiten schreiben wir den Klartext in **kleinen** und den Geheimtext in **GROSSEN** Buchstaben. So siehst du sofort, was was ist. Umlaute schreiben wir aus (ä → ae, ß → ss).
:::

## Zwei Familien von Verfahren

Alle Verfahren in diesem Kapitel sind schon sehr alt. Sie lassen sich in zwei Gruppen einteilen:

| | 🔁 Substitutionsverfahren | 🔀 Transpositionsverfahren |
|---|---|---|
| Name | lat. *substituere* = **ersetzen** | lat. *transponere* = **versetzen, umstellen** |
| Was passiert? | Jeder Buchstabe wird durch einen **anderen Buchstaben ersetzt**. Seine **Position bleibt gleich**. | Die Buchstaben **bleiben dieselben**, aber ihre **Reihenfolge** wird durcheinandergebracht. |
| Beispiel | `hallo` → `KDOOR` | `hallo` → `HLAOL` |
| Verfahren | [Cäsar](./caesar) · [Vigenère](./vigenere) | [Skytale](./skytale) |

::: info Merke: So erkennst du die Familie
Zähle die Buchstaben im Geheimtext. Kommen **genau dieselben Buchstaben** wie im Klartext vor, nur an anderer Stelle? Dann ist es eine **Transposition**. Stehen dort **andere Buchstaben**? Dann ist es eine **Substitution**.
:::

## Dein Weg durch das Kapitel

1. [Cäsar](./caesar): jeden Buchstaben um gleich viele Stellen verschieben
2. [Vigenère](./vigenere): wie Cäsar, aber mit einem ganzen Schlüsselwort
3. [Skytale](./skytale): die Reihenfolge der Buchstaben mit einem Stab durcheinanderbringen

## Und heute?

Die Verfahren aus diesem Kapitel kann ein Computer in Sekundenbruchteilen knacken. Die Ideen dahinter stecken aber bis heute in modernen Verfahren: Auch AES, mit dem dein Browser Webseiten verschlüsselt, **ersetzt** und **vertauscht** Daten, nur viele Runden hintereinander und mit riesigen Schlüsseln.

- Das **🔒-Schloss** in der Adresszeile (`https://`) zeigt: Die Verbindung zur Webseite ist verschlüsselt.
- Messenger mit **Ende-zu-Ende-Verschlüsselung** verschlüsseln schon auf deinem Handy. Nur das Handy der Empfängerin kann wieder entschlüsseln, nicht einmal der Server dazwischen.

## Aufgaben

1. Notiere drei Stationen, über die eine Nachricht von deinem Handy zum Handy deiner Freundin läuft. Wo könnte Eve mitlesen?
2. Entscheide: Substitution oder Transposition?
   a) `informatik` → `KPHQTOCVKM`  b) `informatik` → `IMNAFTOIRK`

::: details Lösung zu Aufgabe 2
a) **Substitution**: Es stehen andere Buchstaben da (jeder um 2 Stellen verschoben).
b) **Transposition**: Es sind genau dieselben Buchstaben (i, n, f, o, r, m, a, t, i, k), nur in anderer Reihenfolge.
:::

## Weiterlesen

- Symmetrisch, asymmetrisch und das Schlüsseltauschproblem: [Verschlüsselung](../../informationssicherheit/verschluesselung) <Badge type="tip" text="Klasse 8/9" />
- Wie man Verfahren knackt: [Kryptoanalyse](../../informationssicherheit/kryptoanalyse) <Badge type="info" text="Oberstufe" />
