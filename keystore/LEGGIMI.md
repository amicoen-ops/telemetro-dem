# Chiave di firma

`telemetro.keystore.enc` viene creata da GitHub Actions alla prima compilazione e salvata qui **cifrata** (AES-256).
La password è solo nel secret `KEYSTORE_PASSWORD` della repo: senza quella il file è inutilizzabile.
Non cancellare il file né cambiare il secret: tutte le versioni dell'APK devono avere la stessa firma per installarsi una sopra l'altra.
