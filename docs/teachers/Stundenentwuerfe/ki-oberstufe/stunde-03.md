---
title: "KI Oberstufe · Stunde 3 · Wie gut ist unsere Regel?"
aside: false
---
# Stunde 3 · Wie gut ist unsere Regel?

**Ziel** · Die Lernenden können ein Modell aus eigenen Daten entwickeln und an zurückgehaltenen Fällen prüfen.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Drei Arten der Rückmeldung](./stunde-02).

**Vorbereitung** · Zwölf Blankokarten je Gruppe und vier neue Testkarten. Die Kartenstudie ist die Hauptaufgabe. AB 2 dient als Transfer für zuhause. Testkarte bis zur Prognose verdecken. E ist intakt, F defekt.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-03) · [Tinfo](/students/informatik/kuenstliche-intelligenz/ueberwachtes-lernen) · [Mini-Zoo](/students/informatik/kuenstliche-intelligenz/ki-werkstatt#stunde-4) · [AB02 · Vom Datensatz zur Entscheidung](/ab/informatik/oberstufe/AB02.pdf) ([Lösung](/ab/informatik/oberstufe/AB02_Loesung.pdf)) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf))

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Zwei Regeln treffen alle Trainingsfälle. Welche würdest du einsetzen? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Zeichnet zwölf Tiere mit den Merkmalen Farbe und Form. Ein Team legt verdeckt eine Bissregel fest und beschriftet die Karten. Haltet vier Karten verdeckt zurück. Das andere Team baut aus acht Beispielen einen Entscheidungsbaum und schreibt ihn vor dem Test auf. | Tandem |
| 22–32 | Auswertung | Vergleicht mit dem Mini-Zoo. Zählt Testtreffer, benennt einen Fehler und plant genau eine Verbesserung. Für einen zweiten Test vier neue Karten austauschen. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Warum werden Testkarten vor dem Training getrennt? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

Im Mini-Zoo passen Farbe und Form zuerst gleich gut. Ein blaues rundes Tier mit Biss trennt die Regeln. Ein Baum mit der Frage „rund?“ kann die Farbe ignorieren. Drei von vier Treffern ergeben 75 Prozent.

**Stolperstelle** · „Nach Korrektur testen wir wieder auf denselben Karten.“ Bereits genutzte Fälle als Entwicklungsdaten markieren.

**Einzelcheck** · Nur so beeinflussen ihre Lösungen die Modellwahl zunächst nicht.

## Differenzierung

- **Hilfsimpuls** · Schreibe pro Zeile zwei Merkmale und ein getrenntes Ziel. Verzweige nach einem Merkmal.
- **Bei Zeitdruck** · AB 2 Aufgabe 3 ins Laborheft auslagern. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Was passiert bei zwei identischen Merkmalszeilen mit verschiedenen Zielen? **Erwartung** · Eine feste Entscheidung aus diesen Merkmalen verfehlt mindestens ein Ziel.
- **Vertiefung · 8–15 Minuten** · Vergleiche Baum und Mehrheitsregel an sieben harmlosen Tieren und einem beißenden Tier. Der Baum erkennt den Biss und irrt bei zwei harmlosen.

**Lösung zur Vertiefung** · Mehrheit trifft 7/8, Baum 6/8. Bei zehn Kostenpunkten je übersehenem Biss und einem je Fehlalarm kostet die Mehrheit 10, der Baum 2. Die Zielwahl verändert das Urteil.

[← Stunde 2](./stunde-02) · [Übersicht](./index) · [Stunde 4 →](./stunde-04)
