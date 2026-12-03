// Gemeinsame Hilfsfunktionen für die Verschlüsselungs-Animationen (Klasse 8).
export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

/** Großbuchstaben, Umlaute ausgeschrieben, nur A–Z und Leerzeichen. */
export function normalisieren(text, mitLeerzeichen = true) {
  const t = String(text || '')
    .toUpperCase()
    .replace(/Ä/g, 'AE')
    .replace(/Ö/g, 'OE')
    .replace(/Ü/g, 'UE')
    .replace(/ß/g, 'SS')
    .replace(mitLeerzeichen ? /[^A-Z ]/g : /[^A-Z]/g, '')
  return mitLeerzeichen ? t.replace(/ +/g, ' ') : t
}

export const nr = (b) => ALPHABET.indexOf(b)
export const buchstabe = (n) => ALPHABET[((n % 26) + 26) % 26]

export function caesar(text, k) {
  return [...text].map((b) => (nr(b) < 0 ? b : buchstabe(nr(b) + k))).join('')
}

/** Liefert pro Zeichen { klar, schluessel, geheim } – Leerzeichen bekommen keinen Schlüsselbuchstaben. */
export function vigenereSchritte(text, schluessel) {
  const s = normalisieren(schluessel, false) || 'A'
  let i = 0
  return [...text].map((b) => {
    if (nr(b) < 0) return { klar: b, schluessel: '', geheim: b }
    const k = s[i++ % s.length]
    return { klar: b, schluessel: k, geheim: buchstabe(nr(b) + nr(k)) }
  })
}

/** Skytale: Text zeilenweise in `zeilen` Zeilen schreiben, spaltenweise lesen. Lücken werden mit X gefüllt. */
export function skytale(text, zeilen) {
  const t = normalisieren(text, false)
  const spalten = Math.max(1, Math.ceil(t.length / zeilen))
  const voll = t.padEnd(zeilen * spalten, 'X')
  const raster = []
  for (let z = 0; z < zeilen; z++) {
    raster.push([...voll.slice(z * spalten, (z + 1) * spalten)].map((b, s) => ({
      b,
      fueller: z * spalten + s >= t.length,
    })))
  }
  const reihenfolge = [] // [zeile, spalte] in Lesereihenfolge
  for (let s = 0; s < spalten; s++) for (let z = 0; z < zeilen; z++) reihenfolge.push([z, s])
  return { raster, spalten, reihenfolge, geheim: reihenfolge.map(([z, s]) => raster[z][s].b).join('') }
}
