---
title: "KI Oberstufe · 3 · Wie gut ist unsere Regel?"
---
# 3 · Wie gut ist unsere Regel?

> Zwei Regeln treffen alle Trainingsfälle. Welche würdest du einsetzen?

**Dein Ziel** · Du kannst ein Modell aus eigenen Daten entwickeln und an zurückgehaltenen Fällen prüfen.

## Dein Versuch

Zeichnet zwölf Tiere mit den Merkmalen Farbe und Form. Ein Team legt verdeckt eine Bissregel fest und beschriftet die Karten. Haltet vier Karten verdeckt zurück. Das andere Team baut aus acht Beispielen einen Entscheidungsbaum und schreibt ihn vor dem Test auf.

[Tinfo](/students/informatik/kuenstliche-intelligenz/ueberwachtes-lernen) · [Mini-Zoo](/students/informatik/kuenstliche-intelligenz/ki-werkstatt#stunde-4) · [AB02 · Vom Datensatz zur Entscheidung](/ab/informatik/oberstufe/AB02.pdf) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf)

::: details Ein Tipp für den nächsten Schritt
Schreibe pro Zeile zwei Merkmale und ein getrenntes Ziel. Verzweige nach einem Merkmal.
:::

## Vergleichen und erklären

<KiGrafik art="entscheidungsbaum" />

Vergleicht mit dem Mini-Zoo. Zählt Testtreffer, benennt einen Fehler und plant genau eine Verbesserung. Für einen zweiten Test vier neue Karten austauschen.

::: details Kontrolle nach dem Versuch
Im Mini-Zoo passen Farbe und Form zuerst gleich gut. Ein blaues rundes Tier mit Biss trennt die Regeln. Ein Baum mit der Frage „rund?“ kann die Farbe ignorieren. Drei von vier Treffern ergeben 75 Prozent.
:::

## Weiterdenken

Vergleiche Baum und Mehrheitsregel an sieben harmlosen Tieren und einem beißenden Tier. Der Baum erkennt den Biss und irrt bei zwei harmlosen.

::: details Lösungsweg prüfen
Mehrheit trifft 7/8, Baum 6/8. Bei zehn Kostenpunkten je übersehenem Biss und einem je Fehlalarm kostet die Mehrheit 10, der Baum 2. Die Zielwahl verändert das Urteil.
:::

**Ohne Hilfe** · Warum werden Testkarten vor dem Training getrennt?

::: details Kurzcheck
Nur so beeinflussen ihre Lösungen die Modellwahl zunächst nicht.
:::

[← Stunde 2](./stunde-02) · [Übersicht](./index) · [Stunde 4 →](./stunde-04)
