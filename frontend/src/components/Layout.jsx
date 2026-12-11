import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./Layout.module.css";

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Layout() {
  const [temaIntunecata, setTemaIntunecata] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className={temaIntunecata ? "dark-theme" : ""}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <div>
            <h1 className={styles.logo}>🏎️ GarageTracker</h1>
            <p className={styles.subtitle}>Evidența reparațiilor, diagnozelor și a mentenanței auto</p>
          </div>

          <div className={styles.actions}>
            <nav className={styles.nav} data-testid="nav">
              {user && (
                <NavLink to="/" end className={navClass}>
                  Intervenții
                </NavLink>
              )}
              <NavLink to="/despre" className={navClass}>
                Despre
              </NavLink>
              {user ? (
                <>
                  <span className={styles.user}>{user.nume}</span>
                  <button
                    className={styles.logout}
                    onClick={handleLogout}
                    data-testid="logout"
                  >
                    Ieșire
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className={navClass}>
                    Autentificare
                  </NavLink>
                  <NavLink to="/register" className={navClass}>
                    Cont nou
                  </NavLink>
                </>
              )}
            </nav>

            <button
              className={styles.themeBtn}
              onClick={() => setTemaIntunecata(!temaIntunecata)}
              title="Schimbă tema vizuală"
            >
              {temaIntunecata ? "☀️ Mod Luminos" : "🌙 Mod Întunecat"}
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        GarageTracker — Proiect Tehnologii Web
      </footer>
    </div>
  );
}