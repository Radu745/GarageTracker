import { useState } from "react";
import { TIPURI_INTERVENTIE } from "../constants.js";
import styles from "./InterventieForm.module.css";

const TITLU_MAX = 100;
const GOL = {
  titlu: "",
  eticheta: "mentenanta",
  categorie_id: null,
  stare: false,
};

// Folosit și la adăugare (pagina cu lista), și la editare (pagina de detaliu).
export default function InterventieForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă în jurnal",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [titlu, setTitlu] = useState(initial.titlu);
  const [eticheta, setEticheta] = useState(initial.eticheta);
  const [categorieId, setCategorieId] = useState(initial.categorie_id);
  const [stare, setStare] = useState(initial.stare);
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") return "Titlul intervenției este obligatoriu.";
    if (t.length > TITLU_MAX) return `Titlul are maximum ${TITLU_MAX} de caractere.`;
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    try {
      await onSubmit({
        titlu: titlu.trim(),
        eticheta,
        categorie_id: categorieId,
        stare,
      });

      if (resetDupaSalvare) {
        setTitlu(GOL.titlu);
        setEticheta(GOL.eticheta);
        setCategorieId(GOL.categorie_id);
        setStare(GOL.stare);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Nume intervenție
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Schimb ulei și filtre"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Tip lucrare
        <select
          value={eticheta}
          onChange={(e) => setEticheta(e.target.value)}
          data-testid="form-eticheta"
        >
          {TIPURI_INTERVENTIE.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Categorie
        {/* valorile din select sunt text; se convertesc înapoi în număr sau null */}
        <select
          value={categorieId ?? ""}
          onChange={(e) =>
            setCategorieId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-categorie_id"
        >
          <option value="">Fără categorie</option>
          {categorii.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={stare}
            onChange={(e) => setStare(e.target.checked)}
            data-testid="form-stare"
          />
          Finalizată
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}