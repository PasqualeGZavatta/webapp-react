import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

export default function DeleteCharacter({ id }) {
  const navigate = useNavigate();

  //prende se non sbaglio il token senza popUp e cose varie(controllo per sicurezza)
  const { getAccessTokenSilently } = useAuth0();

  async function handleDelete(e) {
    e.preventDefault();

    const hasAccepted = confirm("Do u wanna delete che character?");

    if (!hasAccepted) return;

    try {
      //token
      const token = await getAccessTokenSilently();

      const response = await fetch(`http://localhost:3000/characters/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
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
