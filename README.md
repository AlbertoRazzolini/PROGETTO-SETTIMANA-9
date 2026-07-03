# Netflix Clone

Clone della home page di Netflix realizzato in React (Vite). L'app pesca i dati dei film e delle serie TV in tempo reale dalle API di [OMDB](https://www.omdbapi.com/), componendo gallery scorrevoli, una ricerca e una modale di commenti/rating per ogni titolo.

## Indice

- [Funzionalità](#funzionalità)
- [Struttura del progetto](#struttura-del-progetto)
- [Setup e avvio](#setup-e-avvio)
- [Script disponibili](#script-disponibili)
- [Tecnologie usate](#tecnologie-usate)
- [API esterne](#api-esterne)
- [Note di progetto](#note-di-progetto)
- [Limiti noti](#limiti-noti)
- [Autore](#autore)

## Funzionalità

- **Gallery a scorrimento orizzontale** per Movies, Serie TV e le saghe de Il Signore degli Anelli e Star Wars. Ad ogni caricamento vengono scelti a caso alcuni termini di ricerca da un pool più ampio, così la home mostra film diversi ogni volta.
- **"I migliori"**: raccoglie i risultati caricati da tutte le gallery (Movies, Serie TV, LOTR, Star Wars), li deduplica per `imdbID` e mostra gli 8 con il rating IMDb più alto.
- **Ricerca**: campo nell'header collegato allo state; dopo una breve pausa nella digitazione (debounce di 400ms) interroga OMDB e sostituisce la home con i risultati corrispondenti, tornando alla home normale non appena il campo viene svuotato.
- **Modale commenti**: cliccando su una locandina si apre una modale (react-bootstrap `Modal`) con i commenti esistenti per quel titolo (voto 1-5 e testo) e un form per aggiungerne di nuovi o eliminare quelli esistenti.
- **Gestione errori e fallback**: uno spinner durante il caricamento di ogni gallery, un messaggio di errore se una richiesta fallisce, e un placeholder testuale con il titolo del film al posto della locandina quando questa manca o il link è rotto (intercettato con `onError` sull'immagine).

## Struttura del progetto

```
src/
├── staticComponents/   # Header, Footer, SearchBar
├── components/         # Card, Gallery, MovieRow, CommentsModal
├── api/                # funzioni fetch verso OMDB e l'API dei commenti
├── App.jsx             # composizione delle sezioni della home
```

## Setup e avvio

1. Installa le dipendenze:
   ```
   npm install
   ```
2. Crea un file `.env` a partire da `.env.example` e inserisci le tue chiavi:
   ```
   VITE_OMDB_API_KEY=la_tua_chiave_omdb
   VITE_STRIVE_TOKEN=il_tuo_bearer_token
   ```
   Il file `.env` non viene mai committato (è nel `.gitignore`): serve a tenere il bearer token, che dà accesso in scrittura all'API dei commenti, fuori dal codice sorgente.
3. Avvia il server di sviluppo:
   ```
   npm run dev
   ```

## Script disponibili

- `npm run dev` — avvia il server di sviluppo Vite con hot reload.
- `npm run build` — crea la build di produzione nella cartella `dist/`.
- `npm run lint` — esegue ESLint su tutto il progetto.

## Tecnologie usate

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [react-bootstrap](https://react-bootstrap.github.io/)
- [OMDB API](https://www.omdbapi.com/) per i dati di film e serie TV
- API dei commenti di Strive School per rating e commenti

## API esterne

**OMDB** (`www.omdbapi.com`): usata per cercare titoli (`s=`) e recuperarne i dettagli completi, incluso il rating IMDb (`i=`). Il piano gratuito consente **1000 richieste al giorno**; ogni caricamento della home ne può costare diverse decine, perché per ogni risultato di ricerca serve una chiamata dettaglio separata per avere il rating.

**Commenti (Strive School)** (`striveschool-api.herokuapp.com/api/comments`): API REST condivisa da tutto il bootcamp, richiede il Bearer token anche solo per leggere. Non supporta filtri lato server, quindi l'app scarica tutti i commenti e filtra lato client per `elementId` (a cui viene assegnato l'`imdbID` del film). Il token ha una scadenza (circa 14 giorni dall'emissione) e va rigenerato quando scade.

## Note di progetto

Vincoli seguiti nello sviluppo, utili per orientarsi nel codice:

- **Solo class component**, nessun hook: tutto lo state è gestito con `this.state`/`this.setState()`, il fetch parte da `componentDidMount()`.
- **Mobile-first CSS**: ogni foglio di stile parte dalle regole per schermi piccoli, poi le estende con `@media (min-width: ...)` per tablet e desktop.
- **react-bootstrap**: import sempre dal pacchetto principale (`import { Container, Row, Col } from "react-bootstrap"`), non dai singoli sotto-pacchetti.

## Limiti noti

- **Nessuna autenticazione utente**: i commenti sono su un database condiviso da tutto il bootcamp; non essendoci un sistema di login, l'app non distingue "i tuoi" commenti da quelli altrui (chiunque abbia il token può eliminare qualsiasi commento).
- **Nessuna persistenza lato server** di preferenze o cronologia di ricerca: ogni ricarica della pagina riparte da zero.
- **Ricerca leggera**: usa solo l'endpoint `s=` di OMDB (titolo/anno/poster), senza filtro per tipo né dettagli aggiuntivi come il rating, per limitare il consumo di richieste.

## Autore

Alberto Razzolini — progetto realizzato nell'ambito del bootcamp Epicode/Strive School.
