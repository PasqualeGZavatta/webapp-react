import { useNavigate } from "react-router";

export default function DeleteCharacter({ id }) {
  const navigate = useNavigate();

  async function handleDelete(e) {
    e.preventDefault();

    const hasAccepted = confirm("Do u wanna delete che character?");

    if (!hasAccepted) return;

    const response = await fetch(`http://localhost:3000/characters/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      alert("error");
    }

    navigate(`/characters`);
  }
  return (
    <div>
      <button onClick={handleDelete}>DELETE</button>
    </div>
  );
}
