---
title: "Generative KI: Bilder"
description: "Wie KI Bilder aus Text erzeugt: Training mit Bild-Text-Paaren, Entrauschen Schritt für Schritt (Diffusion), typische Fehler und das Kennzeichnen generierter Bilder."
---

# Generative KI: Bilder

Tippe „ein Fuchs mit Sonnenbrille am Strand“ ein, und wenige Sekunden später siehst du ein Bild, das es vorher nirgendwo gab. Kein Mensch hat es gemalt, kein Foto wurde zusammengeschnitten. Wie geht das?

## Lernen mit Bildern und ihren Beschreibungen

Bildgeneratoren lernen, ähnlich wie Sprachmodelle, **selbstüberwacht** (siehe [Generative KI: Text](./text-generieren)). Als Trainingsdaten dienen **Millionen bis Milliarden Bilder aus dem Internet**, jeweils mit einem passenden Text, zum Beispiel einer Bildunterschrift oder dem Alternativtext, der ein Bild für blinde Menschen beschreibt. So lernt das Modell, welche Wörter zu welchen Bildinhalten gehören.

## Der Trick: Entrauschen

Die meisten heutigen Bildgeneratoren arbeiten mit einem Verfahren namens **Diffusion**. Es hat zwei Richtungen:

- **Training:** Ein Bild wird Schritt für Schritt mit immer mehr **Rauschen** (zufälligen Pixeln) überdeckt, bis nichts mehr zu erkennen ist. Das Modell lernt, **einen** dieser Schritte rückgängig zu machen: aus einem etwas verrauschten Bild ein etwas klareres. Die richtige Antwort kennt der Computer, denn er hat das Rauschen ja selbst hinzugefügt.
- **Generieren:** Das Modell startet mit **reinem Rauschen** und entrauscht es in vielen kleinen Schritten. Der Prompt lenkt dabei, **was** im Rauschen „gefunden“ wird.

<KiGrafik art="rauschen" />

::: tip Bild im Kopf
Es ist, als würdest du in Wolken ein Gesicht erkennen und die Wolke Stück für Stück so umformen, dass das Gesicht immer deutlicher wird.
:::

Weil das Modell jedes Mal mit **neuem Zufallsrauschen** startet, entsteht beim gleichen Prompt jedes Mal ein anderes Bild.

::: info Merke: Bildgenerierung (Diffusion)
Ein Bildgenerator hat gelernt, **Rauschen schrittweise aus Bildern zu entfernen**. Zum Generieren startet er mit reinem Zufallsrauschen und entrauscht es so lange, bis ein Bild entsteht, das **zum Prompt passt**.
:::

## Typische Fehler

Ein Bildgenerator weiß nicht, wie die Welt aufgebaut ist. Er hat nur gelernt, wie Bilder **typischerweise aussehen**. Deshalb entstehen manchmal seltsame Fehler: zu viele oder verschmolzene Finger, Schrift, die aus Fantasiebuchstaben besteht, Schatten, die in die falsche Richtung fallen, oder Gegenstände, die halb in einem anderen stecken. Neuere Modelle machen solche Fehler seltener, aber verschwunden sind sie nicht.

## Echt oder generiert?

Generierte Bilder sehen oft täuschend echt aus. Man kann sie deshalb nutzen, um Menschen hereinzulegen, etwa mit einem erfundenen Foto von einem Ereignis, das nie stattgefunden hat. Darum gilt: Bevor du ein überraschendes Bild teilst, frag dich, **woher es stammt**, und suche nach einer zweiten, vertrauenswürdigen Quelle. Viele Anbieter versehen ihre Bilder inzwischen mit unsichtbaren Markierungen, und die KI-Verordnung der EU verpflichtet Firmen und alle, die KI beruflich einsetzen, täuschend echte KI-Bilder (*Deepfakes*) als künstlich erzeugt zu kennzeichnen. Wer privat Bilder erzeugt, fällt nicht darunter. Verlassen kann man sich auf eine Kennzeichnung also nicht.

Wie aus Bildern ein Film wird, erfährst du bei [Generative KI: Videos](./videos-generieren). Mehr Details findest du im [Informatikbuch: Bildgenerierung](https://buch.informatik.cc/ki/stable-diffusion).

<small>📖 Zum Weiterlesen: [Planet Schule: So erkennst du KI-Bilder](https://www.planet-schule.de/schwerpunkt/leben-in-der-digitalen-welt/erklaers-mir-mensch-oder-maschine-so-erkennst-du-ki-bilder-film-100.html)</small>
