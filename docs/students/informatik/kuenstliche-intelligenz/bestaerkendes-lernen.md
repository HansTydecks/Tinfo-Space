---
title: "Bestärkendes Lernen"
description: "Reinforcement Learning: Lernen durch Belohnung und Bestrafung am Beispiel Bauernschach, Exploration vs. Exploitation und das Multi-Armed-Bandit-Problem."
---

# Bestärkendes Lernen

Ein Hund setzt sich zufällig hin, bekommt ein Leckerli und setzt sich beim nächsten Mal eher wieder. Nach dem gleichen Prinzip können Computer lernen.

::: info Merke: Bestärkendes Lernen (Reinforcement Learning)
Ein Programm (der **Agent**) probiert in einer **Umgebung** Aktionen aus und erhält dafür **Belohnungen** oder **Bestrafungen**. Mit der Zeit wählt es bevorzugt die Aktionen, die **langfristig die meiste Belohnung** bringen.
Es lernt also durch **Versuch und Irrtum**, ohne dass ihm jemand die richtige Lösung verrät.
:::

## Beispiel: Schlag das Krokodil

Im Spiel [Schlag das Krokodil](https://www.stefanseegerer.de/schlag-das-krokodil/) spielst du mit Affen gegen die Krokodile des Computers. Die Figuren ziehen wie Bauern im Schach: geradeaus vorwärts, schlagen schräg. Wer die letzte Reihe erreicht oder den Gegner zugunfähig macht, gewinnt.

::: info So spielst du
1. Aktiviere „nur mögliche Züge“ und spiele mehrere Runden.
2. Beobachte genau, was mit den **bunten Kugeln** bei den möglichen Zügen des Computers passiert, wenn er gewinnt oder verliert.
3. Schaffst du es, die KI 15-mal zu schlagen? Was fällt dir auf?
:::

::: details Auflösung: Wie lernt das Krokodil?
- Für jede Spielsituation gibt es einen „Becher“ mit farbigen Kugeln, eine Farbe pro möglichem Zug.
- Der Computer zieht **zufällig eine Kugel**. Je mehr Kugeln einer Farbe, desto wahrscheinlicher der Zug.
- **Gewonnen → Belohnung:** Der letzte Zug, der zum Sieg geführt hat, bekommt eine Kugel **dazu**. Er wird wahrscheinlicher.
- **Verloren → Bestrafung:** Die Kugel des letzten, verlustbringenden Zugs wird **entfernt**. Der Zug wird unwahrscheinlicher. Ist der Becher danach leer, verliert auch der Zug davor eine Kugel.
- Nach vielen Spielen bleiben fast nur noch gute Züge übrig.
:::

## Beispiel: Ein Roboterhund lernt laufen

Bestärkendes Lernen funktioniert nicht nur in Spielen. Forschende der University of California in Berkeley haben einen vierbeinigen Roboter auf den Rücken gelegt und ihn **ohne jedes Vorwissen** lernen lassen. Niemand hat ihm einprogrammiert, wie man die Beine bewegt. Er bekam nur eine Rückmeldung, wie gut er gerade ist: Belohnung gab es, wenn er sich aufrichtete und vorwärtskam.

Am Anfang strampelt der Roboter wild und ziellos. Doch nach etwa **einer Stunde Ausprobieren in der echten Welt** kann er sich umdrehen, aufstehen und laufen. Wird er danach umgeschubst, lernt er innerhalb weniger Minuten, das Gleichgewicht zu halten oder schnell wieder aufzustehen.

<VideoBox title="Ein Roboter lernt in einer Stunde laufen" youtube="xAXvfVTgqr0" lang="de" />

<small>Quelle: [Philipp Wu, Alejandro Escontrela, Danijar Hafner u. a. (UC Berkeley): „Learning to Walk in the Real World in 1 Hour (No Simulator)“](https://www.youtube.com/watch?v=xAXvfVTgqr0), YouTube, zum Forschungsprojekt [DayDreamer](https://danijar.com/project/daydreamer/) (2022). Das Video ist auf Englisch, die Bilder sprechen aber für sich.</small>

::: tip Der Trick dabei
Eine Stunde ist für bestärkendes Lernen sehr schnell. Der Roboter baut sich nebenbei ein eigenes **Modell der Welt** auf: Er lernt vorherzusagen, was passiert, wenn er ein Bein bewegt. Mit diesem Modell kann er viele Bewegungen „im Kopf“ durchspielen, statt jede einzelne in der Wirklichkeit auszuprobieren.
:::

## Exploration vs. Exploitation

Soll der Agent den bisher **besten bekannten** Zug wählen oder etwas **Neues ausprobieren**, das vielleicht noch besser ist?

| Exploration (Erkunden) | Exploitation (Ausnutzen) |
|---|---|
| neue Möglichkeiten testen, um **Informationen zu gewinnen** | das **bereits beste Wissen** nutzen, um Gewinn zu maximieren |
| Risiko: kurzfristig schlechtere Ergebnisse | Risiko: bessere Möglichkeiten werden nie entdeckt |

::: info Merke: Multi-Armed-Bandit-Problem
Du stehst vor mehreren Spielautomaten („einarmige Banditen“) mit **unbekannten Gewinnchancen**. Welche Hebel ziehst du wie oft, um insgesamt am meisten zu gewinnen? Das Problem beschreibt das Dilemma zwischen Exploration und Exploitation.
:::

::: tip Ausprobieren: Der Bandit-Simulator
Auf **[bandit.tinfo.space](https://bandit.tinfo.space/)** spielst du selbst an vier Automaten mit verborgenen Gewinnchancen. Danach lässt du Strategien wie *Greedy*, *ε-Greedy* und *UCB* gegeneinander antreten und siehst, was die Mathematik dahinter sagt. Dort gibt es auch ein Arbeitsblatt mit Musterlösung.
:::

::: tip Fun Fact
Öffne eine App mit endlosem Feed und aktualisiere ihn, indem du nach unten ziehst. Erinnert dich die Bewegung an einen Spielautomaten? Auch Empfehlungssysteme stehen ständig vor der Frage: Zeige ich dir mehr vom Bekannten oder etwas Neues?
:::

**Vertiefung**: Beim **Q-Learning** speichert der Agent in einer Tabelle (*Q-Table*), wie viel Belohnung er für jede Aktion in jedem Zustand erwartet, und aktualisiert diese Werte nach jedem Schritt.

<small>📖 Zum Weiterlesen: [SRF 3: Maschine gegen Mensch (AlphaGo)](https://www.srf.ch/radio-srf-3/digital-maschine-gegen-mensch-ein-durchbruch-ist-nah)</small>
