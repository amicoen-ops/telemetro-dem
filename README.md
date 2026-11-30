# Telemetro DEM

App web per misurare con il cellulare la distanza reale di montagne, rocce e ostacoli, anche in volo.

**Apri sul telefono:** https://amicoen-ops.github.io/telemetro-dem/ (meglio in Chrome; in Brave consentire i sensori di movimento).

## Come funziona
1. Inquadra con il crocino e premi **MISURA**: la foto si congela.
2. Tocca per piazzare il punto, trascina per la regolazione fine (la lente in alto ingrandisce ×2–×16).
3. **Terreno**: il raggio di mira (GPS + bussola + inclinazione) viene proiettato sul modello del terreno (AWS Terrain Tiles, ~30 m), con curvatura e rifrazione.
   **Ostacolo**: per alberi, edifici e tralicci che il modello non contiene: punto rosso alla base, blu in cima, altezza nota facoltativa (stadimetria).
4. Risultato: distanza in km/NM con intervallo di incertezza, quota del punto, dislivello, planata raggiungibile.
5. **Mappa**: punto di scatto, bersaglio e linea di mira su mappa topografica, stradale o satellite.

Al primo avvio parte una guida a passi; si riapre con il pulsante **?**.

## Limiti
- La precisione dipende da bussola e inclinazione del telefono (circa ±0,2–0,3°): l'app mostra sempre l'intervallo.
- Servono rete (tile del terreno e mappa), HTTPS e i permessi per fotocamera, posizione e sensori.
- Prototipo: non usarlo come unico riferimento in volo.
