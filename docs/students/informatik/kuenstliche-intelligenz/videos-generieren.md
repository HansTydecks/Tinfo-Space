---
title: "Generative KI: Videos"
description: "Wie KI Videos erzeugt: ein Video als Folge von Einzelbildern, gemeinsames Entrauschen für stimmige Bewegungen, typische Fehler und Deepfakes."
---

# Generative KI: Videos

Ein Video ist im Grunde ein **Daumenkino**: viele Einzelbilder, die schnell hintereinander gezeigt werden, meist 24 bis 30 pro Sekunde. Wenn eine KI schon Bilder erzeugen kann (siehe [Generative KI: Bilder](./bilder-generieren)), könnte sie doch einfach viele Bilder nacheinander malen?

## Das Problem: Die Bilder müssen zusammenpassen

Genau das klappt nicht. Ein Bildgenerator startet für jedes Bild mit neuem Rauschen und findet darin jedes Mal etwas anderes. Jedes Einzelbild sieht dann gut aus, aber im Film springt alles hin und her: Der Ball wechselt die Farbe, der Baum verschwindet, der Himmel flackert. Probiere es aus:

<KiGrafik art="daumenkino" />

Videogeneratoren entrauschen deshalb **alle Bilder eines Clips gemeinsam**. Das Modell betrachtet dabei nicht nur, was **in** einem Bild zusammenpasst, sondern auch, was **zwischen** benachbarten Bildern zusammenpasst. Trainiert wird es mit sehr vielen Videos und ihren Beschreibungen. So lernt es, wie sich Dinge typischerweise **bewegen**: Ein Ball fällt nach unten, Wasser fließt, eine Person dreht den Kopf.

::: info Merke: Videogenerierung
Ein Videogenerator erzeugt **viele Einzelbilder gleichzeitig** aus Rauschen. Damit das Video nicht flackert, achtet er darauf, dass die Bilder **zeitlich zusammenpassen**. Das ist viel schwieriger und braucht viel mehr Rechenleistung als ein einzelnes Bild.
:::

## Typische Fehler

Auch ein Videogenerator kennt keine Physik. Er hat nur gelernt, wie Bewegungen **meistens aussehen**. Deshalb tauchen Gegenstände plötzlich auf oder verschwinden, Menschen haben beim Gehen auf einmal drei Beine, ein Glas geht kaputt, ohne dass etwas passiert ist, oder ein Hund läuft durch einen Zaun hindurch. Je länger ein Video ist, desto schwerer ist es, alles stimmig zu halten.

## Deepfakes

Mit ähnlichen Verfahren lassen sich auch Videos **echter Menschen** fälschen: Man legt ein fremdes Gesicht über ein Video oder lässt jemanden Dinge sagen, die er nie gesagt hat. Solche Fälschungen heißen **Deepfakes**. Sie können Spaß machen, etwa in Filmen, aber auch großen Schaden anrichten, wenn jemand bloßgestellt oder eine Falschnachricht verbreitet wird. Wie man damit umgehen kann, besprechen wir bei [KI & Gesellschaft](./ki-und-gesellschaft).

Wie KI Töne und Musik erzeugt, erfährst du bei [Generative KI: Musik](./musik-generieren).

<small>📖 Zum Weiterlesen: [logo!: KI-Fake-Videos entlarven](https://www.logo.de/ki-videos-reporter-johannes-100.html)</small>
