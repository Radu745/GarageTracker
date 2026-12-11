# Stage 10: AI log

## Tools
- Gemini

## Conversations
- Configurarea bazei de date MariaDB în Docker (`docker-compose.yml`, `.env.example`) și definirea schemei relaționale în `database/schema.sql` cu cele 3 tabele (`users`, `categorii`, `interventii`), chei primare, chei străine (`ON DELETE CASCADE`, `ON DELETE SET NULL`), `BOOLEAN`, `ENUM` și date inițiale.
- Conectarea backend-ului Express la MariaDB printr-un pool de conexiuni (`mysql2/promise`, `dotenv`, `backend/src/db.js`), verificarea conexiunii la pornire (`SELECT 1` în `server.js`), rescrierea rutelor `/interventii` cu interogări parametrizate și `LEFT JOIN`, adăugarea rutei `GET /categorii` și tratarea erorii `ER_NO_REFERENCED_ROW_2` ca `400`.
- Adaptarea frontend-ului: `getCategorii` în `api.js`, refolosirea `InterventieForm.jsx` pentru adăugare și editare, afișarea categoriei pe carduri (`InterventieCard.jsx`), editarea și ștergerea din pagina de detaliu (`InterventieDetaliuPage.jsx`) și actualizarea `tw.json`.
- Audit final al cerințelor Etapei 10 pentru a verifica lipsurile înainte de predare (`.env.example` în rădăcină, `.gitignore`, `README.md` și commit-urile separate).

## Key requests
### 1. Schema MariaDB și migrarea backend-ului pe SQL parametrizat
- **Asked**: Cum adaptez schema și rutele Express din Etapa 9 la MariaDB pentru tema GarageTracker (`interventii`, `categorii`, `users`) fără risc de SQL injection?
- **Got**: Fișierele `docker-compose.yml`, `database/schema.sql` (cu `SET NAMES utf8mb4`, `ENUM('mentenanta', 'diagnoza', 'reparatie')` și `stare BOOLEAN`), `backend/src/db.js`, rutele rescrise cu placeholder `?`, `LEFT JOIN categorii`, maparea `Boolean(row.stare)` și tratarea `ER_NO_REFERENCED_ROW_2` în `app.js`.
- **Changed or rejected**: Am păstrat denumirile proprii ale câmpurilor (`titlu`, `stare`, `eticheta`, `categorie_id`) și categoriile specifice aplicației (`Motor`, `Roți`, `Electrică`).

### 2. Formular refolosibil și audit final de verificare
- **Asked**: Cum refolosesc `InterventieForm.jsx` și pe pagina de detaliu fără să stric stilizarea existentă, și ce mai lipsește pentru a îndeplini toate condițiile Etapei 10?
- **Got**: Suportul pentru `initial`, `onSubmit`, `submitLabel`, `resetDupaSalvare` și `arataStatus` în `InterventieForm.jsx`, modurile vizualizare/editare în `InterventieDetaliuPage.jsx`, precum și completarea `.env.example` în rădăcină (aliniat cu `backend/.env.example`), `.gitignore`, `README.md` și `ai-log/etapa-10.md`.
- **Changed or rejected**: Am păstrat neschimbată stilizarea existentă a aplicației și filtrarea pe zone din `InterventiiPage.jsx`, adaptând filtrul să folosească `categorie_nume` venit din JOIN.

## What I learned / what did not work
Am învățat cum să rulez MariaDB într-un container Docker cu volum persistent (`docker compose up -d` și resetarea cu `docker compose down -v`), cum funcționează un pool de conexiuni cu `mysql2/promise`, de ce interogările parametrizate cu `?` previn SQL injection și de ce valorile din `.env.example` din rădăcină și din `backend/.env.example` trebuie să coincidă pe o clonă curată.
