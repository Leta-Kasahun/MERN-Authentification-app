import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate=useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  try {
    const res= await axios.post("http://localhost:3001/register", { name, email, password });
    if(res.data.success){
      navigate('/signIn');
    }
    else{
      alert('invalid email or password');
    }
    
  } catch (error) {
    alert(error.message);
  }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-400 via-blue-500 to-purple-600">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="relative">
            <input
              type="text"
              id="name"
              placeholder="Enter name"
              value={name}  
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                         outline-none text-gray-900 placeholder-gray-400 
                         focus:placeholder-transparent"
              required
            />
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              id="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                         outline-none text-gray-900 placeholder-gray-400 
                         focus:placeholder-transparent"
              required
            />
          </div>
          <div className="relative">
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                         outline-none text-gray-900 placeholder-gray-400 
                         focus:placeholder-transparent"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 
                       text-white font-bold py-3 rounded-xl shadow-lg 
                       transition duration-200"
          >
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          Already have an account?{" "}
          <Link
            to="/SignIn"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
