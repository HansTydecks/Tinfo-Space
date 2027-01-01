---
title: "KI Oberstufe · Stunde 9 · Die Grenze im Koordinatensystem"
aside: false
---
# Stunde 9 · Die Grenze im Koordinatensystem

**Ziel** · Die Lernenden können zwischen Gleichung, Gerade und Entscheidung wechseln.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Logik aus Gewichten](./stunde-08).

**Vorbereitung** · Koordinatenpapier und Lineal, Lab-Blatt bereitlegen. Zuerst die Achsenabschnitte bestimmen. Die letzte Lab-Aufgabe bei Bedarf in der Auswertung lösen.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-09) · [Lab 1.6](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/lines/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [Geraden zeichnen](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-lines/) · [AB03 · Zwei Darstellungen, ein Prinzip](/ab/informatik/oberstufe/AB03.pdf) ([Lösung](/ab/informatik/oberstufe/AB03_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-lines/)

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Welche Punkte ändern ihre Klasse, wenn du nur die Schwelle erhöhst? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Zeichne 2x₁ + x₂ = 1,5 mit zwei Achsenabschnitten. Prüfe den Ursprung und (1,0). Vergleiche mit der Tinfo-Trennlinie. Bearbeite dann das Lab-Blatt zu Geraden mit bipolarer Codierung. | Tandem |
| 22–32 | Auswertung | Ein Team zeichnet, ein anderes rekonstruiert eine Gleichung. Markiert die positive Seite und vergleicht zwei verschiedene Gleichungen derselben Grenze. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Wie bestimmst du die positive Seite ohne Umformen? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

x₂ = −2x₁ + 1,5. Achsenabschnitte 0,75 und 1,5. Der Ursprung liegt unter der Schwelle, (1,0) darüber. Eine größere Schwelle verschiebt die Grenze parallel, solange die Gewichte fest bleiben.

**Stolperstelle** · „Auf der Linie ist immer Klasse 1.“ Explizit die jeweilige Gleichheitsregel nennen.

**Einzelcheck** · Einen Punkt einsetzen und Summe mit Schwelle vergleichen.

## Differenzierung

- **Hilfsimpuls** · Setze je eine Koordinate null. Nutze einen Punkt außerhalb der Geraden für die Seite.
- **Bei Zeitdruck** · Eine der beiden Geraden vorzeichnen. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Was wird aus der Grenze bei w = (2,0), s = 1? **Erwartung** · Senkrechte Gerade x₁ = 0,5. Keine Division durch null.
- **Vertiefung · 8–15 Minuten** · Bestimme alle Parameter für dieselbe orientierte Grenze und erkläre den Sonderfall zweier Nullgewichte.

**Lösung zur Vertiefung** · Positive Vielfache von (2 | 1 | 1,5) in der Reihenfolge w₁, w₂, s erhalten die Orientierung. Bei beiden Gewichten null ist die Entscheidung konstant. Die Gleichung trifft je nach s alle oder keine Punkte.

[← Stunde 8](./stunde-08) · [Übersicht](./index) · [Stunde 10 →](./stunde-10)
