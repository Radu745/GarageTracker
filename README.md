# GarageTracker
O aplicație web care gestionează sarcini de mentenanță auto și jurnale de diagnoză pentru proprietarii de mașini.

## Modelul de date
| Câmp | Tip | Note |
| --- | --- | --- |
| titlu intervenție | text | obligatoriu, max 100 caractere |
| stare (finalizat) | boolean | se bifează din listă, implicit fals |
| tip intervenție | valori fixe | Diagnoză, Mentenanță, Reparație |
| categorie sistem | relație | Motor, Electric, Suspensie |
| utilizator | relație | proprietarul elementului |

Date de test folosite în toate etapele:
1. Înlocuire bujii și verificare instalație GPL, finalizat, Mentenanță
2. Scanare module de control cu VCDS, activ, Diagnoză
3. Identificare și înlocuire furtunuri vacuum, activ, Reparație

## Utilizare AI
| Instrument | Folosit pentru |
| --- | --- |
| Gemini | Stabilirea ideii proiectului și adaptarea șablonului HTML/CSS |

Detalii pentru fiecare etapa: consultati folderul ai-log/.

## Cum se rulează
Deschide index.html într-un browser. Nu necesită etapă de build sau server.

## Stadiu proiectului
- [x] **Etapa 1:** mockup static
- [ ] **Etapa 2:** logica pe date în JavaScript

