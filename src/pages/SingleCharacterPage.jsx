import { Link, useParams } from "react-router";

export default function SingleCharacterPage() {
  const { id } = useParams();

  return (
    <div>
      <Link to="/characters">Back</Link>
      <div className="card"></div>
      <h2>CHARACTER HERE n : {id}</h2>
      <div className="d-flex">
        <p>CLASS IMAGE as square</p>
        <div>
          <h3>Basic info like classes race etc</h3>
        </div>
      </div>
      <p>All info not written like: bonds ideal ambitione tc</p>
      <p>BACKGROUND</p>
    </div>
  );
}
