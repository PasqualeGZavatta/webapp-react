import { useEffect } from "react";
import { useState } from "react";

export default function NewCharacter() {
  //   const [level, setLevel] = useState(1);

  const [classChar, setClassChar] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    async function fetchClassChar() {
      const response = await fetch("http://localhost:3000/classes");
      const data = await response.json();
      setClassChar(data);
    }
    fetchClassChar();
  }, []);

  function handleSelect(e, id) {
    e.preventDefault();
    setSelectedId(id);
  }

  return (
    <section className="container">
      <h1>New Character</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi tempora
        deserunt dolores. Quisquam illum possimus harum voluptatem excepturi,
        velit blanditiis aut alias ratione laborum reprehenderit, officiis minus
        similique provident expedita.
      </p>
      <form>
        <label
          htmlFor="name"
          className="form-label">
          Name and Surname
        </label>
        <input
          type="text"
          name=""
          id=""
          className="form-control"
        />

        {/*EVENTUALE START A SECONDA DEL LIVELLO SELEZIONAT 
        
        
        <label
          htmlFor=""
          className="form-label">
          Starting Level:
          <button
            type="button"
            onClick={() => setLevel(level - 1)}
            className="btn btn-light border-0 px-3 fw-bold text-secondary">
            -
          </button>
          {level}
          <button
            type="button"
            onClick={() => setLevel(level + 1)}
            className="btn btn-primary border-0 px-3 fw-bold">
            +
          </button>
        </label>
        <br /> */}

        <label
          htmlFor="class"
          className="form-label">
          Class{" "}
        </label>

        {/* <button
          type="button"
          data-value="opzione-1">
          Opzione 1
        </button> */}

        <div className="half-buttons">
          {classChar.map((item) => (
            <button
              key={item.id}
              type="button"
              className="btn border-0 "
              //mi faccio aiutare da IA per opacità e la transition.
              style={{
                backgroundColor: item.color_class,
                color: "#fff",
                opacity:
                  selectedId !== null && selectedId !== item.id ? 0.45 : 1,
                transition: "opacity 0.2s ease",
                outline: selectedId === item.id ? "3px solid #000" : "none",
              }}
              onClick={(e) => handleSelect(e, item.id)}>
              {item.name}
            </button>
          ))}
        </div>

        <label htmlFor="">Race </label>
        <input
          type="text"
          name=""
          id=""
          className="form-control"
        />
        <label htmlFor="">Starting Feat </label>
        <input
          type="text"
          name=""
          id=""
          className="form-control"
        />
        <label htmlFor="">Background </label>
        <input
          type="text"
          name=""
          id=""
          className="form-control"
        />
        <label htmlFor="">Status </label>
        <input
          type="text"
          name=""
          id=""
          className="form-control"
        />
        <button>Sumbit</button>
      </form>
    </section>
  );
}
