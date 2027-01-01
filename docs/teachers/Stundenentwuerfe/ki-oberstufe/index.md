---
title: KI in der Oberstufe · Unterrichtsreihe
aside: false
---
# Vom Perzeptron zum Sprachmodell

**Informatik · Jahrgang 11/12 · Sachsen** · Wie kann eine Maschine Handschriften erkennen und zugleich an zwei Lichtschaltern scheitern? Die Reihe führt ohne KI-Vorwissen von der ersten eigenen Regel zum geprüften neuronalen Netz.

[Grundkurs · 8 × 45 Minuten](./grundkurs) · [Lernpfad für die Klasse](/students/informatik/kuenstliche-intelligenz/oberstufe/) · [Alle Verlaufspläne als PDF](/ab/informatik/oberstufe/Verlaufsplaene.pdf) · [Druckpaket mit Lösungen und Plänen](/ab/informatik/oberstufe/Unterrichtspaket.zip)

## Leistungskurs · 18 × 45 Minuten

Im [sächsischen Lehrplan](/lehrplaene/Informatik_Lehrplan_Gymnasium_Sachsen.pdf) verbindet LB 10 symbolische KI und Lernarten (1–3), Datenaufbereitung und Modellwahl (3–10), Tests und Anpassung (11–15) sowie Erklärbarkeit, Bias und gesellschaftliche Folgen (16–18). Im Grundkurs LB 8A stehen Grundlagen, Anwendung und Urteil im Vordergrund. Rechnen mit Vorzeichen und einfache Gleichungen genügen. Ableitungen und Python bleiben Vertiefungen.

<div class="verlaufsplan">

