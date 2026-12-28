---
title: "Unüberwachtes Lernen"
description: "Unsupervised Learning: Gruppen in unbeschrifteten Daten finden. Affen suchen Bananenbäume, Vektorquantisierung Schritt für Schritt, k-Means und Bildkompression mit Farbgruppen."
---

# Unüberwachtes Lernen

Beim bestärkenden Lernen gibt es Belohnungen, beim überwachten Lernen die richtigen Antworten. Was aber, wenn wir **nur Daten** haben und sonst gar nichts? Dann kann ein Computer trotzdem etwas lernen: Er findet **Gruppen**, an die vorher niemand gedacht hat.

## Einstieg: Affen suchen Bananenbäume

Im Dschungel wachsen Bananenbäume nicht gleichmäßig verteilt, sondern **in Gruppen**. Drei Affenfamilien wollen ihr Nest jeweils möglichst nah an „ihrer“ Baumgruppe bauen. Das Problem: Niemand weiß, wo die Gruppen liegen.

Kundschafter melden nach und nach einzelne **Sichtungen** („Bananenbaum bei 34 | 58“). Die Affen haben ein schlechtes Gedächtnis: Jede Sichtung hören sie **nur einmal**, aufschreiben können sie nichts. Nach jeder Meldung darf eine Familie ihr Nest verschieben.

