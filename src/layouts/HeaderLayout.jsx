import { useAuth0 } from "@auth0/auth0-react";
import { NavLink } from "react-router";

export default function HeaderLayout() {
  const { logout, isAuthenticated } = useAuth0();

  const navLinks = [
    {
      name: "Home",
      path: "/",
      auth: false,
    },
    {
      name: "Characters",
      path: "/characters",
      auth: false,
    },
    {
      name: "New Character",
      path: "/new-character",
      auth: true,
    },
  ];

  return (
    <header className="d-flex justify-content-between px-4 py-2 align-items-center">
      <div className="d-flex justify-content-between gap-4 align-items-center">
        <h1>D&D Character Planner</h1>
        <p className="">logo</p>
      </div>
      <p>searcBar</p>
      <div>
        {/* tramite array navLinks creo un ul in cui itero su navLinks creando un li per ogni oggetto (item) utilizzando una chiave univoca (il nome) e usando NavLink come link (tipo la a) con cui posso usare cose come funzioni isActive*/}

        {/**COntrollo isAutenticated, true-false  se false, Leggi auth. Se true,
         *
         * if(isAutenticated && newCharacter-> )
         *
         *
         */}
        <ul className="d-flex gap-3">
          {navLinks.map(
            (item) =>
              //non potendo confrontare 2 booleani allora si dice: se uno dei due è vero: se autenticato o se auth è false (la nostra condizione che non necessita autenticazione) allora metti nella navBar un <li>

              //l'idea è .. se sono autenticato metti tutto.
              //se non sono autenticato ma auth è false allora mettilo lo stesso
              (!item.auth || isAuthenticated) && (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => (isActive ? "fw-bold" : "")}>
                    {item.name}
                  </NavLink>
                </li>
              ),
          )}

          {isAuthenticated && (
            <li>
              <button
                className="btn btn-dark btn-sm"
                onClick={logout}>
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
