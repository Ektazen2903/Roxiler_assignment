import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  return (
    <div className="container mt-5">

      <h2>Admin Dashboard</h2>

      <div className="card p-3 mt-3">
        Total Users : 0
      </div>

      <div className="card p-3 mt-3">
        Total Stores : 0
      </div>

      <div className="card p-3 mt-3">
        Total Ratings : 0
      </div>

      <button
        className="btn btn-primary mt-3 me-2"
        onClick={() => navigate("/users")}
      >
        Users
      </button>

      <button
        className="btn btn-success mt-3 me-2"
        onClick={() => navigate("/stores")}
      >
        Stores
      </button>

    </div>
  );
}

export default Dashboard;