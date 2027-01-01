"""Nach render.py und npm run docs:build ausführen. Liest die gebauten Unterrichtsseiten."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from shutil import which
from playwright.sync_api import sync_playwright

source = Path(__file__).resolve().parent
docs = source.parents[2] / 'docs'
public = docs / 'public/ab/informatik'
output = public / 'oberstufe'
dist = docs / '.vitepress/dist/teachers/Stundenentwuerfe/ki-oberstufe'
css = """
@page {size:A4; margin:0}
body {font:14px/1.36 'Liberation Sans',sans-serif;color:#1b3341;margin:0}
article {break-after:page;padding:10mm 14mm 0}
h1,h2 {line-height:1.16;font-size:21px;border-bottom:3px solid #197875;padding-bottom:6px;margin:9px 0}
h2 {font-size:17px;border-width:1px}
p,li {margin:6px 0}
ul {padding-left:18px}
a,strong,header {color:#11605d}
header {display:flex;justify-content:space-between;font:bold 12px 'Liberation Sans';letter-spacing:1px}
table {border-collapse:collapse;font-size:13px;width:100%}
th,td {padding:5px;border:1px solid #bbcdcf;text-align:left;vertical-align:top}
th {background:#e8f4f3}
td:first-child {white-space:nowrap}
a {text-decoration:underline}
"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    page = browser.new_page(viewport={'width': 794, 'height': 1122})
    page.route('**/*', lambda route: route.abort())
    articles = []
    for path in [dist/'index.html', *sorted(dist.glob('stunde-*.html')), dist/'grundkurs.html']:
        page.set_content(path.read_text())
        parts = page.locator('.vp-doc').first.evaluate("""(doc, name) => {
          doc.querySelectorAll('.header-anchor, button, .line-numbers-wrapper').forEach(n=>n.remove())
          doc.querySelectorAll('a').forEach(a=>{
            let href=a.getAttribute('href')
            if(href.startsWith('/')) a.href='https://tinfo.space'+href
            else if(!href.startsWith('http')) a.replaceWith(a.textContent)
          })
          const root=doc.querySelector('h1').parentElement
          if(name==='index'){
            const start=root.querySelector('#material')
            const nodes=[start]
            while(nodes.at(-1).nextElementSibling)nodes.push(nodes.at(-1).nextElementSibling)
            return [nodes.map(n=>n.outerHTML).join('')]
          }
          if(name==='grundkurs'){
            const parts=[]
            root.querySelectorAll("details").forEach(d => d.open = true)
            for (const n of root.children) {
               if(n.matches('h2')) parts.push('')
               if(parts.length) parts[parts.length-1]+=n.outerHTML
            }
            return parts
          }
          doc.querySelectorAll('details').forEach(n=>n.remove())
          root.lastElementChild.remove()
          return [root.innerHTML]
        }""", path.stem)
        for part in parts:
            label = 'GRUNDKURS' if path.stem == 'grundkurs' else 'LEISTUNGSKURS' if path.stem.startswith('stunde') else 'MATERIAL'
            articles.append(f'<article><header>KI OBERSTUFE · {label}<span>TINFO.SPACE / {len(articles)+1:02}</span></header>{part}</article>')
    assert len(articles)==27
    page.set_content('<style>'+css+'</style>'+''.join(articles))
    page.evaluate("""() => document.querySelectorAll('article').forEach(a=>{
        let size=14
        while(a.offsetHeight>1070 && size>11){
          size-=0.5
          a.style.fontSize=size+'px'
          for(const t of a.querySelectorAll('table'))t.style.fontSize=size-1+'px'
        }
        if(a.offsetHeight>1070 || a.scrollWidth>795) throw Error(a.innerText.slice(0,100))
    })""")
    page.pdf(path=str(output/'Verlaufsplaene.pdf'), prefer_css_page_size=True, print_background=True)
    browser.close()

with ZipFile(output/'Unterrichtspaket.zip','w',ZIP_DEFLATED) as z:
    for pdf in sorted(output.glob('*.pdf')):
        teacher = 'Loesung' in pdf.stem or pdf.stem in ('Kontrolle','Verlaufsplaene')
        z.write(pdf, ('Lehrkraft/' if teacher else 'Kurs/')+pdf.name)
    for name in ('AB_NeuronaleNetze','AB_KiUnfair','AB_AeffchenUndGoldrausch','AB_SchlagDenRoboter'):
        z.write(public/(name+'.pdf'),'Ergaenzungen/'+name+'.pdf')
        z.write(public/(name+'_Musterloesung.pdf'),'Lehrkraft/'+name+'_Musterloesung.pdf')
    z.writestr('Liesmich.txt',"""KI in der Oberstufe · Tinfo.Space

Lehrkraft/Verlaufsplaene.pdf enthält die Materialseite, dann die 18 Stunden des Leistungskurses und am Ende acht eigenständige Grundkursstunden.
Geben Sie nur den Ordner Kurs und ausgewählte Ergänzungen an Lernende weiter.
Die Leistungskontrolle ist ein öffentliches Übungsbeispiel.

Die verlinkten externen Lab-Blätter mit Lösungen lassen sich direkt im Lab drucken.
https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-weighted-sum/
https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-training/
https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/ws-lines/
https://hanstydecks.github.io/Perceptron-Schematic/de/teachers/data-activity/
Für Stationen mit IT2School Karten aus dem Koffer oder Papieralternativen auf Seite 1 verwenden.
Die Python-Referenz zur Vertiefung steht im Online-Lernpfad zu Stunde 6.
""")
