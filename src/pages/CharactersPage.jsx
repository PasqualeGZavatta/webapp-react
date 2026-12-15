import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router";

// import testImage from "../assets/hero.png";
import testAvatar from "../assets/avatarExample.jpg";

export default function CharactersPage() {
  const API_BACKEND = import.meta.env.VITE_API_BACKEND;
  const pageSize = 2;

  const [characters, setCharacters] = useState([]);

  const [visibleCharactersCount, setVisibleCharactersCount] =
    useState(pageSize);
  //ritrona una copia dell'array characters che va da 0 a in questo caso 10 ESCLUSO
  const visibleCharacters = characters.slice(0, visibleCharactersCount);

  // fetch characters
  useEffect(() => {
    async function fetchCharacters() {
      const response = await fetch("http://localhost:3000/characters");
      const data = await response.json();
      console.log(data);

      setCharacters(data);
    }

    fetchCharacters();
  }, []);

  return (
    <div className="container">
      <h2>Characters</h2>
      <div>
        <h3>TODO</h3>
        <h5>Rivedere Home</h5>
        <p>mettere view sulla sinistra e modifica sulla destra</p>
        <p>
          Fare una icona "+" che crea un pg velocemente come post scegliendo
          solo: "nome, classe, razza"
        </p>
        <p>
          Mettere un limit di 10 characters con una freccetta che va a pag 2-3 e
          cosi via. Altrimenti e piu indicato forse farne caricare ogni volta 10
          finchè non finiscono
        </p>
        <p>cambiare le immagini, mettere immagine generica</p>
        <p>
          mettere che a seconda della classe c'è un bordo attorno alla card
          molto spesso di quel colore
        </p>
      </div>

      <div className="row row-cols-2 g-4 mb-5 ">
        {visibleCharacters.map((character) => (
          <div
            className="col "
            key={character.id}>
            <div className="card card_char h-100 ">
              <div className="row g-0 h-100">
                <div className="col-4 d-flex align-items-center justify-content-center bg-secondary bg-opacity-10">
                  <img
                    src={
                      character.image
                        ? API_BACKEND + "/" + character.image
                        : testAvatar
                    }
                    alt={character.name}
                    className=" w-100 h-100 object-fit-cover card_img"
                  />
                </div>
                <div className="col-2 p-3">
                  <p>Name</p>
                  <p>Race</p>
                  <p>Class </p>
                  <p>Campaign</p>
                  <p>Status</p>
                  <Link
                    to={`${character.id}`}
                    className="justify-content-start p-0">
                    View Full
                  </Link>
                </div>
                <div className="col-6 ">
                  <section className="pt-3">
                    <div>
                      <p>{character.name}</p>
                    </div>
                    <div>
                      <p>{character.race.name}</p>
                    </div>
                    <div>
                      <p>
                        {character.classes[0].name} {"[ lv: "}
                        {character.current_level}
                        {" ]"}
                      </p>
                    </div>
                    <div>
                      <p>{character.campaign_name}</p>
                    </div>
                    <div>
                      <p>{character.status}</p>
                    </div>
                    <div className="d-flex justify-content-center">
                      <Link
                        to={`${character.id}`}
                        className="justify-content-start p-0">
                        Quick edit
                      </Link>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {characters.length > visibleCharactersCount && (
        <button
          onClick={() =>
            setVisibleCharactersCount(
              visibleCharactersCount + visibleCharactersCount,
            )
          }>
          Show More
        </button>
      )}
    </div>
  );
}
