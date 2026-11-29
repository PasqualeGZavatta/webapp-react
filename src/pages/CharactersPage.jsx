import { useState } from "react";
import { useEffect } from "react";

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
                <div className="col-8">
                  <section className="p-3">
                    <div>
                      <h3>Nome:{character.name}</h3>
                    </div>
                    <div>
                      <h5> level: {character.level}</h5>
                    </div>
                    <div>
                      <p>hp: {character.hp}</p>
                    </div>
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
