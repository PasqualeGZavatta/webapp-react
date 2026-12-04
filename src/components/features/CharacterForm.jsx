import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function CharacterForm() {
  const navigate = useNavigate();
  const [fields, setFields] = useState({
    //
    name: "",
    classId: null,
    raceId: null,
  });

  //class
  const [classChar, setClassChar] = useState([]);
  //race
  const [raceChar, setRaceChar] = useState([]);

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

  //Handle FUnction
  function handleClassSelect(e, id) {
    e.preventDefault();
    setFields((actual) => ({ ...actual, classId: id }));
  }
  function handleRaceSelect(e) {
    setFields((actual) => ({ ...actual, raceId: Number(e.target.value) }));
    console.log(raceChar);
  }

  //SUBMIT
  async function handleSumbit(e) {
    e.preventDefault();

    const response = await fetch("http://localhost:3000/characters", {
      method: "POST",
      body: JSON.stringify(fields),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    navigate(`/characters/${data.id}`);
  }

  return (
    <div>
      <form onSubmit={handleSumbit}>
        {/**NAME */}
        <div>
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
        </div>
        {/**CLASS */}
        <div>
          <label
            htmlFor="class"
            className="form-label">
            Class{" "}
          </label>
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
        </div>
        {/**RACE */}
        <div>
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
        </div>
        {/**SUBMIT BUTTON */}
        <button type="submit">Sumbit</button>
      </form>
      {/**FORM END */}
    </div>
  );
}
