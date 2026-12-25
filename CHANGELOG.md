# Modifiche

## 2026-12-25 — Cartella ospite `prova-udito/`
- Aggiunta la cartella `prova-udito/`: una pagina di prova separata (equalizzatore, riduzione rumore, suono per acufene), ospitata qui solo per avere un indirizzo HTTPS. Documentazione in `prova-udito/README.md`.
- Il Telemetro non cambia. La compilazione dell'APK ora ignora le modifiche dentro `prova-udito/` (`paths-ignore` in `build-apk.yml`).

## 2026-12-07 — App Android (APK)
- Nuova app Android con Capacitor 8: impacchetta la stessa `index.html` di GitHub Pages.
- Permessi: fotocamera, posizione precisa; schermo bloccato in verticale.
- Icona propria (crocino rosso su montagna, fondo nero).
- Compilazione automatica su GitHub Actions a ogni push su `main`, APK firmato pubblicato nelle Release (`build-N`).
- Firma con una chiave usa e getta creata a ogni compilazione: nessun secret da configurare e nessuna chiave salvata nella repo. Conseguenza: per aggiornare l'app va disinstallata la versione precedente.
- Numero di versione visibile in fondo alle Impostazioni (`Versione app 0.1.N`; sulla pagina web `Versione web`).

## 2026-11-30 — Guida
- Tour iniziale in 8 passi al primo avvio, riapribile con il pulsante **?**.
- README.

## 2026-11-20 — Prima versione e miglioramenti
- Crocino, foto congelata, punto trascinabile, raggio proiettato sul modello del terreno (AWS Terrain Tiles), curvatura e rifrazione.
- Distanza in km/NM con intervallo di incertezza, quota del punto, dislivello, verifica di planata.
- Avvio che non si blocca se il browser nega i sensori (Brave).
- Modalità **Ostacolo**: base + cima, altezza nota facoltativa (stadimetria).
- Punto più piccolo, lente d'ingrandimento ×2–×16, regolazione fine a 1/4, zoom della fotocamera.
- Mappa interna con punto di scatto, bersaglio e linea (topografica, stradale, satellite).
