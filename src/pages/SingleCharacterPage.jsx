import { Link, useParams } from "react-router";
import avatarImg from "../assets/avatarExample.jpg";

export default function SingleCharacterPage() {
  const { id } = useParams();

  return (
    <div className="container">
      <Link to="/characters">Back</Link>

      <h2>CHARACTER HERE n : {id}</h2>
      <div className="d-flex">
        <img
          src={avatarImg}
          alt=""
          className="w-25 h-25 "
        />
        <div>
          <h3>Basic info like classes race etc</h3>
        </div>
      </div>
      <p>All info not written like: bonds ideal ambitione tc</p>
      <p>BACKGROUND</p>
    </div>
  );
}
