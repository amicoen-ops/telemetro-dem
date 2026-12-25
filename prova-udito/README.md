# Prova Udito

Pagina web di prova (una sola pagina, `index.html`) per sperimentare dal telefono le regolazioni di un apparecchio acustico: equalizzatore a 10 frequenze, riduzione del rumore regolabile, ascolto omnidirezionale e suono per l'acufene.

**È una prova usa e getta, non un dispositivo medico.** Serve a capire quali regolazioni aiutano, prima di costruire l'apparecchio vero (progetto Tympan).

**Indirizzo:** https://amicoen-ops.github.io/telemetro-dem/prova-udito/

Sta in una cartella della repo `telemetro-dem` solo perché quella repo è già pubblicata come sito (serve HTTPS per il microfono). Non c'entra con il Telemetro e non finisce nell'APK.

## Come si usa

1. Apri la pagina con Chrome sul telefono (serve HTTPS: da GitHub Pages funziona).
2. Metti le cuffie, volume del telefono a metà.
3. Spunta la casella di conferma e tocca **Avvia**; consenti il microfono.
4. Regola i cursori. **Ferma** spegne tutto.

Al primo avvio parte una guida in 6 passi; si riapre con il pulsante **Guida**.

## Cosa fa

| Sezione | Funzione | Limiti |
|---|---|---|
| Ambiente | Microfono del telefono in cuffia, volume 0–200% **separato per orecchio sinistro e destro** (0 = quell'orecchio non riceve nulla) | Un solo microfono: sempre omnidirezionale, stesso segnale ai due lati |
| Riduzione rumore | Espansore verso il basso, 0–100% (fino a −24 dB sul rumore di fondo) | Semplice, a banda unica |
| Taglio bassi | Filtro passa-alto 40–400 Hz | |
| Equalizzatore | 10 bande: 250, 500, 750 Hz, 1, 1.5, 2, 3, 4, 6, 8 kHz, ±12 dB, **una curva per orecchio** | |
| Acufene | Rumore bianco, rosa, marrone, a banda stretta, tono puro; volume, frequenza 250 Hz–12 kHz, orecchio sin/des | |
| Fascia tolta dall'ambiente | Attenua di 24 dB i suoni ambientali attorno alla frequenza dell'acufene (filtro Q 3) | Stessa frequenza del cursore «Frequenza» |
| Prova 60 secondi | Rumore a banda stretta per 60 s, poi silenzio: serve a osservare se l'acufene cala per un po' (inibizione residua) | Effetto, se c'è, temporaneo |
| Impostazioni | Salvataggio automatico sul telefono, copia delle regolazioni in testo | |

## «Tono in controfase»: cosa aspettarsi

L'onda in controfase annulla un suono che esiste nell'aria (è il principio delle cuffie a cancellazione). L'acufene non è un'onda nel condotto uditivo: nasce nel sistema uditivo, quindi non c'è nulla con cui l'onda opposta possa sommarsi. Uno studio controllato in doppio cieco sul trattamento «phase-shift» non ha trovato differenze rispetto a un tono normale. Dalla versione 3 l'opzione c'è comunque, su richiesta, come prova sperimentale: tipo di suono «Tono in controfase», un tono puro alla frequenza scelta con cursore **Fase** 0–360° (la fase viene spostata ritardando il tono: 360° = un periodo). Stesso volume massimo del tono puro e stesso limitatore. Su un acufene simile a un fruscio la fase non ha significato. Restano disponibili rumore a banda stretta, fascia tolta dall'ambiente e prova 60 secondi.

## Sicurezza

- Limitatore fisso in uscita (soglia −14 dB, rapporto 20:1), non regolabile dall'interfaccia.
- Guadagni massimi: ambiente 2×, equalizzatore +12 dB, tono 0.25, rumore 0.5.
- Non parte senza la conferma «ho le cuffie»: dall'altoparlante andrebbe in fischio (Larsen).
- Il volume reale in dB SPL non è misurato: dipende da telefono e cuffie. Tenere il volume del telefono a metà.

## Limiti noti

- **Ritardo**: con cuffie Bluetooth il suono dell'ambiente arriva in ritardo (eco). Con cuffie a filo è molto minore.
- Il browser deve restare aperto in primo piano per il microfono.
- La riduzione rumore richiede AudioWorklet (Chrome recente).

## Come è fatto

Web Audio API, nessuna libreria esterna, nessun dato inviato in rete.

```
microfono → passa-alto → espansore (AudioWorklet) → fascia acufene ┬→ 10 filtri SIN → volume SIN → canale 0 ┐
                                                                   └→ 10 filtri DES → volume DES → canale 1 ┤
rumore/tono → (passa-banda) → volume → bilanciamento sin/des ─────────────────────────────┤→ master → limitatore → cuffie
```

Le regolazioni stanno in `localStorage` (chiave `provaUdito.v2`). Quelle della versione 1, a canale unico, vengono lette una volta e assegnate all'orecchio sinistro.

## Storia delle modifiche

- 2026-12-25 — prima versione, pubblicata in `telemetro-dem/prova-udito/`.
- 2026-12-25 — versione 2: canali sinistro/destro separati (volume ed equalizzatore per orecchio; destro spento in partenza), fascia attorno alla frequenza dell'acufene tolta dall'ambiente, prova 60 secondi, suono per l'acufene a sinistra in partenza. Spiegato perché la cancellazione con onda opposta non è realizzabile.
- 2026-12-25 — versione 3: aggiunto «Tono in controfase (sperimentale)» con cursore Fase 0–360°.