::: tip Spiel es online: Affen suchen Bananenbäume
Auf **[affen.tinfo.space](https://affen.tinfo.space/)** spielst du genau das: Du schiebst die Nester selbst und vergleichst dich am Ende mit dem Computer.
**So spielst du:**
1. Wähle „Einfach“ und schaue dir die Startpositionen der Familien an.
2. Verschiebe nach jeder Sichtung **eine** Familie. Welche nimmst du, und wie weit schiebst du sie?
3. Achte in der Auswertung darauf, wie der Computer es macht und ob er besser ist als du.
:::

::: details Ohne Computer: die Brettspiel-Version
Die Idee stammt aus dem Spiel **Goldrausch** von Stefan Seegerer (Projekt SnAIp): Statt Bananenbäumen gibt es Goldfunde, statt Affenfamilien drei Grabungsteams. Karte, Datenkärtchen und Lösungsfolie gibt es kostenlos auf [computingeducation.de](https://computingeducation.de/proj-snaip-B/).
:::

## Was ist unüberwachtes Lernen?

::: info Merke: Unüberwachtes Lernen (Unsupervised Learning)
Beim **unüberwachten Lernen** bekommt das Lernverfahren **nur Rohdaten**: keine Beschriftungen (wie beim überwachten Lernen) und keine Belohnungen (wie beim bestärkenden Lernen). Es sucht selbstständig **Ähnlichkeiten, Gruppen (Cluster) und Ausreißer** und macht so Zusammenhänge sichtbar, die man vorher nicht kannte.
:::

## Das Verfahren: Vektorquantisierung

Viele Spielerinnen und Spieler finden von selbst eine Regel, die erstaunlich gut funktioniert. Sie heißt **Vektorquantisierung**. Die Affenfamilien sind dabei die **Prototypen**: Jeder Prototyp steht stellvertretend für eine Gruppe.

::: info Merke: Vektorquantisierung
1. Setze k Prototypen **zufällig** auf die Karte (hier k = 3 Affenfamilien).
2. Für jeden neuen Datenpunkt:
   - Suche den **nächstgelegenen** Prototyp.
   - Verschiebe ihn **den halben Weg** in Richtung des Datenpunkts.
:::

Verfolge Schritt für Schritt, wie die Familien wandern:

<KiGrafik art="vq" />

Nach vielen Sichtungen liegen die Nester meist ungefähr **in der Mitte der Baumgruppen**. Niemand hat den Affen gesagt, wo diese Gruppen sind: Das Verfahren hat sie **selbst gefunden**.

::: details Warum sind manche Bäume „falsch“ gefärbt?
Vielleicht ist dir aufgefallen: Ein Baum ist blau umrandet, obwohl am Ende das rote Nest viel näher ist. Und das blaue Nest ist inzwischen ganz woanders. Was stimmt denn nun?

Die Farbe beim Sichten ist **kein Namensschild**, sondern eher ein **Fußabdruck**. Sie zeigt nur, welche Familie sich **in diesem Moment** auf den Baum zubewegt hat, weil sie gerade am nächsten war. Danach vergessen die Affen den Baum sofort wieder. Niemand merkt sich, zu welcher Familie er gehört.

Weil die Nester danach weiterwandern, kann sich das später ändern. Zu welcher Gruppe ein Baum **am Ende** gehört, entscheidet deshalb nur eine Frage: **Welches Nest ist ihm jetzt am nächsten?** Schalte oben bei „Baum-Farbe“ auf „nächstes Nest jetzt“ und vergleiche. Am Ende der Animation passiert das automatisch.

Genau dieses Problem löst k-Means (weiter unten): Dort werden **alle** Punkte nach jeder Verschiebung **neu zugeordnet**, so lange, bis sich nichts mehr ändert.
:::

## Warum klappt es nicht immer?

Klicke oben mehrmals auf „Neuer Wald“. Manchmal landet ein Nest **zwischen zwei Gruppen** oder eine Familie geht ganz leer aus. Das liegt an zwei Dingen:
- **Startpositionen:** Steht eine Familie am Anfang ungünstig, ist sie nie die nächste und bewegt sich gar nicht.
- **Reihenfolge:** Kommen zufällig mehrere Sichtungen aus derselben Gegend hintereinander, wird ein Nest weit weggezogen.

Ideen, wie man das Verfahren **verbessern** kann:
- **mehrere Durchgänge** mit denselben Daten
- eine **kleiner werdende Schrittweite**: am Anfang große Sprünge, später nur noch kleine Korrekturen (probiere es oben aus)
- mehrere Versuche mit verschiedenen Startpositionen und den besten behalten

## Wie viele Gruppen gibt es?

Das Verfahren braucht die Zahl k als Vorgabe. Aber woher soll man wissen, wie viele Gruppen in den Daten stecken? Darauf gibt es **keine allgemeine Antwort**: Sie hängt davon ab, was man mit dem Ergebnis vorhat. Ein Busunternehmen, das Haltestellen plant, wählt k danach, wie viele Haltestellen es einrichten kann, eine Marketingabteilung nach der Zahl der Kundengruppen, die sie unterscheiden kann.

## k-Means

Das bekannteste Verfahren des unüberwachten Lernens arbeitet sehr ähnlich, betrachtet aber **alle Daten auf einmal**:

1. Wähle k **Zentren** zufällig.
2. Ordne jeden Datenpunkt dem **nächstgelegenen** Zentrum zu.
3. Verschiebe jedes Zentrum in den **Mittelpunkt** (Mittelwert) „seiner“ Punkte.
4. Wiederhole Schritt 2 und 3, bis sich die Zentren kaum noch bewegen.

Die Einstellung „kleiner werdend“ oben ist übrigens genau die Variante von k-Means, die die Punkte **einzeln nacheinander** verarbeitet: Jede Familie sitzt dann immer im Mittelpunkt aller Bäume, die sie bisher angezogen haben.

## Mehr als zwei Dimensionen: Bilder mit wenigen Farben

Auf der Karte hat jeder Punkt zwei Werte (x und y). Das Verfahren funktioniert aber genauso mit **mehr Dimensionen**. Ein Pixel hat zum Beispiel drei Werte: Rot, Grün und Blau. Jedes Pixel ist also ein Punkt in einem dreidimensionalen Farbraum.

Sucht man in diesem Raum k Gruppen und färbt jedes Pixel in der Farbe seines Zentrums, braucht das Bild nur noch **k Farben**. So lassen sich Bilder verkleinern (*Bildkompression*):

<KiGrafik art="farben" />

Wie die Pixel als Punktwolke im Farbraum aussehen, zeigt die [3D-Visualisierung von Stefan Seegerer](https://www.stefanseegerer.de/vq-visualization-3d/).

## Anwendungen

- **Kundengruppen** erkennen (z. B. „Schnäppchenjäger“, „Markentreue“) und „Kunden, die das kauften, kauften auch …“
- **Haltestellen planen**: Wohnorte aller Schülerinnen und Schüler gruppieren, ein Prototyp = eine Bushaltestelle
- **Auffälliges erkennen**: Ein Kreditkarten-Einkauf oder Netzwerkverkehr, der zu keiner Gruppe passt, ist verdächtig (Betrug, Cyberangriff)
- **Bilder** mit wenigen Farben speichern, Fotos nach Gesichtern sortieren

## Woher wissen wir, dass das Ergebnis stimmt?

| | Wie prüft man, ob das Modell gut ist? |
|---|---|
| **Bestärkendes Lernen** | Gewinnt der Agent oft? Bekommt er viel Belohnung? |
| **Überwachtes Lernen** | Wie viele **neue**, beschriftete Daten ordnet das Modell richtig ein? |
| **Unüberwachtes Lernen** | **Schwierig:** Es gibt keine richtige Antwort zum Vergleichen. Sind die gefundenen Gruppen sinnvoll? Gibt es überhaupt Gruppen? |

Gerade das macht unüberwachtes Lernen spannend: Es findet Muster, auf die wir selbst vielleicht nie gekommen wären. Ob diese Muster **etwas bedeuten**, müssen am Ende Menschen beurteilen.

## Vergleich mit überwachtem Lernen

| Überwachtes Lernen | Unüberwachtes Lernen |
|---|---|
| Daten **mit** Beschriftung („beißt“ / „beißt nicht“) | Daten **ohne** Beschriftung (nur Sichtungen) |
| Ziel: neue Daten **einer bekannten Kategorie zuordnen** | Ziel: **unbekannte Gruppen** oder Ausreißer entdecken |
| Beispiel: [Affen-Spiel mit Entscheidungsbäumen](./ueberwachtes-lernen) | Beispiel: [Affen suchen Bananenbäume](https://affen.tinfo.space/) |

::: tip Quelle
Diese Seite folgt der Unterrichtsreihe [SnAIp, Teil B: Unsupervised Learning](https://computingeducation.de/proj-snaip-B/) von Stefan Seegerer und Kolleg:innen. Dort gibt es auch eine Programmierumgebung in Snap!, in der man die Vektorquantisierung selbst baut.
:::

<small>📖 Zum Weiterlesen: [Elements of AI: Die Arten maschinellen Lernens](https://course.elementsofai.com/de/4/1/)</small>
