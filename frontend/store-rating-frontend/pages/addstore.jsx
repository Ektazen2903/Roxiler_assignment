function AddStore() {
  return (
    <div className="container mt-5">

      <h2>Add Store</h2>

      <input
        className="form-control mb-3"
        placeholder="Store Name"
      />

      <input
        className="form-control mb-3"
        placeholder="Email"
      />

      <textarea
        className="form-control mb-3"
        placeholder="Address"
      />

      <button className="btn btn-success">
        Add Store
      </button>

    </div>
  );
}

export default AddStore;