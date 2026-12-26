# Partecipazione Monica e Claudio

## Struttura
    partecipazione/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── .nojekyll
    ├── README.md
    └── assets/
        ├── 00_fondo_interno.png   ├── 01_corpo_busta.png
        ├── 02_patta_esterno.png   ├── 03b_fiori.png
        ├── 04_patta_interno.png   ├── sigillo.png
        ├── sigillo_retro.png      ├── biglietto.jpg
        └── anteprima.jpg          (immagine per l'anteprima del link)

## Pubblicare gratis con GitHub Pages
1. Crea un account su github.com e conferma l'email.
2. "New repository" → nome `partecipazione` → **Public** → Create.
3. "uploading an existing file": trascina il CONTENUTO della cartella (index.html deve stare nella radice, con la cartella assets). Commit changes.
4. Settings → Pages → Source "Deploy from a branch" → branch `main`, cartella `/ (root)` → Save.
5. Dopo qualche minuto l'indirizzo è: https://NOMEUTENTE.github.io/partecipazione/

## Link per WhatsApp
1. In index.html, riga `og:image`, sostituisci NOMEUTENTE con il tuo nome utente (e `partecipazione` se hai usato un altro nome). Salva (Commit).
2. Apri il link sul telefono e controlla che funzioni.
3. Incollalo in una chat con te stesso, aspetta che compaia l'anteprima, poi invia.
Se compare un'anteprima vecchia o nessuna, prova ad aggiungere `?v=2` in fondo al link.

## Privacy
Con un account gratuito il repository è pubblico: nomi, data e indirizzo sono visibili a chiunque lo trovi.
La pagina chiede ai motori di ricerca di non indicizzarla (noindex), ma questo non la rende privata.

## Prova manuale (iPhone e Android, da link WhatsApp e da Safari/Chrome)
- [ ] La busta è centrata e non parte nulla senza tocco.
- [ ] Il sigillo si stacca dal basso e sale con la patta.
- [ ] Si vede la fodera (non il fronte verde) quando la patta è aperta.
- [ ] Il biglietto esce senza attraversare la tasca e senza scatti.
- [ ] "Ingrandisci", "Rivedi l'invito" e il sito di Villa Alessi funzionano.
- [ ] Ruota il telefono durante e dopo l'animazione.
- [ ] Con "Riduci movimento" attivo si arriva subito all'invito.
