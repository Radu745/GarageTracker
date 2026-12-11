# Stage 11: AI log

## Tools
- Gemini

## Conversations
- Instalarea dependențelor `bcryptjs` și `jsonwebtoken` în `backend/`, configurarea `JWT_SECRET` și `JWT_EXPIRES_IN` în `backend/.env` și `backend/.env.example`, și verificarea secretului la pornirea serverului în `backend/src/server.js`.
- Actualizarea `database/schema.sql` cu doi utilizatori demo (`ana@garagetracker.local`, `bogdan@garagetracker.local`, parolă `parola123` stocată ca hash `bcrypt` cost 10) și intervenții separate pentru fiecare utilizator.
- Implementarea rutelor `/auth/register`, `/auth/login`, `/auth/me` în `backend/src/routes/auth.js`, a middleware-ului `requireAuth` în `backend/src/middleware/auth.js`, protejarea `/interventii` în `backend/src/app.js` și înlocuirea completă a `DEMO_USER_ID` cu `req.user.id` în `backend/src/routes/interventii.js`.
- Implementarea autentificării în frontend: gestionarea token-ului JWT în `frontend/src/api.js`, contextul `AuthContext.jsx`, ruta privată `ProtectedRoute.jsx`, paginile `LoginPage.jsx` și `RegisterPage.jsx` cu `AuthForm.module.css` adaptat la tema existentă, și actualizarea `Layout.jsx` cu numele utilizatorului și butonul `Ieșire`.

## Key requests
### 1. Rute de autentificare JWT și regula de proprietate pe server
- **Asked**: Cum implementez înregistrarea, autentificarea și protejarea rutelor `/interventii` în backend astfel încât fiecare utilizator să vadă și să modifice exclusiv propriile intervenții?
- **Got**: `routes/auth.js` (cu `bcrypt` cost 10, `userPublic` fără `parola_hash`, mesaj identic `401` la login greșit și `409` la email duplicat), `middleware/auth.js` (`requireAuth`) și înlocuirea lui `DEMO_USER_ID` cu `req.user.id` în toate cele 5 operații din `routes/interventii.js`.
- **Changed or rejected**: Am păstrat ruta protejată `/interventii` și conturile demo adaptate domeniului `@garagetracker.local`, împărțind intervențiile existente între Ana și Bogdan.

### 2. Interfața de autentificare fără a modifica stilizarea existentă
- **Asked**: Cum adaug `AuthContext`, `ProtectedRoute`, `LoginPage`, `RegisterPage` și zona de utilizator din `Layout` preluând tema existentă a GarageTracker?
- **Got**: `AuthForm.module.css` construit cu aceleași stiluri de input-uri și butoane ca `InterventieForm.module.css` (inclusiv `.dark-theme`), plus `.user` și `.logout` în `Layout.module.css` integrate în bara de navigație existentă.
- **Changed or rejected**: Nu am modificat stilizarea paginilor existente și am păstrat butonul de comutare light/dark theme din `Layout.jsx`.

## What I learned / what did not work
Am învățat de ce parolele se salvează doar ca hash `bcrypt` cu salt, cum semnează și verifică serverul un JWT cu `JWT_SECRET`, de ce regula de proprietate trebuie aplicată strict pe server prin `req.user.id` din token (cu răspuns `404` pentru elementele altui utilizator) și cum se gestionează sesiunea și redirecționarea după autentificare în React folosind `AuthContext` și `ProtectedRoute`.
