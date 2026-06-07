function StoreList() {
  return (
    <div className="container mt-5">

      <h2>Store List</h2>

      <div className="card p-3">

        <h5>ABC Store</h5>

        <p>Address : Pune</p>

        <p>Rating : 4.5</p>

        <select className="form-select">

          <option>1</option>
          <option>2</option>
          <option>3</option>
          <option>4</option>
          <option>5</option>

        </select>

        <button className="btn btn-primary mt-3">
          Submit Rating
        </button>

      </div>

    </div>
  );
}

export default StoreList;