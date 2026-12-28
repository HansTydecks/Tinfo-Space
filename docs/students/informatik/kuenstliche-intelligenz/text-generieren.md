---
title: "Generative KI: Text"
description: "Wie Chatbots Texte schreiben: selbstüberwachtes Lernen, Wortvorhersage mit Wahrscheinlichkeiten und Temperatur, Tokens, der Wortraum und die drei Trainingsphasen eines Sprachmodells."
---

# Generative KI: Text

Bisher haben unsere Modelle **eingeordnet**: beißt oder beißt nicht, Apfel oder Birne. **Generative KI** erzeugt dagegen **neue Inhalte**: Texte, Bilder, Videos oder Musik, meist aus einer Texteingabe, dem **Prompt**. Auf dieser Seite geht es um Text, also um Chatbots wie ChatGPT.

Dahinter stecken keine Zaubertricks, sondern Ideen, die du schon kennst, nur in riesigem Maßstab.

## Der Trick: Daten, die sich selbst beschriften

Für überwachtes Lernen braucht man Beispiele **mit** der richtigen Antwort. Für Milliarden Sätze kann das niemand von Hand machen. Die Lösung: Der Computer **versteckt selbst** ein Wort und versucht, es zu erraten. Die richtige Antwort steht ja im Originaltext.

<KiGrafik art="lueckentext" />

Bei Chatbots wie ChatGPT ist das versteckte Wort immer das **nächste** Wort: Das Modell sieht den Anfang eines Textes und soll erraten, wie er weitergeht.

::: info Merke: Selbstüberwachtes Lernen (Self-supervised Learning)
Beim **selbstüberwachten Lernen** erzeugt der Computer die Beschriftungen **aus den Daten selbst**, z. B. indem er Wörter versteckt und sie danach erraten muss. So kann ein Modell aus riesigen Mengen **unbeschrifteter** Texte oder Bilder lernen.
:::

## Wort für Wort

Ein Sprachmodell macht im Kern immer dasselbe: Es berechnet, welches Wort **wahrscheinlich als Nächstes** kommt, hängt es an und wiederholt das, Wort für Wort, bis die Antwort fertig ist.

<KiGrafik art="naechstes-wort" />

Probiere mehrmals „Würfeln“ mit derselben Temperatur. Das Modell nimmt **nicht immer** das wahrscheinlichste Wort, sondern würfelt nach den Wahrscheinlichkeiten. Deshalb bekommst du auf dieselbe Frage nicht immer dieselbe Antwort. Die **Temperatur** regelt, wie viel Zufall erlaubt ist.

::: tip Genau genommen: Tokens
Echte Sprachmodelle arbeiten nicht mit ganzen Wörtern, sondern mit **Tokens**: häufigen Wörtern und Wortstücken („Bananen|baum“). So kommen sie auch mit neuen oder zusammengesetzten Wörtern zurecht.
:::

## Wie „versteht“ ein Modell Wörter? Der Wortraum

Ein Computer rechnet mit Zahlen. Deshalb bekommt jedes Wort eine **Position** in einem Raum, eine Liste von Zahlen (*Embedding*). Die Positionen lernt das Modell beim Training selbst: Wörter, die in **ähnlichen Sätzen** vorkommen, landen **nah beieinander**.

<KiGrafik art="wortraum" />

## Vom Textfortsetzer zum Chatbot

Ein Modell, das nur gelernt hat, Texte fortzusetzen, ist noch kein hilfreicher Assistent. Fragst du es „Wie backe ich einen Kuchen?“, schreibt es vielleicht einfach weitere Fragen dazu, so wie in einem Forum. Deshalb wird es in **drei Phasen** trainiert, und jede nutzt eine Lernart, die du schon kennst:

<KiGrafik art="trainingsphasen" />

## Wo Sprachmodelle danebenliegen

Weil ein Sprachmodell Wort für Wort das Wahrscheinliche aneinanderreiht, kann es Quellen, Zahlen oder Zitate erfinden, die es nie gab, und klingt dabei genauso sicher wie bei richtigen Antworten. Wichtige Aussagen solltest du deshalb immer selbst nachprüfen.

::: info Merke: Halluzinationen
Ein Sprachmodell **„weiß“ nicht, was wahr ist**. Es erzeugt Texte, die **wahrscheinlich klingen**. Deshalb können Antworten flüssig, überzeugend **und trotzdem falsch** sein. Solche erfundenen Inhalte heißen *Halluzinationen*.
:::

Wie du bessere Antworten bekommst, erfährst du beim [Prompting](./prompting). Wie Bilder entstehen, zeigt [Generative KI: Bilder](./bilder-generieren). Mehr Details findest du im Informatikbuch zu [selbstüberwachtem Lernen](https://buch.informatik.cc/ki/self-supervised) und [Textgenerierung](https://buch.informatik.cc/ki/llm).

<small>📖 Zum Weiterlesen: [Die Maus: Wie schreibt eine KI Texte?](https://www.planet-schule.de/schwerpunkt/kuenstliche-intelligenz/wie-schreibt-ki-texte-kuenstliche-intelligenz-maus-sachgeschichten-film-100.html)</small>
