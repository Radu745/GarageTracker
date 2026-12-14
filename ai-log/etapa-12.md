# Stage 12: AI log

## Tools
- Gemini

## Conversations
- Pregătirea backend-ului pentru rularea în container prin adăugarea funcției `asteaptaDb` în `backend/src/server.js`, astfel încât serverul să reîncerce conectarea la MariaDB în loc să se oprească la prima eroare.
- Crearea `backend/Dockerfile` (`node:22-alpine`, `npm ci --omit=dev`, `USER node`), `backend/.dockerignore`, `frontend/Dockerfile` (build multi-stage `node:22-alpine` → `nginx:1.27-alpine`, cu `ARG VITE_API_URL`), `frontend/nginx.conf` (cu `try_files` pentru React Router și cache pe `/assets/`) și `frontend/.dockerignore`.
- Extinderea `docker-compose.yml` cu toate cele trei servicii (`db`, `backend`, `frontend`), configurarea dependenței `condition: service_healthy`, `DB_HOST: db`, `CORS_ORIGIN` pe portul `8080`, `VITE_API_URL` pe `http://localhost:3001` și actualizarea `.env.example`.

## Key requests
### 1. Containerizarea backend-ului și a frontend-ului (multi-stage + Nginx)
- **Asked**: Cum împachetez backend-ul Express și frontend-ul React în Docker astfel încât imaginea finală de frontend să nu conțină Node, iar reîncărcarea paginii `/interventii/:id` să nu întoarcă 404 de la Nginx?
- **Got**: `backend/Dockerfile` (cu `npm ci --omit=dev` și `USER node`), `frontend/Dockerfile` în doi pași (`node:22-alpine AS build` → `nginx:1.27-alpine`) cu `ARG VITE_API_URL` și `frontend/nginx.conf` cu `try_files $uri $uri/ /index.html;`.
- **Changed or rejected**: Nu am modificat deloc codul React sau fișierele CSS existente; am păstrat `package-lock.json` sincronizat pentru ambele proiecte astfel încât `npm ci` să ruleze curat în containere.

### 2. Orchestrarea celor 3 servicii în `docker-compose.yml` și `.env.example`
- **Asked**: Cum leg serviciile `db`, `backend` și `frontend` în `docker-compose.yml` astfel încât aplicația să pornească de la zero pe o clonă curată cu `cp .env.example .env` și `docker compose up --build`?
- **Got**: `docker-compose.yml` complet adaptat la `garagetracker` (`DB_HOST: db`, `CORS_ORIGIN: http://localhost:${FRONTEND_PORT:-8080}`, `VITE_API_URL: http://localhost:${BACKEND_PORT:-3001}`, `${JWT_SECRET:?...}`, `depends_on` cu `service_healthy`) și `.env.example` actualizat cu `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_PORT` și `BACKEND_PORT`.
- **Changed or rejected**: Am actualizat și `.env`-ul local cu secretul real generat anterior, păstrând valorile placeholder în `.env.example` pentru GitHub.

## What I learned / what did not work
Am înțeles diferența dintre rețeaua internă Docker Compose (unde backend-ul vede baza la `db:3306`) și browserul utilizatorului (care vede API-ul la `http://localhost:3001`, motiv pentru care `VITE_API_URL` trebuie setat la `localhost:3001` ca `ARG` la build), de ce Nginx are nevoie de `try_files` pentru rutele SPA din React Router și cum un build multi-stage reduce dimensiunea imaginii finale de frontend.
