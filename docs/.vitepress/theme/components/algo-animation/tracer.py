# Zeichnet einen Python-Lauf Zeile für Zeile auf – für die Algorithmus-Animationen.
#
# Läuft im Pyodide-Worker der Seite (docs/public/pyworker.js) und im Test
# scripts/verify-animationen.mjs. Der Code der Kapitelseite wird dabei
# unverändert ausgeführt: Die Animation spielt also genau das ab, was dort steht,
# nichts Nachprogrammiertes.
#
# Ergebnis von _spur(code, optionen_json) ist ein JSON-String:
#   {
#     "schritte": [ { "zeile", "art", "stapel", "variablen", "marker", "ausgabe", "rueckgabe"? } ],
#     "ausgabe": "<gesamte print-Ausgabe>",
#     "fehler": null | "<Fehlermeldung>",
#     "abgebrochen": false | true
#   }
#
# art:       "zeile"     – diese Zeile wird als Nächstes ausgeführt (wie bei Python Tutor)
#            "rueckgabe" – die Funktion gibt gerade `rueckgabe` zurück
# stapel:    Aufrufe von außen nach innen, z. B. ["mergesort([5, 2, 9])", "merge([2], [9])"]
# variablen: lokale Variablen des aktuellen Aufrufs (Zahlen, Text, Wahrheitswerte und Listen davon)
# marker:    die in optionen["ausdruecke"] genannten Ausdrücke, ausgewertet im aktuellen Aufruf
#            (None, wenn sie dort nicht auswertbar sind – etwa weil die Variable noch fehlt)
# ausgabe:   wie viele Zeichen der Gesamtausgabe zu diesem Zeitpunkt schon geschrieben waren

import io
import json
import sys

_DATEI = '<algo>'
_EINFACH = (int, float, str, bool, type(None))


class _Abbruch(Exception):
    pass


def _wert(w, tiefe=0):
    """Wandelt einen Python-Wert in etwas JSON-Taugliches um (Listen werden kopiert)."""
    if isinstance(w, bool) or w is None or isinstance(w, (int, str)):
        return w
    if isinstance(w, float):
        return w if w == w and w not in (float('inf'), float('-inf')) else repr(w)
    if isinstance(w, (list, tuple)) and tiefe < 2 and len(w) <= 200:
        return [_wert(x, tiefe + 1) for x in w]
    return {'repr': repr(w)[:60]}


def _zeigbar(name, w):
    if name.startswith('_') or name.startswith('.'):
        return False
    if isinstance(w, _EINFACH):
        return True
    return isinstance(w, (list, tuple))


def _kurz(w):
    text = repr(w)
    return text if len(text) <= 40 else text[:37] + '…'


def _aufruf_text(frame):
    code = frame.f_code
    if code.co_name == '<module>':
        return None
    namen = code.co_varnames[:code.co_argcount]
    args = ', '.join(_kurz(frame.f_locals.get(n)) for n in namen)
    return f'{code.co_name}({args})'


def _spur(code, optionen_json='{}'):
    optionen = json.loads(optionen_json)
    ausdruecke = list(optionen.get('ausdruecke', []))
    max_schritte = int(optionen.get('max_schritte', 3000))

    kompiliert = compile(code, _DATEI, 'exec')
    ausdruck_code = {}
    for a in ausdruecke:
        try:
            ausdruck_code[a] = compile(a, '<ausdruck>', 'eval')
        except SyntaxError:
            ausdruck_code[a] = None

    puffer = io.StringIO()
    schritte = []
    stapel = []  # Aufruf-Texte der Frames aus <algo>, außen -> innen

    def aufnehmen(frame, art, rueckgabe=None):
        if len(schritte) >= max_schritte:
            raise _Abbruch()
        lokale = frame.f_locals
        variablen = {}
        for name, w in lokale.items():
            if _zeigbar(name, w):
                variablen[name] = _wert(w)
        marker = {}
        for a, c in ausdruck_code.items():
            if c is None:
                continue
            try:
                # Nur lesen: eine Kopie der Variablen, damit ein Ausdruck nichts verändert.
                m = eval(c, {'__builtins__': {'len': len}}, dict(lokale))
            except Exception:
                continue
            if isinstance(m, (int, float)) and not isinstance(m, bool):
                marker[a] = m
        schritt = {
            'zeile': frame.f_lineno,
            'art': art,
            'stapel': [s for s in stapel if s],
            'variablen': variablen,
            'marker': marker,
            'ausgabe': len(puffer.getvalue()),
        }
        if art == 'rueckgabe':
            schritt['rueckgabe'] = _wert(rueckgabe)
        schritte.append(schritt)

    def lokal(frame, ereignis, arg):
        if ereignis == 'line':
            aufnehmen(frame, 'zeile')
        elif ereignis == 'return':
            if frame.f_code.co_name != '<module>':
                aufnehmen(frame, 'rueckgabe', arg)
            if stapel:
                stapel.pop()
        return lokal

    def global_(frame, ereignis, arg):
        # Nur Code der Seite verfolgen – len(), range() usw. sind keine Schritte.
        if ereignis != 'call' or frame.f_code.co_filename != _DATEI:
            return None
        stapel.append(_aufruf_text(frame))
        return lokal

    fehler = None
    abgebrochen = False
    alt_aus = sys.stdout
    sys.stdout = puffer
    sys.settrace(global_)
    try:
        exec(kompiliert, {'__name__': '__main__'})
    except _Abbruch:
        abgebrochen = True
    except BaseException as e:  # auch SystemExit/KeyboardInterrupt sauber melden
        fehler = f'{type(e).__name__}: {e}'
    finally:
        sys.settrace(None)
        sys.stdout = alt_aus

    return json.dumps({
        'schritte': schritte,
        'ausgabe': puffer.getvalue(),
        'fehler': fehler,
        'abgebrochen': abgebrochen,
    }, ensure_ascii=False)
