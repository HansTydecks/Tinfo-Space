import { defineConfig } from 'vitepress'
import { informatikSidebar } from './sidebar/informatik.mts'
import { toolsSidebar } from './sidebar/tools.mts'

export default defineConfig({
  title: "Tinfo.Space",
  description: "Digitale Lernseite für Informatik, Englisch und DaZ",
  base: '/',
  lastUpdated: true,
  
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '256x256', href: '/favicon-256x256.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '512x512', href: '/favicon-512x512.png' }]
  ],
  markdown: {
    lineNumbers: true
  },
  vite: {
    optimizeDeps: {
      include: [
        '@codemirror/state',
        '@codemirror/view',
        '@codemirror/commands',
        '@codemirror/language',
        '@codemirror/lang-python',
        '@codemirror/theme-one-dark'
      ]
    }
  },
  locales: {
    root: {
      label: 'Deutsch',
      lang: 'de',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'English', link: '/students/english/index' },
          { text: 'Informatik', link: '/students/informatik/index' },
          { text: 'Deutsch a.Z.', link: '/students/daz/index' },
        ]
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'English', link: '/en/students/english/index' },
          { text: 'Computer Science', link: '/en/students/informatik/index' },
          { text: 'German as 2nd Language', link: '/en/students/daz/index' },
        ],
        footer: {
          message: `
            <span class="footer-links"> 
              <a href="https://tinfo.space/teachers/Digitale_Tools/" target="_blank" rel="noopener">More apps</a> |
              <a href="/arbeitsblaetter/">Worksheets</a> |
              <a href="https://contact.tinfo.space/" id="contact-link" target="_blank" rel="noopener">Contact</a> |
              <a href="/en/about/imprint">Imprint</a> |
              <a href="/en/about/privacy">Privacy</a> |
              <a href="https://linktr.ee/tinfo.space" target="_blank" rel="noopener">Links</a> |
              <a href="https://github.com/HansTydecks" target="_blank" rel="noopener">GitHub</a>
            </span>
          `,
          copyright: 'Unless stated otherwise, all content is public domain or open for educational use.'
        }
      }
    },
    uk: {
      label: 'Українська',
      lang: 'uk',
      link: '/uk/',
      themeConfig: {
        nav: [
          { text: 'Головна', link: '/uk/' },
          { text: 'Англійська', link: '/uk/students/english/index' },
          { text: 'Інформатика', link: '/uk/students/informatik/index' },
          { text: 'Німецька як 2-га мова', link: '/uk/students/daz/index' },
        ],
        footer: {
          message: `
            <span class="footer-links"> 
              <a href="https://tinfo.space/teachers/Digitale_Tools/" target="_blank" rel="noopener">Більше застосунків</a> |
              <a href="/arbeitsblaetter/">Робочі аркуші</a> |
              <a href="https://contact.tinfo.space/" id="contact-link" target="_blank" rel="noopener">Контакти</a> |
              <a href="/uk/about/imprint">Вихідні дані</a> |
              <a href="/about/privacy">Політика конфіденційності</a> |
              <a href="https://linktr.ee/tinfo.space" target="_blank" rel="noopener">Посилання</a> |
              <a href="https://github.com/HansTydecks" target="_blank" rel="noopener">GitHub</a>
            </span>
          `,
          copyright: 'Unless stated otherwise, all content is public domain or open for educational use.'
        }
      }
    }
  },
  themeConfig: {
    logo: '/favicon.ico',
    siteTitle: 'Tinfo.Space',
    search: {
      provider: 'local'
    },
    footer: {
      message: `
        <span class="footer-links"> 
          <a href="https://tinfo.space/teachers/Digitale_Tools/" target="_blank" rel="noopener">More apps</a> |
          <a href="/arbeitsblaetter/">Arbeitsblätter</a> |
          <a href="https://contact.tinfo.space/" id="contact-link" target="_blank" rel="noopener">Kontakt</a> |
          <a href="/about/impressum">Impressum</a> |
          <a href="/about/privacy">Datenschutz</a> |
          <a href="https://linktr.ee/tinfo.space" target="_blank" rel="noopener">Links</a> |
          <a href="https://github.com/HansTydecks" target="_blank" rel="noopener">GitHub</a>
        </span>
      `,
      copyright: 'Unless stated otherwise, all content is public domain or open for educational use.'
    },

    nav: [
      { text: 'Home', link: '/' },
      { text: 'English', link: '/students/english/index' },
      { text: 'Informatik', link: '/students/informatik/index' },
      { text: 'Deutsch a.Z.', link: '/students/daz/index' },
    ],

    // Define sidebars for different sections
    sidebar: {
      // Informatik: eine Sidebar pro Themenkapitel (siehe sidebar/informatik.mts)
      ...informatikSidebar,
      '/students/english/': [
        {
          text: 'English',
          items: [
            {
              text: 'Grammar',
              link: '/students/english/grammar/',
              collapsed: false,
              items: [
                {
                  text: 'Prepositions',
                  link: '/students/english/grammar/prepositions/',
                  collapsed: true,
                  items: [
                    { text: '🤫 Silent Teacher', link: '/students/english/grammar/prepositions/silent-teacher' },
                    { text: 'Time', link: '/students/english/grammar/prepositions/time' },
                    { text: 'Place', link: '/students/english/grammar/prepositions/place' },
                    { text: 'Movement', link: '/students/english/grammar/prepositions/movement' },
                    { text: 'Manner', link: '/students/english/grammar/prepositions/manner' },
                    { text: 'Agent & instrument', link: '/students/english/grammar/prepositions/agent-instrument' },
                    { text: 'Measure', link: '/students/english/grammar/prepositions/measure' },
                    { text: 'Source', link: '/students/english/grammar/prepositions/source' },
                    { text: 'Possession', link: '/students/english/grammar/prepositions/possession' }
                  ]
                },
                {
                  text: 'Reported speech',
                  link: '/students/english/grammar/reported-speech/',
                  collapsed: true,
                  items: [
                    { text: '🎙️ Reporter game', link: '/students/english/grammar/reported-speech/reporter' }
                  ]
                },
                {
                  text: 'Passive voice',
                  link: '/students/english/grammar/passive/',
                  collapsed: true,
                  items: [
                    { text: '🕵️ Crime Scene game', link: '/students/english/grammar/passive/crime-scene' }
                  ]
                },
                {
                  text: 'Tense & aspect',
                  link: '/students/english/grammar/tenses/',
                  collapsed: true,
                  items: [
                    { text: '🕰️ Time Travel Agency', link: '/students/english/grammar/tenses/time-agency' },
                    { text: '1 · Present simple & progressive', link: '/students/english/grammar/tenses/present' },
                    { text: '2 · Simple past', link: '/students/english/grammar/tenses/past' },
                    { text: '3 · Present perfect', link: '/students/english/grammar/tenses/present-perfect' },
                    { text: '4 · Past progressive', link: '/students/english/grammar/tenses/past-progressive' },
                    { text: '5 · Past perfect', link: '/students/english/grammar/tenses/past-perfect' },
                    { text: '6 · Present perfect progressive', link: '/students/english/grammar/tenses/perfect-progressive' },
                    { text: '7 · The future', link: '/students/english/grammar/tenses/future' }
                  ]
                },
                {
                  text: 'Word order',
                  link: '/students/english/grammar/word-order/',
                  collapsed: true,
                  items: [
                    { text: '🚂 Word Order Express', link: '/students/english/grammar/word-order/express' },
                    { text: '1 · Subject – verb – object', link: '/students/english/grammar/word-order/basics' },
                    { text: '2 · Manner, place, time', link: '/students/english/grammar/word-order/place-time' },
                    { text: '3 · Adverbs in the middle', link: '/students/english/grammar/word-order/adverbs' },
                    { text: '4 · Questions & negatives', link: '/students/english/grammar/word-order/questions' },
                    { text: '5 · Two objects & phrasal verbs', link: '/students/english/grammar/word-order/objects' },
                    { text: '6 · Subordinate clauses', link: '/students/english/grammar/word-order/clauses' },
                    { text: '7 · Inversion & emphasis', link: '/students/english/grammar/word-order/special' }
                  ]
                }
              ]
            },
            { text: 'Klasse 5', link: '/students/english/klasse_5/index' },
            { text: 'Klasse 6', link: '/students/english/klasse_6/index' },
            { text: 'Klasse 7', link: '/students/english/klasse_7/index' },
            { text: 'Klasse 8', link: '/students/english/klasse_8/index' },
            { text: 'Klasse 9', link: '/students/english/klasse_9/index' },
            { text: 'Klasse 10', link: '/students/english/klasse_10/index' },
            {
              text: 'Klasse 11',
              link: '/students/english/klasse_11/index',
              items: [
                {
                  text: 'The Commonwealth of Nations',
                  items: [
                    { text: 'Overview', link: '/students/english/klasse_11/The Commonwealth of Nations/index' },
                    { text: 'Historical Timeline', link: '/students/english/klasse_11/The Commonwealth of Nations/history_commonwealth_timeline' }
                  ]
                }
              ]
            },
            { text: 'Klasse 12', link: '/students/english/klasse_12/index' },
            { text: 'Spiele', link: '/students/english/spiele/index' }
          ]
        }
      ],
      '/students/daz/': [
        {
          text: 'Deutsch als Zweitsprache im Klassenzimmer',
          items: [
            {
              text: 'Grammatik',
              items: [
                { text: 'Präpositionen', link: '/students/daz/grammar/daz_prepositions' },
                { text: 'Fragewörter', link: '/students/daz/grammar/daz_w_questions' },
                { text: 'Modalverben', link: '/students/daz/grammar/daz_modals' }
              ]
            },
            { text: 'Vokabeln', link: '/students/daz/vocabulary/index' },
            { text: 'Nummernübung', link: '/students/daz/number_game/game_intro' }
          ]
        }
      ],
      '/teachers/': [
        {
          text: 'Lehrkräfte',
          items: [
            { text: 'Übersicht', link: '/teachers/index' },
            // Wird aus docs/.vitepress/theme/components/tools/tools.js erzeugt
            toolsSidebar,
            {
              text: 'Fortbildungen',
              items: [
                { text: 'Vibecoding', link: '/teachers/Fortbildungen/Vibecoding/index' },
                { text: 'Setup', link: '/teachers/Fortbildungen/Vibecoding/setup' },
                { text: 'How-to Vibecode', link: '/teachers/Fortbildungen/Vibecoding/how-to-vibecode' },
                { text: 'Vibecoding im Unterricht', link: '/teachers/Fortbildungen/Vibecoding/vibecoding-im-unterricht' },
                { text: 'Bedenken', link: '/teachers/Fortbildungen/Vibecoding/bedenken' },
                { text: 'Sharing is Caring', link: '/teachers/Fortbildungen/Vibecoding/sharing-is-caring' }
              ]
            },
            {
              text: 'Stundenentwürfe',
              items: [
                { text: 'Stundenentwürfe', link: '/teachers/Stundenentwuerfe/index' },
                {
                  text: 'KI in der Oberstufe', link: '/teachers/Stundenentwuerfe/ki-oberstufe/', collapsed: true,
                  items: [
                    { text: 'Grundkurs · 8 Stunden', link: '/teachers/Stundenentwuerfe/ki-oberstufe/grundkurs' },
                    { text: '1 · Wer legt die Regeln fest?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-01' },
                    { text: '2 · Drei Arten der Rückmeldung', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-02' },
                    { text: '3 · Wie gut ist unsere Regel?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-03' },
                    { text: '4 · Wie viel zählt ein Schalter?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-04' },
                    { text: '5 · T oder J?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-05' },
                    { text: '6 · Wir sind der Lernalgorithmus', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-06' },
                    { text: '7 · Was verschiebt der Bias?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-07' },
                    { text: '8 · Logik aus Gewichten', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-08' },
                    { text: '9 · Die Grenze im Koordinatensystem', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-09' },
                    { text: '10 · Warum scheitert XOR?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-10' },
                    { text: '11 · Ziffern im Test', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-11' },
                    { text: '12 · Wie weit daneben?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-12' },
                    { text: '13 · Bergab zum Minimum', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-13' },
                    { text: '14 · Drei Neuronen für XOR', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-14' },
                    { text: '15 · Wie lernt eine verborgene Schicht?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-15' },
                    { text: '16 · Was bedeutet „Bank“?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-16' },
                    { text: '17 · 95 Prozent für wen?', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-17' },
                    { text: '18 · Modellprüfung im Schulrat', link: '/teachers/Stundenentwuerfe/ki-oberstufe/stunde-18' },
                  ]
                },
                {
                  text: 'KI-Reihe Klasse 9',
                  link: '/teachers/Stundenentwuerfe/ki-reihe/',
                  collapsed: true,
                  items: [
                    { text: '1 · Finde die KI', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-01' },
                    { text: '2 · Schlag den Roboter I: feste Regeln', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-02' },
                    { text: '3 · Schlag den Roboter II: Der Roboter lernt', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-03' },
                    { text: '4 · Gute Äffchen, böse Äffchen', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-04' },
                    { text: '5 · Goldrausch', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-05' },
                    { text: '6 · Was passiert, wenn ich „Hey …“ sage?', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-06' },
                    { text: '7 · Mensch oder Maschine?', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-07' },
                    { text: '8 · Wenn KI unfair entscheidet', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-08' },
                    { text: '9 · Ein Tag mit AGI', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-09' },
                    { text: '10 · Forschen', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-10' },
                    { text: '11 · Plakat und Position', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-11' },
                    { text: '12 · Zukunftskonferenz', link: '/teachers/Stundenentwuerfe/ki-reihe/stunde-12' }
                  ]
                }
              ]
            },
            {
              text: 'Material',
              items: [
                { text: 'Material', link: '/teachers/Material/index' }
              ]
            }
          ]
        }
      ],
      '/en/students/informatik/': [
        {
          text: 'Computer Science',
          items: [
            { text: 'Computer Science Overview', link: '/en/students/informatik/index' },
            {
              text: 'Grade 7',
              link: '/en/students/informatik/inf_klasse_7/index',
              items: [
                {
                  text: 'Information and Data',
                  items: [
                    { text: 'Digital Media', link: '/en/students/informatik/inf_klasse_7/Informationen_Daten/Digitale_Medien' },
                    { text: 'Information & Data', link: '/en/students/informatik/inf_klasse_7/Informationen_Daten/Informationen_Daten' }
                  ]
                },
                {
                  text: 'Computer Systems',
                  items: [
                    { text: 'Hardware', link: '/en/students/informatik/inf_klasse_7/Informatiksysteme/Hardware' },
                    { text: 'Software', link: '/en/students/informatik/inf_klasse_7/Informatiksysteme/Software' }
                  ]
                },
                {
                  text: 'Algorithms',
                  link: '/en/students/informatik/inf_klasse_7/Algorithmen/index'
                }
              ]
            },
            {
              text: 'Grade 8',
              link: '/en/students/informatik/inf_klasse_8/index',
              items: [
                {
                  text: 'Algorithms',
                  items: [
                    { text: 'Introduction', link: '/en/students/informatik/inf_klasse_8/Algorithmen/alg_Einfuehrung' },
                    { text: 'Algorithms in Daily Life', link: '/en/students/informatik/inf_klasse_8/Algorithmen/alg_im_Alltag' },
                    { text: 'Algorithm Properties', link: '/en/students/informatik/inf_klasse_8/Algorithmen/alg_Eigenschaften' },
                    { text: 'Programming', link: '/en/students/informatik/inf_klasse_8/Algorithmen/Programmieren' }
                  ]
                },
                {
                  text: 'Networked Systems',
                  items: [
                    { text: 'Cooperation & Collaboration', link: '/en/students/informatik/inf_klasse_8/Vernetzte_Systeme/kooperation_Kollaboration' },
                    { text: 'Data Protection & Security', link: '/en/students/informatik/inf_klasse_8/Vernetzte_Systeme/Datenschutz_Datensicherheit' },
                    { text: 'Society', link: '/en/students/informatik/inf_klasse_8/Vernetzte_Systeme/Gesellschaft' }
                  ]
                }
              ]
            },
            {
              text: 'Grade 9',
              link: '/en/students/informatik/inf_klasse_9/index',
              items: [
                {
                  text: 'Databases',
                  items: [
                    { text: 'Database Structure', link: '/en/students/informatik/inf_klasse_9/Datenbanken/Aufbau_Datenbanken' }
                  ]
                },
                {
                  text: 'Networks',
                  items: [
                    { text: 'Fundamentals', link: '/en/students/informatik/inf_klasse_9/Netzwerke/Grundlagen' },
                    { text: 'Data Protection & Security', link: '/en/students/informatik/inf_klasse_9/Netzwerke/Datenschutz_Datensicherheit' },
                    { text: 'Encryption', link: '/en/students/informatik/inf_klasse_9/Netzwerke/Verschluesselung' },
                    { text: 'Society', link: '/en/students/informatik/inf_klasse_9/Netzwerke/Gesellschaft' }
                  ]
                },
                {
                  text: 'Artificial Intelligence',
                  items: [
                    { text: 'Introduction', link: '/en/students/informatik/inf_klasse_9/KI/Einfuehrung_KI' },
                    { text: 'Reinforcement Learning', link: '/en/students/informatik/inf_klasse_9/KI/bestarkendes_Lernen' },
                    { text: 'Supervised Learning', link: '/en/students/informatik/inf_klasse_9/KI/ueberwachtes_Lernen' },
                    { text: 'Unsupervised Learning', link: '/en/students/informatik/inf_klasse_9/KI/unueberwachtes_Lernen' }
                  ]
                },
              ]
            },
            {
              text: 'Grade 10',
              link: '/en/students/informatik/inf_klasse_10/index',
              items: [
                {
                  text: 'Algorithms and Programming',
                  items: [
                    { text: 'Block 1: Algorithm Properties & Variables', link: '/en/students/informatik/inf_klasse_10/Programmieren/block1' },
                    { text: 'Block 2: Data Types & Simple Conditionals', link: '/en/students/informatik/inf_klasse_10/Programmieren/block2' },
                    { text: 'Block 3: Linked Conditionals & while-Loops', link: '/en/students/informatik/inf_klasse_10/Programmieren/block3' },
                    { text: 'Block 4: For-Loops', link: '/en/students/informatik/inf_klasse_10/Programmieren/block4' },
                    { text: 'Block 5: Libraries & Functions', link: '/en/students/informatik/inf_klasse_10/Programmieren/block5' },
                    { text: 'Block 6: Complex Exercises', link: '/en/students/informatik/inf_klasse_10/Programmieren/block6' },
                    { text: 'Wiki', link: '/en/students/informatik/inf_klasse_10/Programmieren/pyturtle_wiki' },
                  ]
                },
                {
                  text: 'Languages and Automata',
                  items: [
                    { text: 'Languages', link: '/en/students/informatik/inf_klasse_10/Sprachen_Automaten' },
                    { text: 'Syntax and Semantics', link: '/en/students/informatik/inf_klasse_10/Sprachen_Automaten' }
                  ]
                }
              ]
            }
          ]
        }
      ],
      '/en/students/english/': [
        {
          text: 'English',
          items: [
            { text: 'English Classes', link: '/en/students/english/index' },
            { text: 'Grade 5', link: '/students/english/klasse_5/index' },
            { text: 'Grade 6', link: '/students/english/klasse_6/index' },
            { text: 'Grade 7', link: '/students/english/klasse_7/index' },
            { text: 'Grade 8', link: '/students/english/klasse_8/index' },
            { text: 'Grade 9', link: '/students/english/klasse_9/index' },
            { text: 'Grade 10', link: '/students/english/klasse_10/index' },
            {
              text: 'Grade 11',
              link: '/students/english/klasse_11/index',
              items: [
                {
                  text: 'The Commonwealth of Nations',
                  items: [
                    { text: 'Overview', link: '/students/english/klasse_11/The Commonwealth of Nations/index' },
                    { text: 'Historical Timeline', link: '/students/english/klasse_11/The Commonwealth of Nations/history_commonwealth_timeline' }
                  ]
                }
              ]
            },
            { text: 'Grade 12', link: '/students/english/klasse_12/index' }
          ]
        }
      ],
      '/en/students/daz/': [
        {
          text: 'German as a Second Language',
          items: [
            { text: 'German as Second Language', link: '/en/students/daz/index' },
            {
              text: 'Grammar',
              items: [
                { text: 'Prepositions', link: '/en/students/daz/grammar/daz_prepositions' },
                { text: 'Question Words', link: '/en/students/daz/grammar/daz_w_questions' },
                { text: 'Modal Verbs', link: '/en/students/daz/grammar/daz_modals' }
              ]
            },
            { text: 'Vocabulary', link: '/en/students/daz/vocabulary/index' },
            { text: 'Number Exercise', link: '/en/students/daz/number_game/game_intro' }
          ]
        }
      ],
      '/en/teachers/': [
        {
          text: 'Teachers',
          items: [
            { text: 'Overview', link: '/en/teachers/index' },
            {
              text: 'Digital Tools',
              items: [
                { text: 'Overview', link: '/en/teachers/Digitale_Tools/index' },
                { text: 'Card Creator', link: '/en/teachers/Digitale_Tools/card-creator-website/' },
                { text: 'Word Reveal', link: '/en/teachers/Digitale_Tools/word-reveal/' },
                { text: 'Table Reveal', link: '/en/teachers/Digitale_Tools/table-reveal/' },
                { text: 'Lessplan', link: '/en/teachers/Digitale_Tools/lessplan/' },
                { text: 'Pixel & Bits', link: '/en/teachers/Digitale_Tools/edu-pixel-draw/' },
                { text: 'Becimal', link: '/en/teachers/Digitale_Tools/becimal/' },
                { text: 'Binary-ASCII-Visualizer', link: '/en/teachers/Digitale_Tools/binary-ascii-visualizer/' },
                { text: 'EVA Stations', link: '/en/teachers/Digitale_Tools/eva-stationen/' },
                { text: 'Graphs', link: '/en/teachers/Digitale_Tools/Graphs/' },
                { text: 'Lock Simulation', link: '/en/teachers/Digitale_Tools/lock_simulation/' },
                { text: 'Logic Stories', link: '/en/teachers/Digitale_Tools/lories/' },
                { text: 'Memory Visualizer', link: '/en/teachers/Digitale_Tools/memory/' },
                { text: 'Dilemmataxi', link: '/en/teachers/Digitale_Tools/dilemmataxi/' }
              ]
            },
            {
              text: 'Professional Development',
              items: [
                { text: 'Vibecoding', link: '/en/teachers/Fortbildungen/Vibecoding/index' },
                { text: 'Setup', link: '/en/teachers/Fortbildungen/Vibecoding/setup' },
                { text: 'How-to Vibecode', link: '/en/teachers/Fortbildungen/Vibecoding/how-to-vibecode' },
                { text: 'Vibecoding in Classroom', link: '/en/teachers/Fortbildungen/Vibecoding/vibecoding-im-unterricht' },
                { text: 'Considerations', link: '/en/teachers/Fortbildungen/Vibecoding/bedenken' },
                { text: 'Sharing is Caring', link: '/en/teachers/Fortbildungen/Vibecoding/sharing-is-caring' }
              ]
            },
            {
              text: 'Lesson Plans',
              items: [
                { text: 'Lesson Plans', link: '/en/teachers/Stundenentwuerfe/index' }
              ]
            },
            {
              text: 'Materials',
              items: [
                { text: 'Materials', link: '/en/teachers/Material/index' }
              ]
            }
          ]
        }
      ],
      '/uk/students/informatik/': [
        {
          text: 'Інформатика',
          items: [
            { text: 'Огляд інформатики', link: '/uk/students/informatik/index' },
            {
              text: '7 клас',
              link: '/uk/students/informatik/inf_klasse_7/index',
              items: [
                {
                  text: 'Інформація та дані',
                  items: [
                    { text: 'Цифрові медіа', link: '/uk/students/informatik/inf_klasse_7/Informationen_Daten/Digitale_Medien' },
                    { text: 'Інформація та дані', link: '/uk/students/informatik/inf_klasse_7/Informationen_Daten/Informationen_Daten' }
                  ]
                },
                {
                  text: 'Комп\'ютерні системи',
                  items: [
                    { text: 'Апаратне забезпечення', link: '/uk/students/informatik/inf_klasse_7/Informatiksysteme/Hardware' },
                    { text: 'Програмне забезпечення', link: '/uk/students/informatik/inf_klasse_7/Informatiksysteme/Software' }
                  ]
                },
                {
                  text: 'Алгоритми',
                  link: '/uk/students/informatik/inf_klasse_7/Algorithmen/index'
                }
              ]
            },
            {
              text: '8 клас',
              link: '/uk/students/informatik/inf_klasse_8/index',
              items: [
                {
                  text: 'Алгоритми',
                  items: [
                    { text: 'Вступ', link: '/uk/students/informatik/inf_klasse_8/Algorithmen/alg_Einfuehrung' },
                    { text: 'Алгоритми в повсякденному житті', link: '/uk/students/informatik/inf_klasse_8/Algorithmen/alg_im_Alltag' },
                    { text: 'Властивості алгоритмів', link: '/uk/students/informatik/inf_klasse_8/Algorithmen/alg_Eigenschaften' },
                    { text: 'Програмування', link: '/uk/students/informatik/inf_klasse_8/Algorithmen/Programmieren' }
                  ]
                },
                {
                  text: 'Мережні системи',
                  items: [
                    { text: 'Співпраця та колаборація', link: '/uk/students/informatik/inf_klasse_8/Vernetzte_Systeme/kooperation_Kollaboration' },
                    { text: 'Захист даних та безпека', link: '/uk/students/informatik/inf_klasse_8/Vernetzte_Systeme/Datenschutz_Datensicherheit' },
                    { text: 'Суспільство', link: '/uk/students/informatik/inf_klasse_8/Vernetzte_Systeme/Gesellschaft' }
                  ]
                }
              ]
            },
            {
              text: '9 клас',
              link: '/uk/students/informatik/inf_klasse_9/index',
              items: [
                {
                  text: 'Бази даних',
                  items: [
                    { text: 'Структура баз даних', link: '/uk/students/informatik/inf_klasse_9/Datenbanken/Aufbau_Datenbanken' }
                  ]
                },
                {
                  text: 'Мережі',
                  items: [
                    { text: 'Основи', link: '/uk/students/informatik/inf_klasse_9/Netzwerke/Grundlagen' },
                    { text: 'Захист даних та безпека', link: '/uk/students/informatik/inf_klasse_9/Netzwerke/Datenschutz_Datensicherheit' },
                    { text: 'Шифрування', link: '/uk/students/informatik/inf_klasse_9/Netzwerke/Verschluesselung' },
                    { text: 'Суспільство', link: '/uk/students/informatik/inf_klasse_9/Netzwerke/Gesellschaft' }
                  ]
                },
                {
                  text: 'Штучний інтелект',
                  items: [
                    { text: 'Вступ', link: '/uk/students/informatik/inf_klasse_9/KI/Einfuehrung_KI' },
                    { text: 'Навчання з підкріпленням', link: '/uk/students/informatik/inf_klasse_9/KI/bestarkendes_Lernen' },
                    { text: 'Навчання з учителем', link: '/uk/students/informatik/inf_klasse_9/KI/ueberwachtes_Lernen' },
                    { text: 'Навчання без учителя', link: '/uk/students/informatik/inf_klasse_9/KI/unueberwachtes_Lernen' }
                  ]
                },
              ]
            },
            {
              text: '10 клас',
              link: '/uk/students/informatik/inf_klasse_10/index',
              items: [
                {
                  text: 'Алгоритми та програмування',
                  items: [
                    { text: 'Блок 1: Властивості алгоритмів та змінні', link: '/uk/students/informatik/inf_klasse_10/Programmieren/block1' },
                    { text: 'Блок 2: Типи даних та прості умови', link: '/uk/students/informatik/inf_klasse_10/Programmieren/block2' },
                    { text: 'Блок 3: Складні умови та цикли while', link: '/uk/students/informatik/inf_klasse_10/Programmieren/block3' },
                    { text: 'Блок 4: Цикли for', link: '/uk/students/informatik/inf_klasse_10/Programmieren/block4' },
                    { text: 'Блок 5: Бібліотеки та функції', link: '/uk/students/informatik/inf_klasse_10/Programmieren/block5' },
                    { text: 'Блок 6: Складні завдання', link: '/uk/students/informatik/inf_klasse_10/Programmieren/block6' },
                    { text: 'Довідник', link: '/uk/students/informatik/inf_klasse_10/Programmieren/pyturtle_wiki' },
                  ]
                },
                {
                  text: 'Мови та автомати',
                  items: [
                    { text: 'Мови', link: '/uk/students/informatik/inf_klasse_10/Sprachen_Automaten' },
                    { text: 'Синтаксис та семантика', link: '/uk/students/informatik/inf_klasse_10/Sprachen_Automaten' }
                  ]
                }
              ]
            }
          ]
        }
      ],
      '/uk/students/english/': [
        {
          text: 'Англійська мова',
          items: [
            { text: 'Уроки англійської', link: '/uk/students/english/index' },
            { text: '5 клас', link: '/students/english/klasse_5/index' },
            { text: '6 клас', link: '/students/english/klasse_6/index' },
            { text: '7 клас', link: '/students/english/klasse_7/index' },
            { text: '8 клас', link: '/students/english/klasse_8/index' },
            { text: '9 клас', link: '/students/english/klasse_9/index' },
            { text: '10 клас', link: '/students/english/klasse_10/index' },
            {
              text: '11 клас',
              link: '/students/english/klasse_11/index',
              items: [
                {
                  text: 'Співдружність Націй',
                  items: [
                    { text: 'Огляд', link: '/students/english/klasse_11/The Commonwealth of Nations/index' },
                    { text: 'Історична хронологія', link: '/students/english/klasse_11/The Commonwealth of Nations/history_commonwealth_timeline' }
                  ]
                }
              ]
            },
            { text: '12 клас', link: '/students/english/klasse_12/index' }
          ]
        }
      ],
      '/uk/students/daz/': [
        {
          text: 'Німецька як друга мова',
          items: [
            { text: 'Німецька як друга мова', link: '/uk/students/daz/index' },
            {
              text: 'Граматика',
              items: [
                { text: 'Прийменники', link: '/uk/students/daz/grammar/daz_prepositions' },
                { text: 'Питальні слова', link: '/uk/students/daz/grammar/daz_w_questions' },
                { text: 'Модальні дієслова', link: '/uk/students/daz/grammar/daz_modals' }
              ]
            },
            { text: 'Словниковий запас', link: '/uk/students/daz/vocabulary/index' },
            { text: 'Вправи з числами', link: '/uk/students/daz/number_game/game_intro' }
          ]
        }
      ],
      '/uk/teachers/': [
        {
          text: 'Для вчителів',
          items: [
            { text: 'Ресурси для вчителів', link: '/uk/teachers/index' },
            { text: 'Викладання англійської', link: '/uk/teachers/t_english/index' }
          ]
        }
      ],
      
      // Default sidebar for German pages
      '/': [
        {
          text: 'Hauptseiten',
          items: [
            { text: 'Englischunterricht', link: '/students/english/index' },
            { text: 'Informatikunterricht', link: '/students/informatik/index' },
            { text: 'Deutsch als Zweitsprache im Klassenzimmer', link: '/students/daz/index' }
          ]
        }
      ]
    },
  }
})
