import { useEffect } from "react";
import { useState } from "react";

export default function NewCharacter() {
  //   const [level, setLevel] = useState(1);

  //creazione character

  const [fields, setFields] = useState({
    //
    name: "",
    classId: null,
    raceId: null,

    //
    //
    //
  });

  //chiamare sempre setFields

  //class
  const [classChar, setClassChar] = useState([]);

  //race
  const [raceChar, setRaceChar] = useState([]);

  // //originFeat
  // const [originFeat, setOriginFeat] = useState("");

  // //backgroundS
  // const [background, setBackground] = useState("");

  // //status
  // const [status, setStatus] = useState("");

  //USeEFfect
  useEffect(() => {
    async function fetchClassChar() {
      const response = await fetch("http://localhost:3000/classes");
      const data = await response.json();
      setClassChar(data);
    }
    fetchClassChar();
  }, []);

  useEffect(() => {
    async function fetchRaceChar() {
      const response = await fetch("http://localhost:3000/races");
      const data = await response.json();
      setRaceChar(data);
    }
    fetchRaceChar();
  }, []);

  //PRINT EFFECT
  useEffect(() => {
    console.log(fields.classId);
  }, [fields.classId]);

  useEffect(() => {
    console.log(fields.raceId);
  }, [fields.raceId]);

  //Handle FUnction
  function handleClassSelect(e, id) {
    e.preventDefault();
    setFields((actual) => ({ ...actual, classId: id }));
  }
  function handleRaceSelect(e) {
    setFields((actual) => ({ ...actual, raceId: Number(e.target.value) }));
    console.log(raceChar);
  }

  async function handleSumbit(e) {
    e.preventDefault();

    const response = await fetch("http://localhost:3000/characters", {
      method: "POST",
      body: JSON.stringify(),
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  return (
    <section className="container">
      <h1>New Character</h1>
      <h2>TODO</h2>
      <div>
        <p>Dovrei fare da backend (credo) tanti modelli nuovi tratti, bg.</p>
        <p>Status lo metto in una vars in lib</p>
        <p>Per ora forse metto anche bg e Starting feat in una vars</p>
        <p>
          Entrambi sarnno dei menu a tendina, con ricerca(se possibile) OPPURE
          un menu che si apre laterale con una griglia con tutti pulsantinic he
          hanno l'effetto di chiudere la tendina e selezionarlo Con la scelta
          sulla destra e una piccola x che permette di cambiarlo
        </p>
        <p>Status è sicuro un menu a tendina molto veloce</p>
        <p>Finito cio vado di rifinitura del submit con la post</p>
      </div>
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
          value={fields.name}
          onChange={(e) =>
            setFields((actual) => ({
              ...actual,
              name: e.target.value,
            }))
          }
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
              value={item.name}
              //mi faccio aiutare da IA per opacità e la transition.
              style={{
                backgroundColor: item.color_class,
                color: "#fff",
                opacity:
                  fields.classId !== null && fields.classId !== item.id
                    ? 0.45
                    : 1,
                transition: "opacity 0.2s ease",
                outline:
                  fields.classId === item.id ? "3px solid #000" : "none",
              }}
              onClick={(e) => handleClassSelect(e, item.id)}>
              {item.name}
            </button>
          ))}
        </div>

        <label htmlFor="">Race </label>
        <div className="form-field">
          {raceChar.map((item) => (
            <div key={item.name}>
              <input
                type="radio"
                name="race"
                className="radio"
                value={item.id}
                checked={fields.raceId === item.id}
                onChange={handleRaceSelect}
              />
              <span> {item.name}</span>
            </div>
          ))}
        </div>
        {/* <div>
          <label htmlFor="">Starting Feat </label>
          <input
            type="text"
            name=""
            id=""
            className="form-control"
            value={originFeat}
          />
          <label htmlFor="">Background </label>
          <input
            type="text"
            name=""
            id=""
            className="form-control"
            value={background}
          />
          <label htmlFor="">Status </label>
          <input
            type="text"
            name=""
            id=""
            className="form-control"
            value={status}
          />
        </div> */}
        <button onSubmit={handleSumbit}>Sumbit</button>
      </form>
    </section>
  );
}
