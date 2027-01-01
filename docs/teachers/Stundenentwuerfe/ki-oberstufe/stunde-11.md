---
title: "KI Oberstufe · Stunde 11 · Ziffern im Test"
aside: false
---
# Stunde 11 · Ziffern im Test

**Ziel** · Die Lernenden können eine kontrollierte Untersuchung zu Bildauflösung und Generalisierung auswerten.

**Lehrplan** · Sachsen, Informatik 11/12, LK 10 · Anwendung und Modellierung. Anschluss an [Warum scheitert XOR?](./stunde-10).

**Vorbereitung** · Lab 1.8 je Tandem öffnen. Alternativ die Ersatzmessreihe der Übersicht verdeckt ausgeben.

[Schülerauftrag](/students/informatik/kuenstliche-intelligenz/oberstufe/stunde-11) · [Lab 1.8](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/images/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/ueberwachtes-lernen) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf))

## Verlauf

<div class="verlaufsplan stunde">

| Zeit | Phase | Auftrag und Impuls | Sozialform |
|---|---|---|---|
| 0–5 | Einstieg | Lernt die Maschine die Ziffer oder nur unsere Auswahl von Bildern? Erst einzeln vermuten, dann zwei Positionen hören. | Einzelarbeit, Plenum |
| 5–22 | Erprobung | Teste zuerst 0 gegen 1. Vergleiche dann 1 gegen 8 bei 8×8 und 4×4. Starte jeweils neu und protokolliere nach 1, 5 und 10 Durchgängen Trainings- und Testfehler getrennt. Lege vorab fest, welchen Vergleich du auswertest. | Tandem |
| 22–32 | Auswertung | Zeigt die Fehlerverläufe. Begründet eine Aussage zur Auflösung mit zwei Messwerten. Kennzeichnet Testdaten, die bereits zur Auswahl genutzt wurden, als Entwicklungsdaten. | Tandem, Plenum |
| 32–37 | Sicherung | Einen Lösungsweg zeigen lassen. Den unten genannten Denkfehler mit einem Gegenbeispiel prüfen. | Plenum |
| 37–42 | Zeitfenster | Wechsel und Rückfragen oder die Reserve. | Tandem |
| 42–45 | Einzelcheck | Warum reichen null Trainingsfehler für eine Freigabe nicht aus? Antwort einsammeln. | Einzelarbeit |

</div>

## Tafelbild und erwartete Antwort

64 Pixel plus Bias ergeben 65 Parameter, bei 4×4 sind es 17. Gleiche Trainingsfehler garantieren keine gleichen Testfehler. Weniger Pixel können unterscheidende Striche verschmelzen. Nur die beobachteten Läufe vergleichen.

**Stolperstelle** · „Weniger Trainingsfehler ist immer besser.“ Bei steigendem Testfehler einen früheren Stand zur Prüfung vorschlagen.

**Einzelcheck** · Im Training bekannte Bilder sagen wenig über neue Handschriften aus.

## Differenzierung

- **Hilfsimpuls** · Halte Ziffernpaar und Anzahl der Durchgänge konstant. Ändere nur die Auflösung.
- **Bei Zeitdruck** · Messwerte statt eigenem Lauf ausgeben. Den Einzelcheck beibehalten.
- **Didaktische Reserve · 3–5 Minuten** · Wie viele Parameter hätte ein einzelnes Neuron für 16×16 Pixel? **Erwartung** · 257 inklusive Bias.
- **Vertiefung · 8–15 Minuten** · Entwirf eine Untersuchung mit Trainings-, Validierungs- und Testmenge. Warum müssen Bilder derselben Person eventuell zusammenbleiben?

**Lösung zur Vertiefung** · Modell am Training lernen, Auflösung und Stoppzeit anhand der Validierung wählen, zuletzt einmal unabhängig testen. Handschriften je Person getrennt halten, wenn neue Personen das Ziel sind.

[← Stunde 10](./stunde-10) · [Übersicht](./index) · [Stunde 12 →](./stunde-12)
