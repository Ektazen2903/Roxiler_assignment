import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div className="container mt-5">

      <h2>Login</h2>

      <input
        className="form-control mb-3"
        placeholder="Email"
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Password"
      />

      <button
        className="btn btn-primary"
        onClick={() => navigate("/dashboard")}
      >
        Login
      </button>

      <p className="mt-3">
        New User? <Link to="/register">Register</Link>
      </p>

    </div>
  );
}

export default Login;