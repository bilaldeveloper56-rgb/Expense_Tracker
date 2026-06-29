import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === form.email &&
      storedUser.password === form.password
    ) {
      alert("Login Success");
      navigate("/sidebar");
    } else {
      alert("User not found or credentials invalid. Please check or register.");
      navigate("/");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-10 flex flex-col justify-center items-center rounded-2xl shadow-md w-full max-w-md border border-gray-100"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Login</h2>

        <div className="w-full mb-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 outline-none rounded-lg focus:ring-2 focus:ring-blue-400 text-sm"
          />
        </div>

        <div className="w-full mb-6">
          <input
            name="password"
            placeholder="Password"
            type="password"
            required
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 outline-none rounded-lg focus:ring-2 focus:ring-blue-400 text-sm"
          />
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold p-3 rounded-lg cursor-pointer text-sm shadow-sm">
          Login
        </button>
        
        <p className="mt-4 text-sm text-gray-500">
          Don't have an account?{" "}
          <button 
            type="button"
            onClick={() => navigate("/")}
            className="text-blue-600 hover:underline font-medium cursor-pointer"
          >
            Register
          </button>
        </p>
      </form>
    </div>
  );
};

export default Login;
