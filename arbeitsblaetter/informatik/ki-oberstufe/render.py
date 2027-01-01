"""Aus dem Repository mit Python 3, Playwright und Chromium ausführen."""
from html import escape
import json
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

source = Path(__file__).resolve().parent
output = source.parents[2] / 'docs/public/ab/informatik/oberstufe'
output.mkdir(exist_ok=True, parents=True)
topics = ['Schwelle und Gerade', 'Perzeptron-Lernregel', 'Netze und Aktivierung', 'Fehler und Optimierung']


def worksheet(item, solution):
    name = item['id']
    label = 'LÖSUNG' if solution else 'NAME _______________________'
    body = [f'<main class="{name.lower()}"><header>INFORMATIK · 11/12 · {name.upper()}<span>{label}</span></header>',
            f'<h1>{escape(item["titel"])}</h1><aside>{escape(item["info"])}</aside>']
    for i, task in enumerate(item['aufgaben']):
        body.append(f'<section><b>{i+1}</b>')
        if name == 'Formeln':
            body.append(f'<h2>{topics[i]}</h2>')
        body.append(f'<p>{escape(task["auftrag"])}</p>')
        if solution:
            body.append(f'<div class="answer">{escape(task["antwort"])}</div>')
        elif name != 'Formeln':
            grid = (name, i) in [('AB02', 0), ('AB05', 0), ('AB06', 1), ('AB07', 0), ('AB08', 0), ('Protokoll', 2)]
            body.append(f'<div class="{"graph" if grid else "lines"}"></div>')
        body.append('</section>')
    body.append('</main><footer>TINFO.SPACE · KI OBERSTUFE<span>Rechenwege bei Bedarf auf einem Extrablatt fortsetzen.</span></footer>')
    return '<!doctype html><html lang="de"><meta charset="utf-8"><style>' + (source/'druck.css').read_text() + '</style>' + ''.join(body) + '</html>'


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    page = browser.new_page(viewport={'width': 794, 'height': 1122})
    for item in json.loads((source/'material.json').read_text()):
        for solution in ([False] if item['id'] == 'Formeln' else [False, True]):
            page.set_content(worksheet(item, solution))
            page.evaluate("""() => {
              const main = document.querySelector('main')
              const rows = Math.floor((1040 - main.offsetHeight) / (4 * 26))
              document.querySelectorAll('.lines, .graph').forEach(e => e.style.height = rows * 26 + 'px')
              if (main.offsetHeight > 1050 || main.scrollWidth > 794 || (rows < 3 && main.querySelector('.lines')))
                throw Error(document.querySelector('h1').innerText + ' – Platz prüfen')
            }""")
            filename = item['id'] + ('_Loesung' if solution else '') + '.pdf'
            page.pdf(path=str(output/filename), prefer_css_page_size=True, print_background=True)
    browser.close()
