# Webapp React — Front-end D&D Character Planner

Single Page Application del progetto d'esame full-stack **D&D Character Planner**. Questo repository contiene **solo il front-end**; il back-end Express + Prisma si trova nel repository affiancato `../webapp-express` (vedi `../webapp-express/README.md`).

## Panoramica

L'app permette di:

- consultare la lista dei personaggi e il dettaglio di ciascuno;
- creare un personaggio scegliendo nome, classe, razza, stato e immagine;
- modificare un personaggio esistente;
- eliminare un personaggio;
- autenticarsi con Auth0 e vedere le azioni di scrittura solo quando si è autenticati.

I dati arrivano dall'API back-end su `http://localhost:3000`; le letture sono pubbliche, mentre creazione, modifica ed eliminazione richiedono un token JWT.

## Stack tecnologico

| Ambito | Tecnologia |
|---|---|
| UI | React 19 |
| Build/dev server | Vite 8 (`pnpm dev`, porta `5173`) |
| Routing | react-router 8 (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Outlet`) |
| Stili | Bootstrap 5 importato da `node_modules` |
| Icone | lucide-react |
| Notifiche | react-toastify |
| Autenticazione | `@auth0/auth0-react` (Auth0 SPA SDK) |
| Qualità | ESLint 10 + plugin React Hooks / React Refresh |
| Package manager | pnpm |

## Struttura delle cartelle

```text
webapp-react/
├─ index.html
├─ vite.config.js
├─ eslint.config.js
├─ src/
│  ├─ main.jsx                 # bootstrap React + Auth0Provider
│  ├─ App.jsx                  # rotte
│  ├─ index.css                # stili custom
│  ├─ assets/                  # avatarExample.jpg, hero.png, icone
│  ├─ layouts/
│  │  ├─ AppLayout.jsx         # header + Outlet + ToastContainer + footer
│  │  ├─ HeaderLayout.jsx      # navbar, login/logout, visibilità per auth
│  │  └─ FooterLayout.jsx
│  ├─ pages/
│  │  ├─ HomePage.jsx
│  │  ├─ CharactersPage.jsx    # lista personaggi
│  │  ├─ SingleCharacterPage.jsx
│  │  ├─ NewCharacter.jsx
│  │  ├─ UpdateCharacterPage.jsx
│  │  ├─ LoginPage.jsx
│  │  ├─ AboutPage.jsx
│  │  ├─ ContactPage.jsx
│  │  └─ NotFound.jsx
│  ├─ components/
│  │  ├─ features/
│  │  │  ├─ CharacterForm.jsx  # form riusato per create/update
│  │  │  └─ DeleteCharacter.jsx
│  │  └─ ui/
│  │     └─ Alert.jsx
│  └─ libs/
│     ├─ vars.js               # stati personaggio
│     └─ utils.js              # livelli 1–20
└─ .env                        # ignorato da Git
```

## Rotte

| Path | Pagina | Note |
|---|---|---|
| `/` | `HomePage` | Messaggio di login e note di sviluppo |
| `/characters` | `CharactersPage` | Lista con fetch `GET /characters` |
| `/characters/:id` | `SingleCharacterPage` | Dettaglio, `Edit` e `Delete` se autenticato |
| `/new-character` | `NewCharacter` | Form di creazione (protetto lato UI) |
| `/characters/:id/update` | `UpdateCharacterPage` | Carica il personaggio e riusa il form |
| `/login` | `LoginPage` | Bottone `loginWithRedirect` |
| `/about` | `AboutPage` | Contenuto segnaposto |
| `/contact` | `ContactPage` | Contenuto segnaposto |
| `*` | `NotFound` | 404 |

## Flusso dati e componenti

- **`CharactersPage`** — `useEffect` + `useState` per `GET /characters`; mostra card con immagine (dal DB o avatar), nome, livello, HP e link al dettaglio.
- **`SingleCharacterPage`** — `useParams` per l'id, `GET /characters/:id`, visualizza i campi della scheda; `Edit` e `DeleteCharacter` compaiono solo se `isAuthenticated`.
- **`NewCharacter`** — contiene solo l'intestazione e renderizza `CharacterForm` senza prop.
- **`UpdateCharacterPage`** — `GET /characters/:id`, gestisce `loading`/`not found`, poi passa `character` a `CharacterForm` con `key={character.id}`.
- **`CharacterForm`** — componente unico per create/update:
  - deriva `isEdit` dalla presenza di `character`;
  - carica `/classes` e `/races` con due `useEffect`;
  - gestisce nome, classe (bottoni colorati con `color_class`), razza, stato e immagine;
  - invia `FormData` con `POST /characters` o `PATCH /characters/:id`;
  - aggiunge `Authorization: Bearer <token>` tramite `getAccessTokenSilently()`;
  - reindirizza al dettaglio con `navigate`.
- **`DeleteCharacter`** — `confirm`, `DELETE /characters/:id`, gestione errori 404/401/altro con `react-toastify`.
- **`HeaderLayout`** — navbar con `NavLink`, link `New Character` visibile solo se autenticato, bottone `Logout`.
- **`AppLayout`** — `HeaderLayout`, `Outlet`, `ToastContainer`, `FooterLayout`.

## Autenticazione

`src/main.jsx` avvolge `<App />` in `Auth0Provider`:

```jsx
<Auth0Provider
  domain={import.meta.env.VITE_AUTH_DOMAIN}
  clientId={import.meta.env.VITE_AUTH_CLIENT}
  cacheLocation="localstorage"
  useRefreshTokens
  authorizationParams={{
    redirect_uri: window.location.origin,
    audience: import.meta.env.VITE_AUTH_AUDIENCE,
  }}
>
  <App />
</Auth0Provider>
```

- Il login parte da `LoginPage` con `loginWithRedirect`.
- Il token per le API si ottiene con `getAccessTokenSilently()` e viene inviato come `Bearer`.
- La UI nasconde `Edit`, `Delete`, `New Character` e reindirizza dal form se non autenticati.
- Il back-end richiede che il claim `sub` corrisponda al proprio `OWNER_ID`.

## Variabili d'ambiente

Creare un file `.env` nella root del front-end. **Nessun valore è versionato** (`.env` è in `.gitignore`).

| Variabile | Uso |
|---|---|
| `VITE_API_BACKEND` | Base URL del back-end, es. `http://localhost:3000` |
| `VITE_AUTH_DOMAIN` | Dominio del tenant Auth0 |
| `VITE_AUTH_CLIENT` | Client ID dell'applicazione SPA |
| `VITE_AUTH_AUDIENCE` | Audience dell'API Auth0 |

## Avvio in locale

Prerequisiti: Node.js, pnpm e il back-end avviato su `http://localhost:3000`.

```bash
pnpm install
# creare .env con le variabili elencate sopra
pnpm dev
```

Vite espone l'app su `http://localhost:5173`. Altri comandi:

```bash
pnpm build    # build di produzione
pnpm preview  # anteprima della build
pnpm lint     # ESLint
```

## Cronologia commit (FE1–FE38)

Identificativi `FE1`…`FE38` in ordine cronologico (dal primo all'ultimo commit del repository front-end). Il titolo originale è quello di Git.

### Fase 1 — Setup, layout e routing (FE1–FE11)

`FE1` | Start project  
Scaffold Vite + React, ESLint, asset, `.gitignore` e README template. | Creare la base della SPA.

`FE2` | pnpm add react-router  
Aggiunto `react-router`. | Abilitare la navigazione client-side.

`FE3` | Applayout-test  
Primo `AppLayout` e uso in `App`. | Avere un layout comune alle pagine.

`FE4` | pages and routes  
Create `HomePage`, `AboutPage`, `ContactPage` e relative `Routes`. | Definire la struttura delle pagine.

`FE5` | pnpm add lucide-react + outlet in appLayout  
Aggiunto `lucide-react`; `Outlet` in `AppLayout`. | Icone e rendering delle pagine annidate.

`FE6` | HeaderLayout e FooterLayout  
Creati `HeaderLayout` e `FooterLayout`. | Separare struttura e contenuto delle pagine.

`FE7` | import di bootstrap dal node_modules in main.jsx  
Importato il CSS di Bootstrap da `node_modules` in `main.jsx`. | Usare Bootstrap senza CDN.

`FE8` | Navbar in header e change css styles per la nav  
Navbar in header con `NavLink` e stili dedicati. | Navigazione principale.

`FE9` | isActive  
Evidenziazione del link attivo tramite `isActive`. | Dare feedback sulla pagina corrente.

`FE10` | Error404  
Creata `NotFound` e rotta catch-all `*`. | Gestire gli URL errati.

`FE11` | Error-fix  
Correzioni a CSS e markup della 404. | Sistemare il render della pagina di errore.

### Fase 2 — Lista e dettaglio personaggi (FE12–FE18)

`FE12` | Creazione Page characters con route e header navBar  
Creata `/characters`, pagina e voce navbar. | Dare accesso alla lista personaggi.

`FE13` | CharacterPage first accrocco  
Fetch di `http://localhost:3000/characters`, stato e prime card. | Mostrare dati reali dal back-end.

`FE14` | creazone index CharactersPage.jsx  
Layout card con area immagine, nome, livello e HP. | Migliorare la presentazione dell'index.

`FE15` | Collegamento della rotta a id per ogni tasto della card del pg E SIngleCharacterPage.jsx  
Link a `/characters/:id` e pagina dettaglio con `useParams`. | Navigazione lista → dettaglio.

`FE16` | Change da singleCharPage  
Aggiornati titolo dell'app e voci navbar. | Allineare naming e contenuti.

`FE17` | Fix con backend  
Passaggio a `current_level`/`current_hp` e struttura del dettaglio. | Allineamento al nuovo schema del back-end.

`FE18` | Test PlaceholderImage  
Avatar segnaposto, stili card/immagine e campi correnti. | UI usabile anche senza immagini.

### Fase 3 — Form di creazione (FE19–FE24)

`FE19` | Bottoni per le classi con css integrato post cambio database  
Creata `NewCharacter`, fetch `/classes`, bottoni colorati e array livelli. | Selezione classe guidata e coerente con `color_class`.

`FE20` | creazione tutte useState, value inseriti, e fix di class e race con 2 useEffect per fare dei consoleLog  
Stati per i campi e fetch di classi/razze con `useEffect`. | Caricare le opzioni dal back-end.

`FE21` | Rimozione degli useState() aggiuntivi e utilizzo del singolo useState di fields  
Rimossi gli stati separati; uso di un unico oggetto `fields`; aggiornata `CharactersPage`. | Semplificare la gestione del form.

`FE22` | Sumbit  
Handler di submit con `POST` JSON e `navigate` al dettaglio. | Creare il personaggio dal form.

`FE23` | delete  
Creato `DeleteCharacter` con `confirm` e `DELETE`; integrato nel dettaglio. | Cancellare un personaggio dalla UI.

`FE24` | pnpm add react-toastify import in appLayout ...  
Aggiunto `react-toastify`, `ToastContainer` in `AppLayout`, toast di successo dopo il delete. | Dare feedback all'utente.

### Fase 4 — Refactor form, update e immagini (FE25–FE29)

`FE25` | Refactoring. Ho spostato il NewCharacter in CharacterForm per poi utilizzare questo secondo anche per update  
Form spostato in `CharacterForm`; `NewCharacter` lo riusa. | Riusare lo stesso form per create e update.

`FE26` | inserimento nel characterForm del form Image  
Campo immagine, stato iniziale da `character`, radio per lo stato, `UpdateCharacterPage`, `vars.js`. | Supportare upload e modifica.

`FE27` | cambio in FormData  
Invio `FormData` invece di JSON; file immagine; dettaglio con immagine dal DB. | FormData è necessario per gestire il file con multer.

`FE28` | .env nell'ignore con il localHost . If nell'src di <img> se c'è immagine DB metti quella senno l'avatar  
`.env` in `.gitignore`; uso di `VITE_API_BACKEND`; fallback immagine avatar. | Configurazione per ambiente e UI robusta senza immagine.

`FE29` | image preview (di quella del db se c'è senno nulla)  
Preview dell'immagine nel form e regole CSS per le immagini. | Mostrare l'immagine corrente durante l'edit.

### Fase 5 — Autenticazione Auth0 (FE30–FE38)

`FE30` | installazione auth e approvazione build  
Aggiunto `@auth0/auth0-react`; approvazione della build. | Integrare l'autenticazione nella SPA.

`FE31` | Auth0Provider che wrappa App copiando il quickstart dal sito  
`Auth0Provider` attorno ad `App`. | Rendere disponibile lo stato auth a tutta l'app.

`FE32` | .env con i domain client, audience e fix del main.jsx con i .env importati e spostamento in authorizationParams  
Env per domain/client/audience; configurazione in `authorizationParams`. | Configurare tenant e audience del token.

`FE33` | Change Api in Auth0 (aveva il simbolo &) cambio file main.jsx e login funzionante ...  
Corretto `cacheLocation`/`useRefreshTokens`; creata `LoginPage` e rotta `/login`. | Login funzionante.

`FE34` | Logout button e visibilità navbar da autenticazione  
Logout, navbar condizionale e `Alert` di login. | UI coerente con lo stato di autenticazione.

`FE35` | SIngleCP tolgo pulsanti se non sei autenticato (in vista). In characterForm rimuovo la chance di accedere da url a quella pagina se non autenticato.  
`Edit`/`Delete` solo se autenticati; redirect dal form se non auth. | Nascondere azioni non consentite lato UI.

`FE36` | try catch del deleted per i vari errori  
Gestione errori 404/401/altro con toast. | Messaggi chiari e nessun crash.

`FE37` | Token e funzione di useAuth0 per ottenerlo. Headers nella fetch per il token . ORa si puo cancellare Front-end perchè authrorized  
`getAccessTokenSilently` + `Authorization: Bearer` nella DELETE. | Il back-end ora richiede JWT.

`FE38` | CharacterForm con authorization token (no try-catch)  
Token Bearer nelle richieste POST/PATCH del form. | Autorizzare create e update.

## Limiti noti

- Diverse fetch usano ancora `http://localhost:3000` hardcoded, nonostante esista `VITE_API_BACKEND`.
- Sono presenti testi segnaposto/TODO in `HomePage`, `NewCharacter`, `SingleCharacterPage` e nelle card.
- `AboutPage` e `ContactPage` contengono solo lorem ipsum.
- Il form gestisce solo nome, classe, razza, stato e immagine: gli altri campi supportati dal back-end non sono editabili dalla UI.
- Il submit di `CharacterForm` non ha `try/catch`, a differenza di `DeleteCharacter`.
- Il CSS di `react-toastify` non viene importato: `ToastContainer` è montato ma senza gli stili della libreria.
- In creazione, la preview dell'immagine può costruire un URL con `undefined` se non c'è immagine.
- Non ci sono test automatici; è configurato solo ESLint.
