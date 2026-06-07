function OwnerDashboard() {
  return (
    <div className="container mt-5">

      <h2>Store Owner Dashboard</h2>

      <div className="card p-3 mb-3">
        Average Rating : 4.5
      </div>

      <table className="table table-bordered">

        <thead>
          <tr>
            <th>User</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John</td>
            <td>5</td>
          </tr>

          <tr>
            <td>Alice</td>
            <td>4</td>
          </tr>
        </tbody>

      </table>

    </div>
  );
}

export default OwnerDashboard;