import { FaceSlightlyFrowning } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="container p-3 d-flex flex-column align-items-center pt-5 gap-2 errorAllert mt-5">
      <FaceSlightlyFrowning className="big" />
      <h1>Error 404!</h1>
      <h2>Page not found</h2>
      <p>Are you sure the content you are looking for is on this site?</p>

      <Link to="/">Back to Home Page</Link>
    </div>
  );
}
