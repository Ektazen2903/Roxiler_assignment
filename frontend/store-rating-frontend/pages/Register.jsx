import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="container mt-5">

      <h2>Register</h2>

      <input
        className="form-control mb-3"
        placeholder="Name"
      />

      <input
        className="form-control mb-3"
        placeholder="Email"
      />

      <textarea
        className="form-control mb-3"
        placeholder="Address"
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Password"
      />

      <button className="btn btn-success">
        Register
      </button>

      <p className="mt-3">
        Already have an account?
        <Link to="/"> Login</Link>
      </p>

    </div>
  );
}

export default Register;