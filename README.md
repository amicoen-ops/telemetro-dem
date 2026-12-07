# Telemetro DEM

App web per misurare con il cellulare la distanza reale di montagne, rocce e ostacoli, anche in volo.

Due modi per usarla, con la stessa identica pagina:

- **App Android (APK):** scarica l'ultimo file `.apk` da [Releases](https://github.com/amicoen-ops/telemetro-dem/releases/latest) e installalo. Per aggiornare disinstalla prima la versione precedente: ogni APK ha una firma diversa (le impostazioni dell'app ripartono da zero). Al primo avvio concedi fotocamera e posizione.
- **Pagina web:** https://amicoen-ops.github.io/telemetro-dem/ (meglio in Chrome; in Brave consentire i sensori di movimento).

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

## Struttura della repo
| Percorso | Cosa contiene |
|---|---|
| `index.html` | L'app intera (HTML, CSS, JavaScript). È la pagina di GitHub Pages e la stessa che finisce nell'APK |
| `tools/build.mjs` | Copia `index.html` in `www/` e scrive il numero di versione dell'app (visibile in Impostazioni) |
| `capacitor.config.json`, `package.json` | Configurazione Capacitor (id app `it.amicoen.telemetrodem`) |
| `android/` | Progetto Android generato da Capacitor: permessi fotocamera/posizione, schermo verticale, icona, firma |
| `.github/workflows/build-apk.yml` | Compila l'APK a ogni modifica su `main` e lo pubblica nelle Release |

## Come esce un APK nuovo
1. Si modifica `index.html` (o altro) e si fa push su `main`.
2. GitHub Actions compila l'APK firmato e crea una Release `build-N` con il file `Telemetro-DEM-0.1.N.apk`.
3. Se la compilazione fallisce, Actions apre una issue con il registro dell'errore.

Non serve configurare nulla: a ogni compilazione Actions crea una chiave di firma usa e getta e la scarta alla fine. Per scelta non c'è una chiave fissa, quindi ogni APK ha una firma diversa e per aggiornare l'app va disinstallata la versione precedente.

Le modifiche sono descritte in [CHANGELOG.md](CHANGELOG.md).
