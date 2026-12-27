import { defineAsyncComponent } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './style.css'
import PyRunner from './components/PyRunner.vue'
import SilentTeacherButton from './components/silent-teacher/SilentTeacherButton.vue'
import EnglishSilentTeacherButton from './components/silent-teacher-english/EnglishSilentTeacherButton.vue'
import PrepositionPictures from './components/silent-teacher-english/PrepositionPictures.vue'
import ReportedSpeechGraphic from './components/reported-speech/ReportedSpeechGraphic.vue'
import VideoBox from './components/VideoBox.vue'
import ReporterButton from './components/reported-speech/drill/ReporterButton.vue'
import PassiveGraphic from './components/passive/PassiveGraphic.vue'
import TenseGraphic from './components/tenses/TenseGraphic.vue'
import WordOrderGraphic from './components/word-order/WordOrderGraphic.vue'
import CaseButton from './components/passive/drill/CaseButton.vue'
import AgencyButton from './components/tenses/drill/AgencyButton.vue'
import ExpressButton from './components/word-order/drill/ExpressButton.vue'
import SortierAufgabe from './components/sortieren/SortierAufgabe.vue'
import ToolOverview from './components/tools/ToolOverview.vue'
import ToolInfo from './components/tools/ToolInfo.vue'

/** @type {import('vitepress').Theme} */
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('PyRunner', PyRunner)
    app.component('SilentTeacherButton', SilentTeacherButton)
    app.component('EnglishSilentTeacherButton', EnglishSilentTeacherButton)
    app.component('PrepositionPictures', PrepositionPictures)
    app.component('ReportedSpeechGraphic', ReportedSpeechGraphic)
    app.component('VideoBox', VideoBox)
    app.component('ReporterButton', ReporterButton)
    app.component('PassiveGraphic', PassiveGraphic)
    app.component('TenseGraphic', TenseGraphic)
    app.component('WordOrderGraphic', WordOrderGraphic)
    app.component('CaseButton', CaseButton)
    app.component('AgencyButton', AgencyButton)
    app.component('ExpressButton', ExpressButton)
    app.component('SortierAufgabe', SortierAufgabe)
    app.component('ToolOverview', ToolOverview)
    app.component('ToolInfo', ToolInfo)
    // Das Spiel samt aller Aufgaben wird nur auf der Silent-Teacher-Seite nachgeladen
    // Algorithmus-Animationen (Sortieren/Suchen): nur auf den /animationen/-Seiten laden
    app.component(
      'AlgoAnimation',
      defineAsyncComponent(() => import('./components/algo-animation/AlgoAnimation.vue')),
    )
    // Verschlüsselungs-Animationen (Cäsar, Vigenère, Skytale): nur auf den Kapitelseiten laden
    app.component(
      'KryptoAnimation',
      defineAsyncComponent(() => import('./components/krypto/KryptoAnimation.vue')),
    )
    // Rekursion: Matrjoschka (Merkbild) und Würfeltreppe (summe(n)) im Python-Kurs
    app.component(
      'RekursionAnimation',
      defineAsyncComponent(() => import('./components/rekursion/RekursionAnimation.vue')),
    )
    // Grafiken und Animationen im Kapitel „Künstliche Intelligenz“
    app.component(
      'KiGrafik',
      defineAsyncComponent(() => import('./components/ki/KiGrafik.vue')),
    )
    // Modulo-Visualizer: Canvas-Animationen nur auf der Visualizer-Seite laden
    app.component(
      'ModuloVisualizer',
      defineAsyncComponent(() => import('./components/modulo/ModuloVisualizer.vue')),
    )
    app.component(
      'SilentTeacher',
      defineAsyncComponent(() => import('./components/silent-teacher/SilentTeacher.vue')),
    )
    app.component(
      'ReportedSpeechReporter',
      defineAsyncComponent(() => import('./components/reported-speech/drill/ReportedSpeechReporter.vue')),
    )
    app.component(
      'PassiveCrimeScene',
      defineAsyncComponent(() => import('./components/passive/drill/PassiveCrimeScene.vue')),
    )
    app.component(
      'TimeTravelAgency',
      defineAsyncComponent(() => import('./components/tenses/drill/TimeTravelAgency.vue')),
    )
    app.component(
      'WordOrderExpress',
      defineAsyncComponent(() => import('./components/word-order/drill/WordOrderExpress.vue')),
    )
    app.component(
      'NoseDive',
      defineAsyncComponent(() => import('./components/nose-dive/NoseDive.vue')),
    )
    app.component(
      'EnglishSilentTeacher',
      defineAsyncComponent(() => import('./components/silent-teacher-english/EnglishSilentTeacher.vue')),
    )
  }
}
