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
      <div className="row row-cols-2 g-4 mb-5">
        {characters.map((character) => (
          <div
            className="col"
            key={character.id}>
            <div className="card h-100">
              <h3>{character.name}</h3>
              <h5> level: {character.level}</h5>
              <p>{character.hp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
