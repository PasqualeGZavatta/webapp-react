import { Link, useNavigate, useParams } from "react-router";
import avatarImg from "../assets/avatarExample.jpg";
import { useState } from "react";
import { useEffect } from "react";
import DeleteCharacter from "../components/features/DeleteCharacter";
import { useAuth0 } from "@auth0/auth0-react";

export default function SingleCharacterPage() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth0();
  const navigate = useNavigate();

  const [character, setCharacter] = useState([]);

  useEffect(() => {
    async function fetchCharacter() {
      const response = await fetch(`http://localhost:3000/characters/${id}`);

      if (!response.status === 404) {
        return navigate("/404");
      }

      const data = await response.json();

      // console.log(data);
      setCharacter(data);
    }

    fetchCharacter();
  }, [id, navigate]);

  return (
    <>
      <div className="container">
        <Link to="/characters">Back</Link>

        <h2>CHARACTER HERE n : {id}</h2>
        {/**MODIFICHE */}
        <h4>IN characterForm</h4>
        <p>mettere tutto messo per bene : vedere poi</p>
        <p>
          Aggiungere un modo per inquadrare l'immagine quadrata e circolare e
          salvare le 2 immagini in futuro. Per ora solo 1 è sufficiente
        </p>
        {isAuthenticated && (
          <>
            <Link to={`/characters/${id}/update`}>Edit</Link>
            <DeleteCharacter id={id} />
          </>
        )}

        <div className="d-flex">
          <img
            src={
              character.image
                ? `http://localhost:3000/${character.image}`
                : avatarImg
            }
            alt=""
            className="w-25 h-25 "
          />
          <div>
            <h3>BASIC INFO </h3>
            <p>Name: {character.name}</p>
            <p>Status: {character.status}</p>
            <p>Race: {character.race?.name || "None"}</p>
            <p>Campaign name: {character.campaign_name}</p>
            <p>Campaign type: {character.campaign_type}</p>
            <p>Current level: {character.current_level}</p>
            <p>Current HP: {character.current_hp}</p>
            <p>Background: {character.background_name}</p>
            <p>Origin feat: {character.origin_feat}</p>
            <p>Personality traits: {character.personality_traits}</p>
            <p>Ideals: {character.ideals}</p>
            <p>Bonds: {character.bonds}</p>
            <p>Flaws: {character.flaws}</p>
            <p>Backstory: {character.backstory}</p>
            <p>Death scene: {character.death_scene}</p>
          </div>
        </div>
        <p>All info not written like: bonds ideal ambitione tc</p>
        <p>BACKGROUND</p>
      </div>
    </>
  );
}
