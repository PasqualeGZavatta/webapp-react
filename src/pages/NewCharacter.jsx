import { useEffect } from "react";
import { useState } from "react";

export default function NewCharacter() {
  //   const [level, setLevel] = useState(1);

  //name
  const [nameChar, setNameChar] = useState("");

  //class
  const [classChar, setClassChar] = useState([]);
  const [classSelected, setClassSelected] = useState(null);
  const [classSelectedId, setClassSelectedId] = useState(null);

  //race
  const [raceChar, setRaceChar] = useState([]);
  const [raceSelected, setRaceSelected] = useState(null);

  //originFeat
  const [originFeat, setOriginFeat] = useState("");

  //backgroundS
  const [background, setBackground] = useState("");

  //status
  const [status, setStatus] = useState("");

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
    console.log(classSelected);
  }, [classSelected]);

  useEffect(() => {
    console.log(raceSelected);
  }, [raceSelected]);

  //Handle FUnction
  function handleClassSelect(e, id) {
    e.preventDefault();
    setClassSelectedId(id);
    setClassSelected(e.target.value);
  }
  function handleRaceSelect(e) {
    setRaceSelected(e.target.value);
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
          value={nameChar}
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
                  classSelectedId !== null && classSelectedId !== item.id
                    ? 0.45
                    : 1,
                transition: "opacity 0.2s ease",
                outline:
                  classSelectedId === item.id ? "3px solid #000" : "none",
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
                value={item.name}
                checked={raceSelected === item.name}
                onChange={handleRaceSelect}
              />
              <span> {item.name}</span>
            </div>
          ))}
        </div>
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
        <button onSubmit={handleSumbit}>Sumbit</button>
      </form>
    </section>
  );
}
