import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { characterStatus } from "../../libs/vars";
import { useAuth0 } from "@auth0/auth0-react";
import { campaginType } from "../../libs/vars";
import { toast } from "react-toastify";
// import avatarImage from "../../assets/avatarExample.jpg";

export default function CharacterForm({ character = null }) {
  const navigate = useNavigate();

  const { isAuthenticated, isLoading, getAccessTokenSilently } = useAuth0();

  const API_BACKEND = import.meta.env.VITE_API_BACKEND;
  //qui vedo: true? allora ho il character e il form diventerà update quando dico const url = isEdit ? ... : ... ; altrimenti è Submit
  const isEdit = Boolean(character);

  const [actualImage, setActualImage] = useState(null);

  //ho character.name? allora il name ?? quello senno diventa ""
  const [fields, setFields] = useState({
    //il ? dopo character indica che ?? opzionale nel modello schema.prisma, quindi se ?? null o undefined non si spacca
    name: character?.name ?? "",
    classId: character?.classes?.[0]?.id ?? 1,
    raceId: character?.race?.id ?? null,
    status: character?.status ?? "inactive",
    campaign_name: character?.campaign_name ?? "",
    campaign_type: character?.campaign_type ?? null,
    current_level: character?.current_level ?? 1,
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
    if (!isLoading && !isAuthenticated) {
      navigate("/404");
    }
  }, [isLoading, isAuthenticated, navigate]);

  //Handle FUnction
  function handleClassSelect(e, id) {
    e.preventDefault();
    setFields((actual) => ({
      ...actual,
      classId: id,
    }));
  }
  function handleRaceSelect(e) {
    setFields((actual) => ({ ...actual, raceId: Number(e.target.value) }));
  }

  // CROP QUADRATO CENTRALE
  async function handleImageSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const image = new Image();
    image.src = URL.createObjectURL(file);
    await image.decode();

    const side = Math.min(image.width, image.height);
    const x = (image.width - side) / 2;
    const y = (image.height - side) / 2;

    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    canvas
      .getContext("2d")
      .drawImage(image, x, y, side, side, 0, 0, 512, 512);

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.9)
    );
    URL.revokeObjectURL(image.src);

    const croppedFile = new File([blob], "avatar.jpg", { type: "image/jpeg" });
    setActualImage(URL.createObjectURL(croppedFile));
    setFields((actual) => ({ ...actual, image: croppedFile }));
  }
  // FINE CROP QUADRATO CENTRALE

  //LEVEL
  function decreaseLevel() {
    setFields((actual) => ({
      ...actual,
      current_level: Math.max(1, actual.current_level - 1),
    }));
  }
  function increaseLevel() {
    setFields((actual) => ({
      ...actual,
      current_level: Math.min(20, actual.current_level + 1),
    }));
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

    navigate(`/characters/`);
    toast.success("Character updated");
  }

  return (
    <>
      <div>
        <p>Aggiungere gli obbligatori : Level- CampaignName</p>
        <p>aggiungere un vars con : alive - dead</p>
        <p>
          Aggiungere i non obbligatori: Concept- Carattere (Traits, ideals,
          bonds, flaws)- Background name - Origin_feat (da vars che dovr??
          creare)- ALIVE/DEAD (se ?? morto anche Death_scene come opzionale) -
        </p>
        <p>forse Rimuovrere Current HP</p>
      </div>
      <div className="d-flex flex-column align-items-center">
        <form
          onSubmit={handleSumbit}
          className="form-container">
          {/**NAME */}
          <div>
            <h4>Name and Surname</h4>
            <input
              type="text"
              id="name"
              required
              className="form-control input-name"
              value={fields.name}
              onChange={(e) =>
                setFields((actual) => ({
                  ...actual,
                  name: e.target.value,
                }))
              }
            />
          </div>
          {/**CLASS + LEVEL */}
          <div className="d-flex flex-wrap align-items-start gap-4">
            {/**CLASS */}
            <div>
              <h4>Class</h4>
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
                      opacity: fields.classId !== item.id ? 0.65 : 1,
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
            {/**LEVEL */}
            <div className="level-control S">
              <h4 className="mb-0">Level:</h4>
              <button
                type="button"
                className="level-btn"
                onClick={decreaseLevel}
                disabled={fields.current_level <= 1}>
                -
              </button>
              <span className="level-value">{fields.current_level}</span>
              <button
                type="button"
                className="level-btn"
                onClick={increaseLevel}
                disabled={fields.current_level >= 20}>
                +
              </button>
            </div>
          </div>
          {/**RACE */}
          <div>
            <h4>Race</h4>
            <div className="race-grid">
              {raceChar.map((item) => (
                <label
                  key={item.name}
                  className="race-item">
                  <input
                    type="radio"
                    name="race"
                    className="radio"
                    value={item.id}
                    required
                    checked={fields.raceId === item.id}
                    onChange={handleRaceSelect}
                  />
                  <span>{item.name}</span>
                </label>
              ))}
            </div>
          </div>
          {/**STATUS */}
          <div>
            <h4>Status</h4>
            <div className="status-grid">
              {characterStatus.map((item) => (
                <button
                  key={item.text}
                  type="button"
                  className="btn border-0"
                  style={{
                    //qui aggiungerai i colori per i 4 status
                    backgroundColor: item.color,
                    color: "#fff",
                    opacity: fields.status !== item.text ? 0.45 : 1,
                    transition: "opacity 0.2s ease",
                    outline:
                      fields.status === item.text ? "3px solid #000" : "none",
                  }}
                  onClick={() =>
                    setFields((actual) => ({ ...actual, status: item.text }))
                  }>
                  {item.text}
                </button>
              ))}
            </div>
          </div>
          {/**Campaign Name */}
          <div>
            <h4>Campaign Name</h4>
            <input
              type="text"
              id="campaign_name"
              className="form-control input-name"
              value={fields.campaign_name}
              required
              onChange={(e) =>
                setFields((actual) => ({
                  ...actual,
                  campaign_name: e.target.value,
                }))
              }
            />
            <div className="d-flex gap-3 mt-3">
              {campaginType.map((item) => (
                <label
                  key={item}
                  className="d-flex align-items-center gap-2">
                  <input
                    type="radio"
                    name="campaign_type"
                    className="radio"
                    value={item}
                    checked={fields.campaign_type === item}
                    onChange={() =>
                      setFields((actual) => ({
                        ...actual,
                        campaign_type: item,
                      }))
                    }
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
          <button>ADVANCED</button>
          {/**Concept */}
          {/**level */}
          {/**Carattere:(tratti-ideals-bonds-flaw) */}
          {/**Background name */}
          {/**Origin Feat (fare un vars con una 10ina di oggetti Con nome e testo) */}
          {/**IS ALIVE */}
          {/**Death_scene */}
          {/**Image */}
          <div>
            <h4>Character Image</h4>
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
                onChange={handleImageSelect}
                //per ripassare a Vanilla image cancellare attuale onChange e il blocco "CROP QUADRATO CENTRALE"
                // onChange={(e) =>
                //   setFields((actual) => ({
                //     ...actual,
                //     image: e.target.files?.[0] ?? null,
                //   }))
                // }
              />
            </div>
          </div>
          {/**SUBMIT BUTTON */}
          <button type="submit">{isEdit ? "Update" : "Sumbit"}</button>
        </form>
        {/**FORM END */}
      </div>
    </>
  );
}
