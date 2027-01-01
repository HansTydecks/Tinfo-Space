---
title: "KI Oberstufe · 11 · Ziffern im Test"
---
# 11 · Ziffern im Test

> Lernt die Maschine die Ziffer oder nur unsere Auswahl von Bildern?

**Dein Ziel** · Du kannst eine kontrollierte Untersuchung zu Bildauflösung und Generalisierung auswerten.

## Dein Versuch

Teste zuerst 0 gegen 1. Vergleiche dann 1 gegen 8 bei 8×8 und 4×4. Starte jeweils neu und protokolliere nach 1, 5 und 10 Durchgängen Trainings- und Testfehler getrennt. Lege vorab fest, welchen Vergleich du auswertest.

[Lab 1.8](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/images/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/ueberwachtes-lernen) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf)

::: details Ein Tipp für den nächsten Schritt
Halte Ziffernpaar und Anzahl der Durchgänge konstant. Ändere nur die Auflösung.
:::

## Vergleichen und erklären

Zeigt die Fehlerverläufe. Begründet eine Aussage zur Auflösung mit zwei Messwerten. Kennzeichnet Testdaten, die bereits zur Auswahl genutzt wurden, als Entwicklungsdaten.

::: details Kontrolle nach dem Versuch
64 Pixel plus Bias ergeben 65 Parameter, bei 4×4 sind es 17. Gleiche Trainingsfehler garantieren keine gleichen Testfehler. Weniger Pixel können unterscheidende Striche verschmelzen. Nur die beobachteten Läufe vergleichen.
:::

## Weiterdenken

Entwirf eine Untersuchung mit Trainings-, Validierungs- und Testmenge. Warum müssen Bilder derselben Person eventuell zusammenbleiben?

::: details Lösungsweg prüfen
Modell am Training lernen, Auflösung und Stoppzeit anhand der Validierung wählen, zuletzt einmal unabhängig testen. Handschriften je Person getrennt halten, wenn neue Personen das Ziel sind.
:::

**Ohne Hilfe** · Warum reichen null Trainingsfehler für eine Freigabe nicht aus?

::: details Kurzcheck
Im Training bekannte Bilder sagen wenig über neue Handschriften aus.
:::

[← Stunde 10](./stunde-10) · [Übersicht](./index) · [Stunde 12 →](./stunde-12)
