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
      alert("User not found. Please register");
      navigate("/");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 flex flex-col justify-center items-center   rounded-2xl shadow w-[40%]"
      >
        <h2 className="text-3xl font-bold mb-4">Login</h2>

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

        <button className="w-full bg-green-600 cursor-pointer text-white p-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
