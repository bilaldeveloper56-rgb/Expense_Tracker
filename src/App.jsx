import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import TransactionForm from "./components/TransactionForm";
import Login from "./pages/Login";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Expanse from "./pages/Expanse";
import Income from "./pages/Income";
import Sidebar from "./components/Sidebar.jsx";
import Register from "./components/RegistrationForm.jsx";

function App() {
  const [editItem, setEditItem] = useState(null);
  const [editing, setEditing] = useState(false);
  const user = localStorage.getItem("user");
  // localStorage.clear()

  return (
    <div className="flex">
      {/* <Sidebar /> */}

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Routes>
          {/* Auth */}
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* Layout Route */}
          <Route path="/sidebar" element={<Sidebar />}>
            {/* Nested routes */}
            <Route
              index
              element={
                <Dashboard
                  editItem={editItem}
                  setEditItem={setEditItem}
                  editing={editing}
                  setEditing={setEditing}
                />
              }
            />
            <Route
              path="add"
              element={
                <Expanse
                  editItem={editItem}
                  setEditItem={setEditItem}
                  editing={editing}
                  setEditing={setEditing}
                />
              }
            />
            <Route
              path="expenses"
              element={
                <Income
                  editItem={editItem}
                  setEditItem={setEditItem}
                  editing={editing}
                  setEditing={setEditing}
                />
              }
            />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
