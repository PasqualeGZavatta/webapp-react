import { useNavigate } from "react-router";
import { toast } from "react-toastify";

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
    toast.success("Character deleted");
  }
  return (
    <div>
      <button onClick={handleDelete}>DELETE</button>
    </div>
  );
}
