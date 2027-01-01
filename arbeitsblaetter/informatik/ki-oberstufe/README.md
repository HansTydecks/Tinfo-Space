# Druckmaterial für die KI-Oberstufe

Die Aufgaben und Lösungen in `material.json` bilden jeweils eine A4-Seite. Die Stundenpläne kommen aus den VitePress-Seiten der Reihe. Nach Änderungen im Repository-Hauptverzeichnis ausführen. Voraussetzung sind die Node-Abhängigkeiten des Projekts, Python 3 mit Playwright und Chromium.

```sh
python3 arbeitsblaetter/informatik/ki-oberstufe/render.py
npm run docs:build
python3 arbeitsblaetter/informatik/ki-oberstufe/paket.py
npm run docs:build
```

Der erste Build liefert das HTML für den Plandruck. Der letzte kopiert die aktualisierten Pläne und das ZIP in die gebaute Website. Die veröffentlichten PDF- und ZIP-Dateien liegen unter `docs/public/ab/informatik/oberstufe/`. Bei Änderungen der VitePress-Struktur den Druck der acht Grundkursabschnitte einschließlich der aufgeklappten Lösungen prüfen.
