SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS garagetracker
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE garagetracker;

DROP TABLE IF EXISTS interventii;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE interventii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  stare BOOLEAN NOT NULL DEFAULT FALSE,
  eticheta ENUM('mentenanta', 'diagnoza', 'reparatie') NOT NULL DEFAULT 'mentenanta',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_interventii_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_interventii_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_interventii_user (user_id)
);

-- Date inițiale
INSERT INTO categorii (nume) VALUES ('Motor'), ('Roți'), ('Electrică');

-- Etapa 10: utilizator demo; autentificarea vine în Etapa 11
INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@garagetracker.local', 'not-set-until-s11');

INSERT INTO interventii (user_id, categorie_id, titlu, stare, eticheta) VALUES
  (1, 1, 'Schimb ulei și filtre', FALSE, 'mentenanta'),
  (1, 1, 'Înlocuire bujii și verificare instalație GPL', TRUE, 'mentenanta'),
  (1, 1, 'Identificare și înlocuire furtunuri vacuum', FALSE, 'reparatie'),
  (1, 2, 'Echilibrare roți și presiune', TRUE, 'mentenanta'),
  (1, 2, 'Înlocuire plăcuțe și discuri frână față', FALSE, 'reparatie'),
  (1, 2, 'Verificare geometrie și amortizoare', FALSE, 'diagnoza'),
  (1, 3, 'Verificare baterie și alternator', FALSE, 'diagnoza'),
  (1, 3, 'Scanare module de control cu VCDS', TRUE, 'diagnoza'),
  (1, 3, 'Înlocuire senzor ABS dreapta față', FALSE, 'reparatie'),
  (1, NULL, 'Verificare trusă medicală și stingător', FALSE, 'mentenanta');