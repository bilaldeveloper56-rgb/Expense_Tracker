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
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow w-[40%] flex flex-col justify-center items-center"
      >
        <h2 className="text-3xl font-bold mb-4">Register</h2>

        <input
          name="name"
          placeholder="Name"    
          onChange={handleChange}
          className="w-full mb-3 p-2 border border-gray-500 outline-none rounded-lg focus:ring-2 focus:ring-blue-400"
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-3 p-2 border border-gray-500 outline-none rounded-lg focus:ring-2 focus:ring-blue-400"
        />

        <input
          name="password"
          placeholder="Password"
          type="password"
          onChange={handleChange}
          className="w-full mb-3 p-2 border border-gray-500 outline-none rounded-lg focus:ring-2 focus:ring-blue-400"
        />

        <button className="w-full bg-blue-600 cursor-pointer text-white p-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;