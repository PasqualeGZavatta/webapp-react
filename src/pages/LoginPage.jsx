import { useAuth0 } from "@auth0/auth0-react";

export default function LoginPage() {
  const { loginWithRedirect } = useAuth0();
  return (
    <div>
      <h1>Login Page</h1>

      <p>Click the button to login redirect</p>
      <button
        className="btn btn-info"
        onClick={loginWithRedirect}>
        Click Here to Login
      </button>
    </div>
  );
}
