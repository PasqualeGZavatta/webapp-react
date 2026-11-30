import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router";

export default function CharactersPage() {
  const [characters, setCharacters] = useState([]);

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
      <p>Per me che sto programmando vanno cambiate le cards con:</p>
      <p>
        Img ,badge stato (attivo , backup, morto)Forse in verticale sulla sintra
        immagine???, NOME , Razza, Classi (LV 1 Wizard - LV 2 Bard), CAMPAGNA,
      </p>
      <p>
        sotto dentro la card (nella zona scritte NON IMG) VEDi sulla sinistra e
        MODIFICA sulla destra
      </p>
      <p>
        migliorati colori, messo un arrotondamento card, migliorto scritte e
        tutto il css
      </p>
      <div className="row row-cols-2 g-4 mb-5 ">
        {characters.map((character) => (
          <div
            className="col "
            key={character.id}>
            <div className="card h-100">
              <div className="row g-0 h-100">
                <div className="col-4 d-flex align-items-center justify-content-center bg-secondary bg-opacity-10">
                  <p className="mb-0">IMG CHAR</p>
                </div>
                <div className="col-2 p-3">
                  <p>Name</p>
                  <p>Level</p>
                  <p>Hp</p>
                </div>
                <div className="col-6">
                  <section className="p-3">
                    <div>
                      <p>{character.name}</p>
                    </div>
                    <div>
                      <p>{character.level}</p>
                    </div>
                    <div>
                      <p>{character.hp}</p>
                    </div>
                    <Link
                      to={`${character.id}`}
                      className="d-flex justify-content-end my-0">
                      View here
                    </Link>
                  </section>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
