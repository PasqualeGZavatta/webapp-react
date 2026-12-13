import { useNavigate } from "react-router";
import { toast } from "react-toastify";

export default function DeleteCharacter({ id }) {
  const navigate = useNavigate();

  async function handleDelete(e) {
    e.preventDefault();

    const hasAccepted = confirm("Do u wanna delete che character?");

    if (!hasAccepted) return;

    try {
      const response = await fetch(`http://localhost:3000/characters/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Post not found");
        }
        if (response.status === 401) {
          throw new Error("Unothorized");
        } else {
          throw new Error(
            "Operation Not available. Please try in a few minutes",
          );
        }
      }

      navigate(`/characters`);
      toast.success("Character deleted");
    } catch (e) {
      toast.error(e.message);
    }
  }
  return (
    <div>
      <button onClick={handleDelete}>DELETE</button>
    </div>
  );
}
