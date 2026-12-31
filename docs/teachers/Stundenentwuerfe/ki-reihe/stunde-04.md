---
title: "KI-Reihe, Stunde 4: Gute Äffchen, böse Äffchen"
description: "Verlaufsplan für 45 Minuten, Klasse 9: Überwachtes Lernen aus Beispielen."
aside: false
---

# Stunde 4: Gute Äffchen, böse Äffchen

**Ziel:** Die Lernenden können aus Beispielen Regeln ableiten, sie an neuen Daten testen und Grenzen benennen.

**Vorbereitung:** Blaue Äffchenkarten (KI-B3.4.1, 20 Stück) in Trainings- und Testkarten trennen, Krokodilkarte zurückhalten. Alternativ Folien KI-B3.4.2. Vom Arbeitsblatt nur **Seite 1** kopieren, denn Seite 2 verrät den Goldrausch.

[Auftrag und Wahlaufgaben für die Klasse](/students/informatik/kuenstliche-intelligenz/ki-werkstatt#stunde-4) · vorab anzeigen oder ausdrucken.

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Inhalt | Sozialform | Material |
|---|---|---|---|---|
| 4 Min. | **Einstieg** | Zoo-Geschichte erzählen, zwei Äffchen vergleichen: Was unterscheidet sie? | Plenum | [AB Äffchen](/ab/informatik/AB_AeffchenUndGoldrausch.pdf){target="_blank"}, S. 1 ([Lösung](/ab/informatik/AB_AeffchenUndGoldrausch_Musterloesung.pdf){target="_blank"}) |
| 11 Min. | **Training** | Zwölf Trainingskarten hängen sortiert an der Tafel. Paare leiten Regeln ab und zeichnen den Entscheidungsbaum (A1). | Partnerarbeit | Trainingskarten, AB A1 |
| 10 Min. | **Test** | Regeln mit einem anderen Team tauschen, die acht Testkarten vorhersagen, auflösen und die Trefferquote berechnen (A2). | Gruppenarbeit | Testkarten, AB A2 |
| 9 Min. | **Diskussion** | Krokodil mit unveränderter Regel einordnen (A3). Was sagt ein perfekter Test über fremde Arten? „Böse“ und „beißt“ vergleichen. | Austausch, Plenum | Krokodilkarte, AB A3 |
| 6 Min. | **Sicherung** | Merkkasten ausfüllen, Begriffe Trainingsdaten, Testdaten und Modell auf der Seite [Überwachtes Lernen](/students/informatik/kuenstliche-intelligenz/ueberwachtes-lernen) nachlesen. | Einzelarbeit | AB, Website |
| 5 Min. | **Puffer** | Wechsel und Rückfragen, bei freier Zeit die Reserve. | nach Bedarf | Werkstatt |

</div>

## Differenzierung und Auswertung

**Bei Zeitdruck** · Nur eine Regel vorstellen lassen. Test und Krokodil beibehalten.

**Hilfsimpuls** · Betrachte zuerst nur die Augen. Prüfe bei den übrigen Karten den Mund.

**Didaktische Reserve (3–5 Min.)** · „Beißt“ oder „ist böse“ – welche Aussage lässt sich mit euren Daten überhaupt prüfen?

**Vertiefung für Leistungsstarke (8–12 Min.)** · Trainingsfälle im Mini-Zoo sind ein rotes rundes Tier mit Biss und ein blaues eckiges ohne Biss. Entwickle zwei gleich erfolgreiche Ein-Merkmal-Regeln. Zeichne eine Testkarte, die sie trennt. Was dürftest du nach der Auflösung noch behaupten?

Parallel zur Übung oder als Anschlussaufgabe einsetzen. Die gemeinsame Sicherung bleibt für alle verbindlich.

**Erwartung zum Werkstattauftrag und den Varianten** · Auch acht Treffer bei acht Karten garantieren keine Sicherheit außerhalb der Stichprobe. Verhalten ist kein moralisches Urteil. Rot und rund passen beide. Ein rotes eckiges Tier trennt die Regeln. Ein Treffer entscheidet diesen Fall, beweist aber keine allgemeine Gültigkeit.

**Hausaufgabe oder Übung:** [Überwachtes Lernen](/ab/informatik/AB_UeberwachtesLernen.pdf){target="_blank"} ([Lösung](/ab/informatik/AB_UeberwachtesLernen_Musterloesung.pdf){target="_blank"}). Vorher ansagen: anderer Zoo, andere Daten, also auch andere Regeln.

**Digitales Experiment** · Nach der eigenen Vorhersage den Mini-Zoo in der Werkstatt öffnen. Mit zwei Beispielen gewinnt bei Gleichstand die Farbe und das Testtier wird falsch eingestuft. Das blaue runde Tier verschafft der Form den Vorsprung. Zwei gleich aussehende Tiere mit verschiedenen Labels kann keine der Regeln trennen. Wer nach dem Test nachbessert, braucht für eine unabhängige Prüfung neue Fälle.

## Hinweise und Lösungen

**Aufteilung:** Training beißt: 6, 7, 8, 15. Training beißt nicht: 1, 2, 4, 9, 12, 14, 17, 18.

**Lösung Test:** 3, 5, 11 und 19 beißen, 10, 13, 16 und 20 beißen nicht. Regel: Ein Äffchen beißt, wenn es **X-Augen** hat **oder mit geschlossenem Mund lächelt**. Andere Regeln sind erlaubt, solange sie zu den Trainingskarten passen. Dann sinkt eventuell die Trefferquote, und genau das ist lehrreich.

**Hilfe:** Karte 06 neben 02 halten und 08 neben 04. Nur der Mund ist anders.

**Krokodil:** Es wird als „beißt nicht“ eingeordnet, weil das Modell nur Äffchen kennt. Ein Modell sagt nicht von selbst „Das kenne ich nicht“.

**Digital:** [Affen-Spiel mit Entscheidungsbäumen](https://www.stefanseegerer.de/decision-tree-monkey-game/).

[Zur Übersicht der Reihe](./index)
