import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(form));

    alert("Registered Successfully");
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-10 flex flex-col justify-center items-center rounded-2xl shadow-md w-full max-w-md border border-gray-100"
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Register</h2>

        <div className="w-full mb-4">
          <input
            name="name"
            placeholder="Name"    
            required
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 outline-none rounded-lg focus:ring-2 focus:ring-blue-400 text-sm"
          />
        </div>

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
          Register
        </button>

        <p className="mt-4 text-sm text-gray-500">
          Already have an account?{" "}
          <button 
            type="button"
            onClick={() => navigate("/login")}
            className="text-blue-600 hover:underline font-medium cursor-pointer"
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
};

export default Register;