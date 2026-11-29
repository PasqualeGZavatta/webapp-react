import { useParams } from "react-router";

export default function SingleCharacterPage() {
  const { id } = useParams();

  return (
    <div>
      <h2>CHARACTER HERE n : {id}</h2>
    </div>
  );
}
