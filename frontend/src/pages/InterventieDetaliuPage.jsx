import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import InterventieForm from "../components/InterventieForm.jsx";
import {
  deleteInterventie,
  getCategorii,
  getInterventie,
  updateInterventie,
} from "../api.js";
import { ETICHETE_TIP } from "../constants.js";
import styles from "./InterventieDetaliuPage.module.css";

export default function InterventieDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interventie, setInterventie] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([getInterventie(id), getCategorii()])
      .then(([dateInterventie, dateCategorii]) => {
        if (!ignore) {
          setInterventie(dateInterventie);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD
  async function handleSave(modificari) {
    const actualizat = await updateInterventie(interventie.id, modificari);
    setInterventie(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi „${interventie.titlu}”?`)) return;
    try {
      await deleteInterventie(interventie.id);
      navigate("/"); // înapoi la listă după ștergere
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  }

  if (error && !interventie) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Intervenția nu a putut fi încărcată: {error}
        </p>
        <Link to="/" className={styles.back}>
          ← Înapoi la listă
        </Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        ← Înapoi la listă
      </Link>

      {editare ? (
        <>
          <h2>Editează intervenția</h2>
          <InterventieForm
            categorii={categorii}
            initial={interventie}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button className={styles.cancel} onClick={() => setEditare(false)}>
            Renunță
          </button>
        </>
      ) : (
        <>
          <h2
            className={interventie.stare ? styles.done : undefined}
            data-testid="detail-title"
          >
            {interventie.titlu}
          </h2>
          <dl className={styles.fields}>
            <dt>Tip</dt>
            <dd>
              <span className={`badge badge-${interventie.eticheta}`}>
                {ETICHETE_TIP[interventie.eticheta] || interventie.eticheta}
              </span>
            </dd>
            <dt>Categorie</dt>
            <dd>{interventie.categorie_nume ?? "Fără categorie"}</dd>
            <dt>Status</dt>
            <dd>{interventie.stare ? "Finalizată" : "În așteptare"}</dd>
            <dt>Creat la</dt>
            <dd>{new Date(interventie.created_at).toLocaleString("ro-RO")}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}