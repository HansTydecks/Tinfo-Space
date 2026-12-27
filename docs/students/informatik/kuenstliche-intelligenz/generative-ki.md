---
title: "Generative KI"
description: "Wie KI Texte und Bilder erzeugt: selbstüberwachtes Lernen, Wortvorhersage mit Wahrscheinlichkeiten, Wortraum, die drei Trainingsphasen eines Chatbots und das Entrauschen bei Bildgeneratoren."
---

# Generative KI

Bisher haben unsere Modelle **eingeordnet**: beißt oder beißt nicht, Apfel oder Birne. **Generative KI** erzeugt dagegen **neue Inhalte**: Texte, Bilder, Musik oder Videos, meist aus einer Texteingabe, dem **Prompt**.

Dahinter stecken keine neuen Zaubertricks, sondern Ideen, die du schon kennst, nur in riesigem Maßstab.

## Der Trick: Daten, die sich selbst beschriften

Für überwachtes Lernen braucht man Beispiele **mit** der richtigen Antwort. Für Milliarden Sätze kann das niemand von Hand machen. Die Lösung: Der Computer **versteckt selbst** ein Wort und versucht, es zu erraten. Die richtige Antwort steht ja im Originaltext.

<KiGrafik art="lueckentext" />

::: info Merke: Selbstüberwachtes Lernen (Self-supervised Learning)
Beim **selbstüberwachten Lernen** erzeugt der Computer die Beschriftungen **aus den Daten selbst**, z. B. indem er Wörter versteckt und sie danach erraten muss. So kann ein Modell aus riesigen Mengen **unbeschrifteter** Texte oder Bilder lernen.
:::

## Text aus Text: Wort für Wort

Ein Sprachmodell wie ChatGPT macht im Kern immer dasselbe: Es berechnet, welches Wort **wahrscheinlich als Nächstes** kommt, hängt es an und wiederholt das, Wort für Wort, bis die Antwort fertig ist.

<KiGrafik art="naechstes-wort" />

Probiere mehrmals „Würfeln“ mit derselben Temperatur. Das Modell nimmt **nicht immer** das wahrscheinlichste Wort, sondern würfelt nach den Wahrscheinlichkeiten. Deshalb bekommst du auf dieselbe Frage nicht immer dieselbe Antwort. Die **Temperatur** regelt, wie viel Zufall erlaubt ist.

::: tip Genau genommen: Tokens
Echte Sprachmodelle arbeiten nicht mit ganzen Wörtern, sondern mit **Tokens**: häufigen Wörtern und Wortstücken („Bananen|baum“). So kommen sie auch mit neuen oder zusammengesetzten Wörtern zurecht.
:::

## Wie „versteht“ ein Modell Wörter? Der Wortraum

Ein Computer rechnet mit Zahlen. Deshalb bekommt jedes Wort eine **Position** in einem Raum, eine Liste von Zahlen (*Embedding*). Die Positionen lernt das Modell beim Training selbst: Wörter, die in **ähnlichen Sätzen** vorkommen, landen **nah beieinander**.

<KiGrafik art="wortraum" />

## Vom Textfortsetzer zum Chatbot

Ein Modell, das nur gelernt hat, Texte fortzusetzen, ist noch kein hilfreicher Assistent. Fragst du es „Wie backe ich einen Kuchen?“, schreibt es vielleicht einfach weitere Fragen dazu. Deshalb wird es in **drei Phasen** trainiert, und jede nutzt eine Lernart, die du schon kennst:

<KiGrafik art="trainingsphasen" />

::: info Merke
Ein Sprachmodell **„weiß“ nicht, was wahr ist**. Es erzeugt Texte, die **wahrscheinlich klingen**. Deshalb können Antworten flüssig, überzeugend **und trotzdem falsch** sein. Solche erfundenen Inhalte heißen *Halluzinationen*.
:::

## Bilder aus Text: Entrauschen

Bildgeneratoren lernen ebenfalls selbstüberwacht, mit Millionen Bildern **und ihren Beschreibungen** aus dem Internet (z. B. Bildunterschriften und Alternativtexte).

- **Training:** Ein Bild wird Schritt für Schritt mit immer mehr **Rauschen** (zufälligen Pixeln) überdeckt. Das Modell lernt, **einen** dieser Schritte rückgängig zu machen: aus einem etwas verrauschten Bild ein etwas klareres. Die richtige Antwort kennt der Computer, denn er hat das Rauschen ja selbst hinzugefügt.
- **Generieren:** Das Modell startet mit **reinem Rauschen** und entrauscht es in vielen kleinen Schritten. Der Prompt lenkt dabei, **was** im Rauschen „gefunden“ wird.

<KiGrafik art="rauschen" />

::: tip Bild im Kopf
Es ist, als würdest du in Wolken ein Gesicht erkennen und die Wolke Stück für Stück so umformen, dass das Gesicht immer deutlicher wird.
:::

## Überblick

| | Sprachmodell | Bildgenerator |
|---|---|---|
| **Eingabe** | Prompt (Text) | Prompt (Text) |
| **Trainingsdaten** | riesige Mengen Text | Bilder mit Beschreibung |
| **Selbstüberwachte Aufgabe** | verstecktes oder nächstes Wort erraten | Rauschen Schritt für Schritt entfernen |
| **Generieren** | Wort für Wort, mit etwas Zufall | vom Rauschen zum Bild, gesteuert durch den Prompt |
| **Typischer Fehler** | erfundene Fakten (Halluzinationen) | sechs Finger, verdrehte Schrift |

## Weiterlesen

- [Prompting](./prompting): So bekommst du bessere Ergebnisse
- [KI & Gesellschaft](./ki-und-gesellschaft): Was generierte Inhalte für unser Vertrauen bedeuten
- Mehr Details: [Informatikbuch: Selbstüberwachtes Lernen](https://buch.informatik.cc/ki/self-supervised), [Textgenerierung](https://buch.informatik.cc/ki/llm) und [Bildgenerierung](https://buch.informatik.cc/ki/stable-diffusion)
