1) A che cosa serve provideHttpClient() e in quale file si scrive?

provideHttpClient() registra il client HTTP di Angular nell'applicazione, così i servizi possono ottenerlo. Si scrive in providers di src/app/app.config.ts.

2. Perché getFact() restituisce un Observable<CatFact> e non direttamente un CatFact? Quando parte la richiesta?

Perché la rete è asincrona, il fatto non esiste, arriverà quando il server risponde. La richiesta parte solo quando qualcuno chiama subscribe()

3. Perché fatto, loading ed errore sono signal? Che cosa rischierei con proprietà semplici?

Il dato arriva in ritardo. Un signal avvisa Angular che il valore è cambiato, quindi la pagina si aggiorna e i valori in @if (spinner, alert, card) restano.

4. Richiesta a catfact.ninja nella scheda Network
Metodo: GET
Stato: 200 OK
Content-Type: application/json
Durata: circa 250 ms
Modalità Offline: la richiesta fallisce e compare l'alert rosso Impossibile caricare il fatto: Http failure response for https://catfact.ninja/fact: 0 undefined.

5. Perché ng g environments crea due file? Quale usa ng serve e quale ng build?

Perché le configurazioni sono due: sviluppo e produzione. Nel codice si importa solo environment e Angular sceglie il file giusto. Per questo la chiave va scritta in entrambi i file.

6. Perché i due file di environment sono nel .gitignore e environment.example.ts no? Che cosa deve fare chi clona il repository?

I due file contengono la chiave personale, che è una credenziale. environment.example.ts contiene solo DEMO_KEY, quindi si può pubblicare e serve a mostrare quali valori servono. Chi clona deve copiare il file di esempio nei due file reali e inserire la propria chiave

8. Quali codici di stato gestisce la pagina NASA?
0: nessuna risposta dal server, per esempio connessione assente.
400: data non valida, per esempio fuori dall'intervallo tra il 16 giugno 1995 e oggi.
403: chiave API non valida, per esempio copiata male.
404: nessuna foto per quella data, forse non ancora pubblicata.
429: troppe richieste, limite della chiave superato.

9. Perché a scuola la DEMO_KEY si esaurisce molto prima che a casa?

Perché il limite della DEMO_KEY è conteggiato per indirizzo IP

10. La chiave è fuori da GitHub ma visibile nella scheda Network. È un problema?

Dipende da quanto vale la chiave. È un problema quando la chiave dà accesso a dati privati perché chiunque apra la scheda Network la può copiare e usare. Il .gitignore protegge il repository, non il browser