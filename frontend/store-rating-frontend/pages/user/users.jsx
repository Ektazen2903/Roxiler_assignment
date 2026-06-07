function Users() {
  return (
    <div className="container mt-5">

      <h2>Users</h2>

      <input
        className="form-control mb-3"
        placeholder="Search User"
      />

      <table className="table table-bordered">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John</td>
            <td>john@gmail.com</td>
            <td>USER</td>
          </tr>
        </tbody>

      </table>

    </div>
  );
}

export default Users;