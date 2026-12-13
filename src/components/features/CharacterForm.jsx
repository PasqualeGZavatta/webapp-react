import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import characterStatus from "../../libs/vars";
import { useAuth0 } from "@auth0/auth0-react";
// import avatarImage from "../../assets/avatarExample.jpg";

export default function CharacterForm({ character = null }) {
  const navigate = useNavigate();

  const { isAuthenticated, isLoading, getAccessTokenSilently } = useAuth0();

  const API_BACKEND = import.meta.env.VITE_API_BACKEND;
  //qui vedo: true? allora ho il character e il form diventerà update quando dico const url = isEdit ? ... : ... ; altrimenti è Submit
  const isEdit = Boolean(character);

  const [actualImage, setActualImage] = useState(null);

  //ho character.name? allora il name è quello senno diventa ""
  const [fields, setFields] = useState({
    //il ? dopo character indica che è opzionale nel modello schema.prisma, quindi se è null o undefined non si spacca
    name: character?.name ?? "",
    classId: character?.classes?.[0]?.id ?? null,
    raceId: character?.race?.id ?? null,
    status: character?.status ?? "inactive",
    image: character?.image ?? null,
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

  useEffect(() => {
    async function fetchImage() {
      if (character?.image) {
        setActualImage(`${API_BACKEND}/${character.image}`);
      }
    }
    fetchImage();
  }, [character?.image, API_BACKEND]);

  //controllo autenticazione

  //questa cosa dice ma ricontrollare:  SE non sono autenticato, essendo async potrebbe rompersi tutto quindi isLoading serve a questo. Se sono autenticato vai avanti senno 404 (cosi tolgo errori console)
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/404");
    }
  }, [isLoading, isAuthenticated, navigate]);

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

    const url = isEdit
      ? `http://localhost:3000/characters/${character.id}`
      : "http://localhost:3000/characters";

    const formData = new FormData();

    for (const key in fields) {
      if (fields[key] !== null) {
        formData.append(key, fields[key]);
      }
    }

    // formData.append("name", fields.name);
    // formData.append("status", fields.status);
    // if (fields.classId !== null) formData.append("classId", fields.classId);
    // if (fields.raceId !== null) formData.append("raceId", fields.raceId);
    // if (fields.image instanceof File) formData.append("image", fields.image);

    //fetch

    const token = await getAccessTokenSilently();

    const response = await fetch(url, {
      method: isEdit ? "PATCH" : "POST",
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(data.error);
      return;
    }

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
        {/**STATUS */}
        <div>
          <label htmlFor="">Status </label>
          <div className="form-field">
            {characterStatus.map((item) => (
              <div key={item}>
                <input
                  type="radio"
                  name="status"
                  className="status"
                  value={item}
                  checked={fields.status === item}
                  onChange={(e) =>
                    setFields((actual) => ({
                      ...actual,
                      status: e.target.value,
                    }))
                  }
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        {/**STATUS */}
        <div>
          <label htmlFor="image">Character Image</label>
          <div>
            <img
              src={
                !actualImage
                  ? API_BACKEND + "/" + character?.image
                  : actualImage

                // character?.image
                //   ? API_BACKEND + "/" + character.image
                //   : actualImage
              }></img>
            <input
              type="file"
              id="image"
              className="form-control"
              accept="image/*"
              onChange={(e) =>
                setFields((actual) => ({
                  ...actual,
                  image: e.target.files?.[0] ?? null,
                }))
              }
            />
          </div>
        </div>
        {/**SUBMIT BUTTON */}
        <button type="submit">{isEdit ? "Update" : "Sumbit"}</button>
      </form>
      {/**FORM END */}
    </div>
  );
}
