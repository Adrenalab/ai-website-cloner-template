# NOCTE — studio di layout da concept PARFS 2.0

Riferimento: concept e-commerce "PARFS 2.0" di Seative Digital (Behance gallery 259393947, Dribbble 26565649, reel IG DgnBMaKNT76).
Non esiste un sito live: ricostruzione da tavole Behance e frame del reel. Brand, testi e immagini sono segnaposto propri (NOCTE); nessun asset del concept è incluso.

## Sistema
- Font: Italiana (display), Manrope (testo), DM Mono (etichette) — gli stessi indicati nella tavola "Fonts" del concept.
- Palette: ink #17130f, umber #3a2c21, driftwood #8e7f62, sand #cbbda1, gold #ca9c65, cream #ebe6dc, paper #f2f1eb, graphite #4e4e4e.
- Fotografia prodotto sostituita da flaconi SVG (`bottle.tsx`) e set illustrati (`scene.tsx`).

## Sezioni (src/components/sites/nocte)
1. Header fisso: trasparente sull'hero, crema dopo; menu a pannello con miniature; borsa laterale.
2. Hero a tre pannelli con autoplay, avanzamento e pannelli laterali cliccabili.
3. Wordmark gigante + flacone + note olfattive scorrevoli.
4. Anatomia del flacone: sezione sticky, esplosione legata allo scroll.
5. Trittico di campioni: carte a ventaglio con hover.
6. Trova la tua fragranza: quiz in 2 passi con risultato aggiungibile.
7. Negozio: filtri, preferiti, aggiungi alla borsa, tile consulenza.
8. Edizione notturna: due card editoriali.
9. Footer: newsletter, link, wordmark a tutta larghezza.

## Da fare
- Sostituire i flaconi SVG con fotografia reale in `public/sites/nocte/`.
- Pagina prodotto e pagina collezione (presenti nel concept, non costruite).
