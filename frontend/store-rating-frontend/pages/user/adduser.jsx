function AddUser() {
  return (
    <div className="container mt-5">

      <h2>Add User</h2>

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

      <select className="form-select mb-3">
        <option>ADMIN</option>
        <option>USER</option>
        <option>STORE_OWNER</option>
      </select>

      <button className="btn btn-primary">
        Add User
      </button>

    </div>
  );
}

export default AddUser;