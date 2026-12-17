# Webapp React — Front-end D&D Character Planner

Single Page Application del progetto d'esame full-stack **D&D Character Planner**. Questo repository contiene **solo il front-end**; il back-end Express + Prisma si trova nel repository affiancato `../webapp-express` (vedi `../webapp-express/README.md`).

## Panoramica

L'app permette di:

- consultare la lista dei personaggi, caricata a blocchi di 2 con il bottone `Show More`, e il dettaglio di ciascuno;
- creare un personaggio scegliendo nome, classe, razza, livello, stato, campagna e immagine;
- modificare un personaggio esistente, anche dal link `Quick edit` della card;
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
│  │  ├─ CharactersPage.jsx    # lista personaggi con Show More
│  │  ├─ SingleCharacterPage.jsx
│  │  ├─ NewCharacter.jsx
│  │  ├─ UpdateCharacterPage.jsx
│  │  ├─ LoginPage.jsx
│  │  ├─ AboutPage.jsx
│  │  ├─ ContactPage.jsx
│  │  └─ NotFound.jsx
│  ├─ components/
│  │  ├─ features/
│  │  │  ├─ CharacterForm.jsx  # form essenziale create/update
│  │  │  └─ DeleteCharacter.jsx
│  │  └─ ui/
│  │     └─ Alert.jsx
│  └─ libs/
│     ├─ vars.js               # stati colorati e tipi campagna
│     └─ utils.js              # livelli 1–20 (non più usato dal form)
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

- **`CharactersPage`** — `useEffect` + `useState` per `GET /characters`; `pageSize = 2`, `visibleCharacters` ottenuto con `slice(0, visibleCharactersCount)` e bottone `Show More` che raddoppia il conteggio visibile. Ogni card mostra immagine (dal DB o avatar), nome, razza, classe+livello, campagna, stato, `View Full` e `Quick edit` verso `/characters/:id/update`.
- **`SingleCharacterPage`** — `useParams` per l'id, `GET /characters/:id`, `useNavigate` per un controllo tentato sul 404; visualizza i campi della scheda; `Edit` e `DeleteCharacter` compaiono solo se `isAuthenticated`.
- **`NewCharacter`** — contiene solo l'intestazione e renderizza `CharacterForm` senza prop.
- **`UpdateCharacterPage`** — `GET /characters/:id`, gestisce `loading`/`not found`, poi passa `character` a `CharacterForm` con `key={character.id}`.
- **`CharacterForm`** — componente unico per create/update:
  - deriva `isEdit` dalla presenza di `character`;
  - carica `/classes` e `/races` con due `useEffect`;
  - gestisce `name` (required), `classId` (bottoni colorati, default `1`), `raceId` (radio required), `status` (bottoni da `characterStatus`), `current_level` (stepper 1–20), `campaign_name` (required), `campaign_type` (radio `Campaign`/`One Shot`) e immagine;
  - invia `FormData` con `POST /characters` o `PATCH /characters/:id`;
  - aggiunge `Authorization: Bearer <token>` tramite `getAccessTokenSilently()`;
  - dopo il submit torna a `/characters` e mostra un toast.
- **`libs/vars.js`** — `characterStatus` è un array di oggetti `{ text, color }` (`planning`, `ready`, `active`, `inactive`); `campaginType` contiene `Campaign` e `One Shot`.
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
- La UI nasconde `Edit`, `Delete`, `New Character`; `CharacterForm` reindirizza a `/404` (gestito dalla catch-all `*`) se non autenticato.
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

## Cronologia commit (FE1–FE46)