| Stunde | Kompetenz | Material und Lösungen |
|---|---|---|
| [1 · Wer legt die Regeln fest?](./stunde-01) | Symbolische und gelernte Entscheidungen an ihrer Entstehung unterscheiden | [Tinfo](/students/informatik/kuenstliche-intelligenz/was-ist-ki) · [Expertensystem](/students/informatik/kuenstliche-intelligenz/klassische-ki) · [AB01 · Wer entscheidet wie?](/ab/informatik/oberstufe/AB01.pdf) ([Lösung](/ab/informatik/oberstufe/AB01_Loesung.pdf)) |
| [2 · Drei Arten der Rückmeldung](./stunde-02) | Lernverfahren anhand der verfügbaren Rückmeldung begründet zuordnen | [Tinfo](/students/informatik/kuenstliche-intelligenz/maschinelles-lernen) · [Stationen](/students/informatik/kuenstliche-intelligenz/oberstufe/#stationen) · [AB01 · Wer entscheidet wie?](/ab/informatik/oberstufe/AB01.pdf) ([Lösung](/ab/informatik/oberstufe/AB01_Loesung.pdf)) |
| [3 · Wie gut ist unsere Regel?](./stunde-03) | Ein Modell aus eigenen Daten entwickeln und an zurückgehaltenen Fällen prüfen | [Tinfo](/students/informatik/kuenstliche-intelligenz/ueberwachtes-lernen) · [Mini-Zoo](/students/informatik/kuenstliche-intelligenz/ki-werkstatt#stunde-4) · [AB02 · Vom Datensatz zur Entscheidung](/ab/informatik/oberstufe/AB02.pdf) ([Lösung](/ab/informatik/oberstufe/AB02_Loesung.pdf)) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf)) |
| [4 · Wie viel zählt ein Schalter?](./stunde-04) | Eine gewichtete Summe samt Bias berechnen und Vorzeichen deuten | [Lab 1.0](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/start/) · [Lab 1.1](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/machine/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [Gewichtete Summen](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-weighted-sum/) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-machine/) |
| [5 · T oder J?](./stunde-05) | Eine Gewichtsbelegung entwerfen und ihre Empfindlichkeit prüfen | [Lab 1.2](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/t-or-j/) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-t-or-j/) |
| [6 · Wir sind der Lernalgorithmus](./stunde-06) | Die bipolare Perzeptronregel inklusive Bias korrekt ausführen | [Lab 1.3](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/learning-rule/) · [Python](/students/informatik/algorithmen/python-kurs/) · [Training von Hand](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-training/) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-learning-rule/) |
| [7 · Was verschiebt der Bias?](./stunde-07) | Zwischen binärer und bipolarer Codierung übersetzen und den Nullfall unterscheiden | [Lab 1.4](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/rosenblatt/) · [Lab 1.5](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/bias/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [AB03 · Zwei Darstellungen, ein Prinzip](/ab/informatik/oberstufe/AB03.pdf) ([Lösung](/ab/informatik/oberstufe/AB03_Loesung.pdf)) |
| [8 · Logik aus Gewichten](./stunde-08) | Schwellenneuronen für Wahrheitstabellen konstruieren | [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [Schaltungen](/ab/informatik/AB_NeuronaleNetze.pdf) · [AB04 · Das Neuron als Schalter](/ab/informatik/oberstufe/AB04.pdf) ([Lösung](/ab/informatik/oberstufe/AB04_Loesung.pdf)) |
| [9 · Die Grenze im Koordinatensystem](./stunde-09) | Zwischen Gleichung, Gerade und Entscheidung wechseln | [Lab 1.6](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/lines/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [Geraden zeichnen](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-lines/) · [AB03 · Zwei Darstellungen, ein Prinzip](/ab/informatik/oberstufe/AB03.pdf) ([Lösung](/ab/informatik/oberstufe/AB03_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-lines/) |
| [10 · Warum scheitert XOR?](./stunde-10) | Die Unmöglichkeit einer linearen Trennung mit Gegenargument und Rechnung belegen | [Lab 1.7](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/xor/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/neuronale-netze) · [AB05 · Eine Gerade genügt nicht](/ab/informatik/oberstufe/AB05.pdf) ([Lösung](/ab/informatik/oberstufe/AB05_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-xor/) |
| [11 · Ziffern im Test](./stunde-11) | Eine kontrollierte Untersuchung zu Bildauflösung und Generalisierung auswerten | [Lab 1.8](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/images/) · [Tinfo](/students/informatik/kuenstliche-intelligenz/ueberwachtes-lernen) · [Protokoll · Laborprotokoll](/ab/informatik/oberstufe/Protokoll.pdf) ([Lösung](/ab/informatik/oberstufe/Protokoll_Loesung.pdf)) |
| [12 · Wie weit daneben?](./stunde-12) | Klassenfehler von quadratischem Fehler unterscheiden | [Lab 1.9](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/error/) · [AB08 · Vom Fehler zum Lernschritt](/ab/informatik/oberstufe/AB08.pdf) ([Lösung](/ab/informatik/oberstufe/AB08_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-error/) |
| [13 · Bergab zum Minimum](./stunde-13) | Einen LMS-Schritt durchführen und die Rolle der Lernrate untersuchen | [Lab 1.10](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/gradient/) · [AB08 · Vom Fehler zum Lernschritt](/ab/informatik/oberstufe/AB08.pdf) ([Lösung](/ab/informatik/oberstufe/AB08_Loesung.pdf)) · [Lab-Stundenentwurf](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/plan-gradient/) |
| [14 · Drei Neuronen für XOR](./stunde-14) | Ein Netz aus Teilentscheidungen konstruieren und vollständig testen | [Lab 1.11](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/activation/) · [AB06 · Wir bauen ein Netz](/ab/informatik/oberstufe/AB06.pdf) ([Lösung](/ab/informatik/oberstufe/AB06_Loesung.pdf)) |
| [15 · Wie lernt eine verborgene Schicht?](./stunde-15) | Eine Vorwärtsrechnung ausführen und die Rückgabe von Fehlerinformation erklären | [Lab 1.11](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/activation/) · [Lab 1.12](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/scale/) · [AB07 · Vorwärts durch das Netz](/ab/informatik/oberstufe/AB07.pdf) ([Lösung](/ab/informatik/oberstufe/AB07_Loesung.pdf)) · [AB08 · Vom Fehler zum Lernschritt](/ab/informatik/oberstufe/AB08.pdf) ([Lösung](/ab/informatik/oberstufe/AB08_Loesung.pdf)) |
| [16 · Was bedeutet „Bank“?](./stunde-16) | Tokenisierung, Embedding und kontextabhängige Gewichtung an einem Sprachbeispiel trennen | [Tinfo](/students/informatik/kuenstliche-intelligenz/text-generieren) · [Lab 2.0](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/next-word/) · [Lab 2.1](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/embeddings/) · [Lab 2.2](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/attention/) · [Lab 2.3](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/layers/) · [Lab 2.4](https://hanstydecks.github.io/Perceptron-Schematic/de/ch2/generate/) · [AB09 · Vom Neuron zum Sprachmodell](/ab/informatik/oberstufe/AB09.pdf) ([Lösung](/ab/informatik/oberstufe/AB09_Loesung.pdf)) |
| [17 · 95 Prozent für wen?](./stunde-17) | Gruppenfehler und Folgen einer Modellentscheidung getrennt beurteilen | [Tinfo](/students/informatik/kuenstliche-intelligenz/ki-und-gesellschaft) · [Bewerbungsfall](/ab/informatik/AB_KiUnfair.pdf) |
| [18 · Modellprüfung im Schulrat](./stunde-18) | Eine Modellentscheidung technisch prüfen und ein begründetes Einsatzurteil formulieren | [Lab 1.13](https://hanstydecks.github.io/Perceptron-Schematic/de/ch1/review/) · [AB10 · Wer bekommt das Praktikum?](/ab/informatik/oberstufe/AB10.pdf) ([Lösung](/ab/informatik/oberstufe/AB10_Loesung.pdf)) |

</div>

## Vorbereitung und Ersatzmaterial {#material}

Stellen Sie je Tandem ein Browsergerät, Papier und Lineal bereit. Öffnen Sie das [Perceptron Lab](https://hanstydecks.github.io/Perceptron-Schematic/de/course/) auf Deutsch. Der [Lehrkräftebereich](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/) enthält sieben Originalentwürfe und drei Arbeitsblätter mit Druckfunktion. Die [aufgezeichnete Trainingssitzung](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/data-activity/) kann die Vertiefung zu Stunde 6 als eigene 45-Minuten-Übung erweitern. Die Lab-Blätter vorab dort drucken. Sie sind im Paket als Links enthalten.

**Wegweiser für die ersten Stunden** · [Schlag den Roboter](/ab/informatik/AB_SchlagDenRoboter.pdf) und [Äffchen und Goldrausch](/ab/informatik/AB_AeffchenUndGoldrausch.pdf) liefern die vollständigen Spielprotokolle der Klasse 9. Für die Oberstufe genügen die Kurzaufträge. Die drei Lab-Blätter sind bei den Stunden 4, 6 und 9 verlinkt.

**Optional mit Maschine** · Für Stunden 4–7 die [Maschine](https://hanstydecks.github.io/Perceptron-Schematic/de/machine/) nach [Schul-IT-Hinweisen](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/it-faq/) verbinden. In 4 Schalter kippen und Produkte protokollieren, in 5 beide T und J mit unveränderten Reglern prüfen, in 6 die erste Anpassung gemeinsam einstellen, in 7 nur den Bias bewegen. Erst vorhersagen, dann das Display prüfen. Bei fehlender Verbindung zur [virtuellen Maschine](https://hanstydecks.github.io/Perceptron-Schematic/de/lab/) wechseln.

| Stunde | IT2School · Material je Team | Alternative mit Papier |
|---|---|---|
| 1 | KI-B1.1 · ein Concept Cartoon | AB 1 mit den beiden Filtern |
| 2A | KI-B3.2.1 und 3.2.3 · Minischach 3×3, Situationsblätter, Farbsteine | Zwei rote und zwei blaue Zettel stehen für Aktionen. Rot gewinnt, Blau verliert. Nach Gewinn einen gleichen hinzufügen, nach Verlust einen entfernen. Zwei Runden protokollieren. |
| 2B | KI-B3.4.1 · Bisskarten 6, 7, 8 und harmlose 1, 2, 4. Test 3 beißt, 10 nicht. | Trainings- und Testfälle von AB 2 verwenden. |
| 2C | KI-B3.5a · Karte, acht Koordinaten, drei Münzen | Auf 10×10 bei (1,1), (8,2), (5,8) starten. Funde (2,2), (7,1), (4,8), (1,3), (9,3), (6,9), (3,1), (8,1) vorlesen. |
| 3 | KI-B4 · Von Daten und Bäumen, zwölf Blankokarten | AB 2 mit verdeckter Testkarte E intakt, F defekt |
| 17 | KI-B4.4 · Szenarien | Bewerbungsfall aus dem vorhandenen Tinfo-Blatt |

Die [Stationskarte](/students/informatik/kuenstliche-intelligenz/oberstufe/#stationen) gibt die Kurzregeln vor. Die reduzierte Zahl an Spielzügen dient der Beobachtung des Verfahrens. Daraus lässt sich keine sichere Verbesserung ableiten.

**Ohne Netz** · Rechenbeispiele der Verlaufspläne und die gedruckten Lab-Blätter verwenden. In Stunde 5 die unterste Zeile als vier Muster zeigen. T hat 0100 oder 0010, J hat 1110 oder 0111. Für die Rechnung 0 durch −1 ersetzen. In 11 die folgende erfundene Messreihe statt Live-Daten ausgeben. Im Grundkurs nur die ersten beiden Spaltenpaare auswerten.

| Auflösung · 1 gegen 8 | nach 1 Durchgang | nach 5 | nach 10 |
|---|---|---|---|
| 8×8 · Training / Test | 12 / 15 % | 3 / 8 % | 0 / 10 % |
| 4×4 · Training / Test | 23 / 25 % | 17 / 19 % | 16 / 20 % |

Von Durchgang 5 zu 10 sinkt der Trainingsfehler bei 8×8 und der Testfehler steigt. Das ist ein Hinweis auf mögliche Überanpassung. Für einen belastbaren Vergleich den Stoppzeitpunkt mit Validierungsdaten wählen und neue Testfälle verwenden.

## Diagnose und Bewertung

- **Nach 3** · Eingabe, Ziel und Rückmeldung einzeln prüfen. Bei Verwechslung dasselbe Beispiel einmal mit und einmal ohne Zielwerte sortieren lassen.
- **Nach 10** · Vier Ungleichungen und Widerspruch einsammeln. Fehlt die Gleichheit, an 00 zur strikten Schwelle zurückkehren.
- **Laborbericht aus 3 und 11 · 12 Punkte** · Je 0, 1 oder 2 Punkte für überprüfbare Vermutung, dokumentierte Daten, begründete Modellwahl, kontrollierten Vergleich, korrekte Messwerte und angemessen begrenztes Urteil. 0 fehlt, 1 teilweise belegt, 2 vollständig nachvollziehbar.
- **Abschluss in 18** · AB 10 individuell vor dem Tandem sichern. Je zwei Punkte für Rechenweg, Kritik am Ziel, Gruppenvergleich und Urteil mit Einwand.
- **Separate Übungsklausur · 45 Minuten** · [Kontrolle · Leistungskontrolle · 30 Punkte](/ab/informatik/oberstufe/Kontrolle.pdf) ([Lösung](/ab/informatik/oberstufe/Kontrolle_Loesung.pdf)) · [Formeln · Formelblatt](/ab/informatik/oberstufe/Formeln.pdf). Die Lösung ist öffentlich. Für eine benotete Arbeit Aufgaben und Zahlen vorab verändern.

## Weiterführung

Das [Wahlmodul zur Bildgenerierung](/students/informatik/kuenstliche-intelligenz/oberstufe/#wahlmodul-vom-rauschen-zum-bild) ergänzt die Reihe um 45 Minuten. Erwartet werden eine dokumentierte Veränderung des Bildes sowie die Unterscheidung zwischen plausibler Erzeugung und Beweis. Bei Zeitdruck den Promptvergleich gemeinsam projizieren.

**Quellen** · [IT2School der Wissensfabrik](https://www.wissensfabrik.de/projekt/it2school-gestaltet-die-digitale-zukunft/), KI-B1 bis B4, [Perceptron Lab](https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/) und die verlinkten Tinfo.Space-Materialien. Die Karten des Koffers und die externen Lab-Blätter bleiben bei den jeweiligen Anbietern.
