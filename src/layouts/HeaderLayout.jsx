import { NavLink } from "react-router";

export default function HeaderLayout() {
  const navLinks = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Characters",
      path: "/characters",
    },
    {
      name: "New Character",
      path: "/new-character",
    },

    /* 
    
    
    {
      name: "About Us (Change into preferences)",
      path: "/about",
    },
    {
      name: "Contact Us (change into IA helper or )",
      path: "/contact",
    },
    */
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

        <ul className="d-flex gap-3">
          {navLinks.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) => (isActive ? "fw-bold" : "")}>
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