Identificativi `FE1`…`FE46` in ordine cronologico (dal primo all'ultimo commit del repository front-end). Il titolo originale è quello di Git.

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

### Fase 6 — Rifiniture lista, dettaglio e form (FE39–FE46)

`FE39` | Fix della singlePage application con navigate 404 se non esiste l'id dall'url  
Modifiche a `SingleCharacterPage`: import di `useNavigate`, controllo tentato sulla risposta 404, riordino del JSX e campi della scheda; aggiunto/aggiornato il README con la cronologia FE1–FE38. | Tentare di rimandare alla 404 per id inesistenti.

`FE40` | Aggiunto button showMore con attuale limite 2 che è visibile solo se ci sono altri char da caricare ene carica sempre altri 2 in questo caso  
`CharactersPage`: `pageSize = 2`, stato `visibleCharactersCount`, `visibleCharacters` con `slice` e bottone `Show More` visibile solo se ci sono altri personaggi. | Mostrare i personaggi a blocchi.

`FE41` | Corrette caratteristiche all'interno delle singole schede pre cambio schema.prisma per i ? o gli obbligatori  
Card aggiornate: razza, classe+livello, campagna e stato al posto di livello/HP; link `View Full` e `Quick edit`. | Allineare la card ai campi del nuovo schema.

`FE42` | Character form delle cose Essenziali. Ora passo all'advance details. Index.css aggiornato con nuove classi  
`CharacterForm` riorganizzato con i campi essenziali: stepper livello 1–20, layout a griglia e nuove classi CSS; `vars.js` esporta `characterStatus` come named export. | Avere un form essenziale usabile e pronto per gli advanced details.

`FE43` | Cambio di characterStatus da array ad array di oggetti. Cambiato i campi da item a item.text in "Status" e aggiunto i colori di pulsante (da prendere da vars) e delle scritte  
`characterStatus` diventa un array di oggetti `{ text, color }`; i bottoni dello stato usano `item.text` e `item.color`. | Differenziare gli stati anche visivamente.

`FE44` | Aggiunta Campaign_name e type  
Aggiunti `campaign_name` (required) e `campaign_type` con radio `Campaign`/`One Shot` tramite `campaginType`. | Completare i dati essenziali del personaggio.

`FE45` | metto i require per il submit ed imposto il default dei bottoni class perhcè non si possono fare require li senza altri controlli  
Aggiunti i `required` a nome, razza e campagna; `classId` di default a `1` per evitare submit senza classe. | Validazione minima lato UI.

`FE46` | quickEdit > id/update toast.success() per gli edit  
Link `Quick edit` della card corretto verso `/characters/:id/update`; dopo create/update il form torna a `/characters` e mostra `toast.success`. | Correggere la modifica rapida e dare feedback dopo il submit.

## Limiti noti

- Diverse fetch usano ancora `http://localhost:3000` hardcoded, nonostante esista `VITE_API_BACKEND` (usato solo per gli URL delle immagini in `CharactersPage` e `CharacterForm`).
- `CharactersPage` non ha stati di loading/errore e assume che `race` e `classes[0]` esistano, nonostante nel modello Prisma siano opzionali.
- `Show More` è solo client-side: parte da 2 card e raddoppia il conteggio visibile; non c'è paginazione lato back-end.
- `SingleCharacterPage` contiene `if (!response.status === 404)`, espressione sempre falsa: il redirect per id inesistente di fatto non scatta. `/404` non è una rotta esplicita ma viene raccolta dalla catch-all `*`.
- In creazione `CharacterForm` invia anche `campaign_name`, `campaign_type` e `current_level`, ma lo `store` del back-end salva solo `name`, `raceId`, `classId`, `status` e `image`; questi campi restano ai default del database.
- I valori di stato usati dalla UI (`planning`/`ready`/`active`/`inactive`) non coincidono con quelli indicati nei commenti dello schema (`idea`/`inactive`/`active`/`dead`); `campaign_type` arriva come `Campaign`/`One Shot` mentre il default del back-end è `campaign`.
- Il bottone `ADVANCED` nel form non ha `type="button"`, quindi invia il form; i campi avanzati non sono ancora implementati.
- Il submit di `CharacterForm` non ha `try/catch`: gli errori sono solo stampati con `console.error`, e il toast di successo dice sempre `Character updated` anche in creazione.
- La preview dell'immagine nel form può costruire un URL con `undefined` quando non c'è immagine; la scelta di un nuovo file non aggiorna l'anteprima.
- Sono presenti testi segnaposto/TODO in `HomePage`, `NewCharacter`, `SingleCharacterPage` e nelle card.
- `AboutPage` e `ContactPage` contengono solo lorem ipsum.
- Il form gestisce solo nome, classe, razza, livello, stato, campagna e immagine: background, tratti, ideals, bonds, flaws, backstory, origin feat e death scene non sono editabili dalla UI.
- Il CSS di `react-toastify` non viene importato: `ToastContainer` è montato ma senza gli stili della libreria.
- `src/libs/utils.js` (array livelli 1–20) non è più importato: il level stepper usa direttamente i limiti 1–20.
- Non ci sono test automatici; è configurato solo ESLint.
