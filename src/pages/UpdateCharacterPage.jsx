import { useEffect, useState } from "react";
import { useParams } from "react-router";
import CharacterForm from "../components/features/CharacterForm";

export default function UpdateCharacterPage() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCharacter() {
      const response = await fetch(`http://localhost:3000/characters/${id}`);
      if (!response.ok) {
        setLoading(false);
        return;
      }
      const data = await response.json();
      setCharacter(data);
      setLoading(false);
    }

    fetchCharacter();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!character) return <p>Character not found</p>;

  return (
    <section className="container-fluid">
      <h2>Update Character</h2>
      <CharacterForm
        key={character.id}
        character={character}
      />
    </section>
  );
}
