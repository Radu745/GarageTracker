// Validare pe server: datele de la client nu sunt niciodată de încredere.
export const TIPURI_INTERVENTIE = ["mentenanta", "diagnoza", "reparatie"];
const TITLU_MAX = 100;

// partial = true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaInterventie(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.titlu !== undefined) {
    if (typeof body.titlu !== "string" || body.titlu.trim() === "") {
      erori.push("titlu este obligatoriu");
    } else if (body.titlu.trim().length > TITLU_MAX) {
      erori.push(`titlu are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.titlu = body.titlu.trim();
    }
  }

  if (!partial || body.eticheta !== undefined) {
    const e = body.eticheta ?? "mentenanta";
    if (!TIPURI_INTERVENTIE.includes(e)) {
      erori.push(`eticheta trebuie să fie una din: ${TIPURI_INTERVENTIE.join(", ")}`);
    } else {
      date.eticheta = e;
    }
  }

  if (body.stare !== undefined) {
    if (typeof body.stare !== "boolean") {
      erori.push("stare trebuie să fie true sau false");
    } else {
      date.stare = body.stare;
    }
  } else if (!partial) {
    date.stare = false;
  }

  // null sau lipsă înseamnă fără categorie
  if (!partial || body.categorie_id !== undefined) {
    const c = body.categorie_id ?? null;
    if (c !== null && (!Number.isInteger(c) || c <= 0)) {
      erori.push("categorie_id trebuie să fie un id valid sau null");
    } else {
      date.categorie_id = c;
    }
  }

  return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}