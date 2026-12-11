import { useState, useEffect } from "react";
import {
  getInterventii,
  getCategorii,
  updateInterventie,
  deleteInterventie,
  createInterventie,
} from "../api.js";
import InterventieList from "../components/InterventieList.jsx";
import InterventieForm from "../components/InterventieForm.jsx";
import styles from "./InterventiiPage.module.css";

export default function InterventiiPage() {
  const [interventii, setInterventii] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [eroare, setEroare] = useState(null);
  const [loading, setLoading] = useState(true);
  const [zonaSelectata, setZonaSelectata] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        // cele două cereri pleacă în paralel
        const [dateInterventii, dateCategorii] = await Promise.all([
          getInterventii(),
          getCategorii(),
        ]);
        if (!ignore) {
          setInterventii(dateInterventii);
          setCategorii(dateCategorii);
        }
      } catch {
        if (!ignore) {
          setEroare("Nu s-a putut stabili conexiunea cu baza de date a garajului.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(interventieNoua) {
    const creat = await createInterventie(interventieNoua);
    setInterventii((prev) => [creat, ...prev]); // cele mai noi primele, ca la server
  }

  const handleToggle = async (id) => {
    const item = interventii.find((i) => i.id === id);
    if (!item) return;

    try {
      const actualizat = await updateInterventie(id, { stare: !item.stare });
      setInterventii((prev) => prev.map((i) => (i.id === id ? actualizat : i)));
      setEroare(null);
    } catch (err) {
      setEroare(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteInterventie(id);
      setInterventii((prev) => prev.filter((i) => i.id !== id));
      setEroare(null);
    } catch (err) {
      setEroare(err.message);
    }
  };

  const interventiiFiltrate = zonaSelectata
    ? interventii.filter((item) => item.categorie_nume === zonaSelectata)
    : interventii;

  const totalInterventii = interventii.length;
  const interventiiCompletate = interventii.filter((item) => item.stare).length;
  const interventiiInDerulare = totalInterventii - interventiiCompletate;

  return (
    <div className={styles.grid}>
      <section className="panel">
        <div className={styles.intro}>
          <h2>ADAUGĂ INTERVENȚIE</h2>
        </div>
        <InterventieForm categorii={categorii} onSubmit={handleAdd} />
      </section>

      <section className="panel">
        {loading && (
          <p className="info" data-testid="loading">
            Se deschide manualul de service...
          </p>
        )}
        {eroare && (
          <div className="error" data-testid="error">
            {eroare}
          </div>
        )}

        {!loading && (
          <div>
            <div className={styles.dashboardView}>
              <div className={styles.intro}>
                <h2>PANOU DE CONTROL SERVICE</h2>
                <p className={styles.subtitle}>
                  Total intervenții: <strong>{totalInterventii}</strong> (✅ Finalizate:{" "}
                  <strong>{interventiiCompletate}</strong> | ⏳ În așteptare:{" "}
                  <strong>{interventiiInDerulare}</strong>)
                </p>
              </div>

              <div className={styles.dashboardGrid}>
                <div
                  className={styles.dashboardCard}
                  onClick={() =>
                    setZonaSelectata(zonaSelectata === "Motor" ? null : "Motor")
                  }
                >
                  <div className={styles.cardIcon}>⚙️</div>
                  <h3>Compartiment Motor</h3>
                  <span className={styles.cardAction}>
                    {zonaSelectata === "Motor" ? "Arată toate" : "Filtrează →"}
                  </span>
                </div>

                <div
                  className={styles.dashboardCard}
                  onClick={() =>
                    setZonaSelectata(zonaSelectata === "Roți" ? null : "Roți")
                  }
                >
                  <div className={styles.cardIcon}>🛑</div>
                  <h3>Roți, Frâne & Suspensie</h3>
                  <span className={styles.cardAction}>
                    {zonaSelectata === "Roți" ? "Arată toate" : "Filtrează →"}
                  </span>
                </div>

                <div
                  className={styles.dashboardCard}
                  onClick={() =>
                    setZonaSelectata(zonaSelectata === "Electrică" ? null : "Electrică")
                  }
                >
                  <div className={styles.cardIcon}>🔋</div>
                  <h3>Instalație Electrică</h3>
                  <span className={styles.cardAction}>
                    {zonaSelectata === "Electrică" ? "Arată toate" : "Filtrează →"}
                  </span>
                </div>
              </div>
            </div>

            {zonaSelectata && (
              <div className={styles.checklistNav}>
                <button
                  className={styles.btnBack}
                  onClick={() => setZonaSelectata(null)}
                >
                  ← Arată toate intervențiile
                </button>
                <h2 className={styles.zoneTitle}>Filtru: {zonaSelectata}</h2>
              </div>
            )}

            <InterventieList
              interventii={interventiiFiltrate}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          </div>
        )}
      </section>
    </div>
  );
}