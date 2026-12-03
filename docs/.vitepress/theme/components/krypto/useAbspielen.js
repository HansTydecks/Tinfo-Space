import { onBeforeUnmount, ref } from 'vue'

/** Kleiner Abspieler für Schritt-Animationen: index läuft von -1 (Start) bis anzahl()-1. */
export function useAbspielen(anzahl, takt = 700) {
  const index = ref(-1)
  const laeuft = ref(false)
  let timer = null

  const stopp = () => {
    laeuft.value = false
    clearTimeout(timer)
  }
  const weiter = () => {
    if (index.value < anzahl() - 1) index.value++
    else stopp()
  }
  const zurueck = () => {
    stopp()
    if (index.value > -1) index.value--
  }
  const tick = () => {
    if (!laeuft.value) return
    weiter()
    if (laeuft.value) timer = setTimeout(tick, takt)
  }
  const abspielen = () => {
    if (laeuft.value) return stopp()
    if (index.value >= anzahl() - 1) index.value = -1
    laeuft.value = true
    timer = setTimeout(tick, 150)
  }
  const neu = () => {
    stopp()
    index.value = -1
  }
  const alles = () => {
    stopp()
    index.value = anzahl() - 1
  }
  onBeforeUnmount(stopp)
  return { index, laeuft, weiter: () => (stopp(), weiter()), zurueck, abspielen, neu, alles }
}