## Tabel de verificare Etapa 1
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | README.md | read |
| S1-R2 | AI usage section | README.md | read |
| S1-R3 | AI log for stage 1 | ai-log/etapa-01.md | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html#L10-L61](https://github.com/Radu745/GarageTracker/blob/6c4055668620cfc53b715a7a903f5cb62e48802e/index.html#L10-L61) | open the page |
| S1-R5 | finished card looks different | [style.css#L144-L147](https://github.com/Radu745/GarageTracker/blob/6c4055668620cfc53b715a7a903f5cb62e48802e/style.css#L144-L147) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css#L150-L154](https://github.com/Radu745/GarageTracker/blob/6c4055668620cfc53b715a7a903f5cb62e48802e/style.css#L150-L154) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css#L166-L180](https://github.com/Radu745/GarageTracker/blob/6c4055668620cfc53b715a7a903f5cb62e48802e/style.css#L166-L180) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [Stage 1 pushed](https://github.com/Radu745/GarageTracker/commit/6c4055668620cfc53b715a7a903f5cb62e48802e) | commit history |

## Etapa 2: Logica pe date
JavaScript simplu, fără manipulare DOM. Fișierul `interventii.js` conține array-ul și funcțiile care îl citesc și îl modifică. Rezultatele sunt afișate în consola browserului (F12).

## Stadiu proiectului
- [x] **Etapa 1:** mockup static
- [x] **Etapa 2:** logica pe date în JavaScript
- [ ] **Etapa 3:** proiect React cu Vite

## Tabel de verificare Etapa 2
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S2-R1 | JS file linked, logs on page load | [index.html#L68-L69](https://github.com/Radu745/GarageTracker/blob/77b25a324e2386e279591859712a2c71d5241947/index.html#L68-L69) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [interventii.js#L1-L6](https://github.com/Radu745/GarageTracker/blob/77b25a324e2386e279591859712a2c71d5241947/interventii.js#L1-L6) | read |
| S2-R3 | list, count, search, add, toggle, delete | [interventii.js#L73-L89](https://github.com/Radu745/GarageTracker/blob/77b25a324e2386e279591859712a2c71d5241947/interventii.js#L73-L89) | console output |
| S2-R4 | add rejects empty name and invalid tag | [interventii.js#L38-L46](https://github.com/Radu745/GarageTracker/blob/77b25a324e2386e279591859712a2c71d5241947/interventii.js#L38-L46) | last 2 console lines |
| S2-R5 | original array unchanged after add | [interventii.js#L82](https://github.com/Radu745/GarageTracker/blob/77b25a324e2386e279591859712a2c71d5241947/interventii.js#L82) | console line |
| S2-R6 | README Stage 2 section + AI log | README.md, ai-log/etapa-02.md | read |
| S2-R7 | commit "Stage 2" pushed | [Stage 2 pushed](https://github.com/Radu745/GarageTracker/commit/77b25a324e2386e279591859712a2c71d5241947) | commit history |

## Stadiu proiectului
- [x] **Etapa 1:** mockup static
- [x] **Etapa 2:** logica pe date în JavaScript
- [x] **Etapa 3:** proiect React cu Vite
- [ ] **Etapa 4:** componente React

## Etapa 3: Proiect Vite și React
Aplicația se află acum în folderul `frontend/` și este construită cu Vite. Datele din etapa 2 au fost mutate în componenta principală `App.jsx`, iar în acest moment lista este afișată ca text brut (JSON).

## Cum se rulează
```bash
cd frontend
npm install
npm run dev
```

## Tabel de verificare Etapa 3
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S3-R1 | npm run dev starts without errors | [package.json](https://github.com/Radu745/GarageTracker/blob/main/frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [App.jsx#L17-L20](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L17-L20) | edit data, save |
| S3-R3 | data from README, not from the example | [App.jsx#L2-L6](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L2-L6) | compare with README |
| S3-R4 | stage 1 styles reused | [App.css](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [.gitignore](https://github.com/Radu745/GarageTracker/blob/main/frontend/.gitignore) | npm run build |
| S3-R6 | README Stage 3 section + AI log | README.md, ai-log/etapa-03.md | read |
| S3-R7 | commit "Stage 3" pushed | [Stage 3 pushed](https://github.com/Radu745/GarageTracker/commit/78d1b053833c72812fa34bb0c726a82c9b7cdf87) | commit history |

## Stadiu proiectului
- [x] **Etapa 1:** Mockup static (HTML și CSS)
- [x] **Etapa 2:** Logica de prelucrare a datelor (JavaScript)
- [x] **Etapa 3:** Inițializarea proiectului React utilizând Vite
- [x] **Etapa 4:** Crearea componentelor de interfață în React
- [ ] **Etapa 5:** Stare locală și evenimente

---
## Etapa 4: Componente construite din date
În această etapă, interfața a fost modularizată. Lista de carduri este generată dinamic din date folosind două componente React:
- `InterventieList`: primește întregul array și randează câte un card pentru fiecare element (sau un mesaj specific dacă lista este goală).
- `InterventieCard`: primește datele unui singur element prin `props` și îl afișează, aplicând clase CSS condiționate în funcție de stare și categorie.

## Tabel de verificare Etapa 4
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/Radu745/GarageTracker/tree/main/frontend/src/components/) | open folder |
| S4-R2 | card receives data through props | [InterventieCard.jsx#L4-L6](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieCard.jsx#L4-L6) | read |
| S4-R3 | map + key={id}, no console warnings | [InterventieList.jsx#L10-L16](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieList.jsx#L10-L16) | F12, Console |
| S4-R4 | message for empty list | [InterventieList.jsx#L4-L7](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieList.jsx#L4-L7) | set array to [] |
| S4-R5 | state changes the card look | [InterventieCard.jsx#L8-L16](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieCard.jsx#L8-L16) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | README.md, ai-log/etapa-04.md | read |
| S4-R7 | commit "Stage 4" pushed | [Stage 4 pushed](https://github.com/Radu745/GarageTracker/commit/e412ce072f4055f44347ff24598917cf399aa3f2) | commit history |

## Stadiul proiectului
- [x] **Etapa 1:** Mockup static (HTML și CSS)
- [x] **Etapa 2:** Logica de prelucrare a datelor (JavaScript)
- [x] **Etapa 3:** Inițializarea proiectului React utilizând Vite
- [x] **Etapa 4:** Crearea componentelor de interfață în React
- [x] **Etapa 5:** Stare locală și evenimente
- [ ] **Etapa 6:** Încărcarea datelor de la un mock API

---
## Etapa 5: Stare locală și evenimente
Lista de intervenții este acum păstrată în starea locală a componentei React (`useState`). Funcționalitățile de bifare și ștergere sunt complet interactive direct din pagină, iar contoarele din antet se actualizează automat pe baza datelor. De asemenea, a fost implementat un buton în antet care permite comutarea manuală între tema luminoasă (light mode) și cea întunecată (dark mode). Momentan, modificările se pierd la reîncărcarea paginii, aspect ce va fi rezolvat în etapele ulterioare.

## Tabel de verificare Etapa 5
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | list kept in useState, in App | [App.jsx#L17](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L17) | read |
| S5-R2 | toggling changes state and card look | [App.jsx#L21-L25](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L21-L25), [InterventieCard.jsx#L10-L14](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieCard.jsx#L10-L14) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx#L28-L30](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L28-L30), [InterventieCard.jsx#L23-L29](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieCard.jsx#L23-L29) | click Delete |
| S5-R4 | header counter derived, not in state | [App.jsx#L40](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L40) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx#L21-L30](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L21-L30) | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [App.jsx#L33-L37](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L33-L37), [App.css#L15-L35](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.css#L15-L35) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | README.md, ai-log/etapa-05.md | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [Stage 5 pushed](https://github.com/Radu745/GarageTracker/commit/adf71d2e1b94e81caed41a1a51d7b740098e1971) | commit history |

## Etapa 6: Date de la un mock API
Lista este servită de json-server din fișierul `db.json`. Aplicația preia datele la încărcare (on load) și afișează o stare de așteptare (loading) și o stare de eroare (error).

npm run api # terminal 1, http://localhost:3001
npm run dev # terminal 2, http://localhost:5173

## Stadiul proiectului
- [x] **Etapa 1:** Mockup static (HTML și CSS)
- [x] **Etapa 2:** Logica de prelucrare a datelor (JavaScript)
- [x] **Etapa 3:** Inițializarea proiectului React utilizând Vite
- [x] **Etapa 4:** Crearea componentelor de interfață în React
- [x] **Etapa 5:** Stare locală și evenimente
- [x] **Etapa 6:** date de la un mock API
- [ ] **Etapa 7:** formular și validare

## Tabel de verificare Etapa 6

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | npm run api starts, route shows JSON | [package.json#L7](https://github.com/Radu745/GarageTracker/blob/main/frontend/package.json#L7), [db.json](https://github.com/Radu745/GarageTracker/blob/main/frontend/db.json) | open localhost:3001/interventii |
| S6-R2 | data no longer in React code | [App.jsx#L7](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L7) | read |
| S6-R3 | loading message while waiting | [App.jsx#L76](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L76) | --delay 4000 |
| S6-R4 | error message when API is down | [App.jsx#L77](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L77) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js#L5-L10](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/api.js#L5-L10), [.env.example#L2](https://github.com/Radu745/GarageTracker/blob/main/frontend/.env.example#L2) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](https://github.com/Radu745/GarageTracker/blob/main/README.md), [ai-log/etapa-06.md](https://github.com/Radu745/GarageTracker/blob/main/ai-log/etapa-06.md) | read |
| S6-R7 | commit "Stage 6" pushed | [Stage 6 pushed](https://github.com/Radu745/GarageTracker/commit/0d67957a1db0ba98e836faf88ff4f780bcf2feb3) | commit history |

## Etapa 7: Formular și validare
Intervențiile pot fi adăugate direct din pagină. Formularul este controlat și validat, iar fiecare modificare (adăugare, bifare, ștergere) este trimisă către API înainte de a fi afișată în panoul de control.

## Stadiul proiectului
- [x] **Etapa 1:** Mockup static (HTML și CSS)
- [x] **Etapa 2:** Logica de prelucrare a datelor (JavaScript)
- [x] **Etapa 3:** Inițializarea proiectului React utilizând Vite
- [x] **Etapa 4:** Crearea componentelor de interfață în React
- [x] **Etapa 5:** Stare locală și evenimente
- [x] **Etapa 6:** date de la un mock API
- [x] **Stage 7:** form and validation
- [ ] **Stage 8:** routing and detail page

## Stage 7: checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | [InterventieForm.jsx#L11-L17](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieForm.jsx#L11-L17) | read |
| S7-R2 | empty title shows an error, nothing is sent | [InterventieForm.jsx#L19](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieForm.jsx#L19) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx#L33-L37](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L33-L37), [api.js#L22-L28](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/api.js#L22-L28) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx#L39-L62](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx#L39-L62) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [InterventieForm.jsx#L34-L48](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieForm.jsx#L34-L48) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/Radu745/GarageTracker/blob/main/tw.json), [InterventieCard.jsx#L8-L29](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieCard.jsx#L8-L29) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](https://github.com/Radu745/GarageTracker/blob/main/README.md), [ai-log/etapa-07.md](https://github.com/Radu745/GarageTracker/blob/main/ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [Stage 7 pushed](https://github.com/Radu745/GarageTracker/commit/1de7e2a71bda83b5cdc751e4a15643e95b3d95e4) | commit history |

## Etapa 8: Rutare și pagina de detalii
Aplicația este împărțită în pagini cu React Router: lista principală, pagina de detaliu la `/interventii/:id`, pagina Despre și pagina 404. Stilurile componentelor au fost mutate în CSS Modules.

## Stadiul proiectului
- [x] **Etapa 1:** Mockup static (HTML și CSS)
- [x] **Etapa 2:** Logica de prelucrare a datelor (JavaScript)
- [x] **Etapa 3:** Inițializarea proiectului React utilizând Vite
- [x] **Etapa 4:** Crearea componentelor de interfață în React
- [x] **Etapa 5:** Stare locală și evenimente
- [x] **Etapa 6:** date de la un mock API
- [x] **Stage 7:** form and validation
- [X] **Stage 8:** routing and detail page
- [ ] Etapa 9: Backend propriu cu Express

## Etapa 8: Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S8-R1 | header navigation changes page without reload | [App.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx), [Layout.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/Layout.jsx) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [InterventieCard.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieCard.jsx), [InterventieDetaliuPage.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/pages/InterventieDetaliuPage.jsx) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [InterventieDetaliuPage.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/pages/InterventieDetaliuPage.jsx) | refresh /interventii/1, open /interventii/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/App.jsx), [NotFoundPage.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/pages/NotFoundPage.jsx) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [components](https://github.com/Radu745/GarageTracker/tree/main/frontend/src/components), [pages](https://github.com/Radu745/GarageTracker/tree/main/frontend/src/pages), [index.css](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | [Layout.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/Layout.jsx), [InterventieCard.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/components/InterventieCard.jsx), [InterventieDetaliuPage.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/pages/InterventieDetaliuPage.jsx), [NotFoundPage.jsx](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/pages/NotFoundPage.jsx) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](https://github.com/Radu745/GarageTracker/blob/main/README.md), [ai-log/etapa-08.md](https://github.com/Radu745/GarageTracker/blob/main/ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [Stage 8 pushed](https://github.com/Radu745/GarageTracker/commit/e2b9db52f97b36e23fc00bec354e002ac58c10c0) | commit history |

## Etapa 9: Backend propriu cu Express
`json-server` a fost eliminat. API-ul este acum un server propriu în Express 5 în `backend/`, cu rute REST pe `/interventii`, validare pe server și CORS. Datele sunt păstrate momentan în memorie și se resetează la repornire.

## Cum se rulează
```bash
cd backend && npm install && npm run dev   # terminal 1, port 3001
cd frontend && npm install && npm run dev  # terminal 2, port 5173
```

### Testare API (`curl`)
```bash
curl -s -w ' -> %{http_code}\n' http://localhost:3001/interventii
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/interventii -H "Content-Type: application/json" -d '{"titlu":"Din curl","eticheta":"reparatie","categorie":"motor"}'
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/interventii -H "Content-Type: application/json" -d '{"titlu":""}'
curl -s -w ' -> %{http_code}\n' http://localhost:3001/interventii/999
curl -s -w ' -> %{http_code}\n' -X DELETE http://localhost:3001/interventii/13
```

## Stadiul proiectului
- [x] **Etapa 1:** Mockup static (HTML și CSS)
- [x] **Etapa 2:** Logica de prelucrare a datelor (JavaScript)
- [x] **Etapa 3:** Inițializarea proiectului React utilizând Vite
- [x] **Etapa 4:** Crearea componentelor de interfață în React
- [x] **Etapa 5:** Stare locală și evenimente
- [x] **Etapa 6:** date de la un mock API
- [x] **Stage 7:** form and validation
- [X] **Stage 8:** routing and detail page
- [X] **Etapa 9:** Backend propriu cu Express
- [ ] **Etapa 10:** MariaDB și CRUD complet

## Etapa 9: Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S9-R1 | `npm run dev` in `backend/` starts the API on 3001 | [backend/package.json](https://github.com/Radu745/GarageTracker/blob/main/backend/package.json), [backend/src/server.js](https://github.com/Radu745/GarageTracker/blob/main/backend/src/server.js) | run it, open `/health` |
| S9-R2 | all five routes answer with the right codes | [backend/src/routes/interventii.js](https://github.com/Radu745/GarageTracker/blob/main/backend/src/routes/interventii.js) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [backend/src/validation.js](https://github.com/Radu745/GarageTracker/blob/main/backend/src/validation.js) | POST with empty title |
| S9-R4 | React app works with `json-server` removed | [frontend/package.json](https://github.com/Radu745/GarageTracker/blob/main/frontend/package.json), [frontend/src/api.js](https://github.com/Radu745/GarageTracker/blob/main/frontend/src/api.js) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [backend/src/app.js](https://github.com/Radu745/GarageTracker/blob/main/backend/src/app.js) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/Radu745/GarageTracker/blob/main/README.md), [ai-log/etapa-09.md](https://github.com/Radu745/GarageTracker/blob/main/ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [Stage 9 pushed](https://github.com/Radu745/GarageTracker/commit/b2366b54d4f8cfab4d9ba871a94fad0ddc2a748d) | commit history |

## Etapa 10: MariaDB și CRUD complet
Datele sunt mutate din memorie într-o bază de date relațională **MariaDB** rulată în Docker (`docker-compose.yml`), cu trei tabele (`users`, `categorii`, `interventii`), chei primare și străine (`ON DELETE CASCADE`, `ON DELETE SET NULL`). Backend-ul folosește un pool de conexiuni (`mysql2/promise`), interogări parametrizate (`?`) și un `LEFT JOIN` care aduce numele categoriei pentru fiecare intervenție. Operația de modificare este disponibilă din pagina de detaliu, completând CRUD-ul din interfață.

### Cum se rulează
```bash
cp .env.example .env
docker compose up -d

cd backend && cp .env.example .env && npm install && npm run dev   # terminal 1, port 3001
cd frontend && npm install && npm run dev                          # terminal 2, port 5173
```

## Stadiul proiectului
- [x] **Etapa 1:** Mockup static (HTML și CSS)
- [x] **Etapa 2:** Logica de prelucrare a datelor (JavaScript)
- [x] **Etapa 3:** Inițializarea proiectului React utilizând Vite
- [x] **Etapa 4:** Crearea componentelor de interfață în React
- [x] **Etapa 5:** Stare locală și evenimente
- [x] **Etapa 6:** date de la un mock API
- [x] **Stage 7:** form and validation
- [x] **Stage 8:** routing and detail page
- [x] **Etapa 9:** Backend propriu cu Express
- [x] **Etapa 10:** MariaDB și CRUD complet
- [ ] **Etapa 11:** Autentificare cu JWT

## Etapa 10: Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L13-L39](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/database/schema.sql#L13-L39) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml#L17-L28](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/docker-compose.yml#L17-L28) | restart, refresh |
| S10-R3 | list shows the category name via JOIN | [backend/src/routes/interventii.js#L11-L16](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/backend/src/routes/interventii.js#L11-L16) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [InterventieDetaliuPage.jsx#L45-L59](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/frontend/src/pages/InterventieDetaliuPage.jsx#L45-L59) | try each |
| S10-R5 | no SQL built from client values | [backend/src/routes/interventii.js](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/backend/src/routes/interventii.js) | search for `${` in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/.gitignore), [backend/.env.example](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/backend/.env.example) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/README.md), [ai-log/etapa-10.md](https://github.com/Radu745/GarageTracker/blob/483366a4429a79ee0a82f169403992ee2b044176/ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [Stage 10 pushed](https://github.com/Radu745/GarageTracker/commit/483366a4429a79ee0a82f169403992ee2b044176) | commit history |

## Etapa 11: Autentificare (JWT)
Aplicația include înregistrare, autentificare și ieșire din cont, cu parole salvate exclusiv ca hash `bcrypt` (cost 10) și token-uri **JWT**. Rutele `/interventii` sunt protejate pe server prin middleware-ul `requireAuth`, iar fiecare interogare filtrează strict după `req.user.id` extras din token, niciodată din corpul cererii.

Conturi demo: `ana@garagetracker.local` și `bogdan@garagetracker.local`, parolă `parola123`.

## Stadiul proiectului
- [x] **Etapa 1:** Mockup static (HTML și CSS)
- [x] **Etapa 2:** Logica de prelucrare a datelor (JavaScript)
- [x] **Etapa 3:** Inițializarea proiectului React utilizând Vite
- [x] **Etapa 4:** Crearea componentelor de interfață în React
- [x] **Etapa 5:** Stare locală și evenimente
- [x] **Etapa 6:** date de la un mock API
- [x] **Stage 7:** form and validation
- [x] **Stage 8:** routing and detail page
- [x] **Etapa 9:** Backend propriu cu Express
- [x] **Etapa 10:** MariaDB și CRUD complet
- [x] **Etapa 11:** Autentificare cu JWT
- [ ] **Etapa 12:** Docker Compose

## Etapa 11: Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [backend/src/routes/auth.js#L27-L54](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/backend/src/routes/auth.js#L27-L54) | `SELECT parola_hash FROM users` |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [backend/src/routes/auth.js#L57-L74](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/backend/src/routes/auth.js#L57-L74) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [backend/src/app.js#L19](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/backend/src/app.js#L19), [backend/src/middleware/auth.js](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/backend/src/middleware/auth.js) | curl without header |
| S11-R4 | two users see different lists | [backend/src/routes/interventii.js#L48-L54](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/backend/src/routes/interventii.js#L48-L54) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [backend/src/routes/interventii.js#L32-L45](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/backend/src/routes/interventii.js#L32-L45) | curl with Ana's token on Bogdan's id |
| S11-R6 | `user_id` comes only from `req.user.id` | [backend/src/routes/interventii.js](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/backend/src/routes/interventii.js) | search for `DEMO_USER_ID`, `req.body.user_id` |
| S11-R7 | refresh keeps the session, logout closes it | [frontend/src/auth/AuthContext.jsx#L11-L25](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/frontend/src/auth/AuthContext.jsx#L11-L25) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/README.md), [ai-log/etapa-11.md](https://github.com/Radu745/GarageTracker/blob/5702d64c6c3f5176530e9b7477b6d4802311492f/ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [Stage 11 pushed](https://github.com/Radu745/GarageTracker/commit/5702d64c6c3f5176530e9b7477b6d4802311492f) | commit history |

## Etapa 12: Containerizare (Docker Compose)
Întreaga aplicație pornește cu o singură comandă: **nginx** servește frontend-ul compilat (build multi-stage, fără Node în imaginea finală), **Node/Express** rulează API-ul (ca `USER node`, cu reîncercări la conectarea la bază), iar **MariaDB** păstrează datele în volumul persistent `db_data`.

```bash
cp .env.example .env
docker compose up --build
```

Aplicație: `http://localhost:8080` · API: `http://localhost:3001`

## Stadiul proiectului
- [x] **Etapa 1:** Mockup static (HTML și CSS)
- [x] **Etapa 2:** Logica de prelucrare a datelor (JavaScript)
- [x] **Etapa 3:** Inițializarea proiectului React utilizând Vite
- [x] **Etapa 4:** Crearea componentelor de interfață în React
- [x] **Etapa 5:** Stare locală și evenimente
- [x] **Etapa 6:** date de la un mock API
- [x] **Stage 7:** form and validation
- [x] **Stage 8:** routing and detail page
- [x] **Etapa 9:** Backend propriu cu Express
- [x] **Etapa 10:** MariaDB și CRUD complet
- [x] **Etapa 11:** Autentificare cu JWT
- [x] **Etapa 12:** Containerizare (Docker Compose)
- [ ] **Etapa 13:** Prezentare finală

## Etapa 12: Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S12-R1 | on a clean clone, `compose up --build` starts all three services | [docker-compose.yml](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/docker-compose.yml), [backend/Dockerfile](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/backend/Dockerfile), [frontend/Dockerfile](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/frontend/Dockerfile) | clone, `cp .env.example .env`, up |
| S12-R2 | app opens on 8080 and login works | [docker-compose.yml#L30](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/docker-compose.yml#L30), [docker-compose.yml#L49](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/docker-compose.yml#L49) | open `localhost:8080` |
| S12-R3 | refresh on a detail page is not a 404 | [frontend/nginx.conf#L8-L10](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/frontend/nginx.conf#L8-L10) | refresh `/interventii/1` |
| S12-R4 | data survives `compose down` + `up` | [docker-compose.yml#L14-L16](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/docker-compose.yml#L14-L16), [docker-compose.yml#L57-L58](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/docker-compose.yml#L57-L58) | down, up, check |
| S12-R5 | `.env.example` in the repo, `.env` not | [.env.example](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/.env.example), [.gitignore](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/.gitignore) | repo file list |
| S12-R6 | `package-lock.json` committed for both projects | [backend/package-lock.json](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/backend/package-lock.json), [frontend/package-lock.json](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/frontend/package-lock.json) | repo file list |
| S12-R7 | README Stage 12 section + AI log | [README.md](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/README.md), [ai-log/etapa-12.md](https://github.com/Radu745/GarageTracker/blob/d2d7eefdccdd774054f810d9bb3072ee27b045b6/ai-log/etapa-12.md) | read |
| S12-R8 | commit "Stage 12" pushed | [Stage 12 pushed](https://github.com/Radu745/GarageTracker/commit/d2d7eefdccdd774054f810d9bb3072ee27b045b6) | commit history |