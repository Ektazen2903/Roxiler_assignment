import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Stores from "./pages/Stores";
import AddUser from "./pages/AddUser";
import AddStore from "./pages/AddStore";
import StoreList from "./pages/StoreList";
import OwnerDashboard from "./pages/OwnerDashboard";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/users" element={<Users />} />

        <Route path="/stores" element={<Stores />} />

        <Route path="/add-user" element={<AddUser />} />

        <Route path="/add-store" element={<AddStore />} />

        <Route path="/store-list" element={<StoreList />} />

        <Route
          path="/owner-dashboard"
          element={<OwnerDashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;