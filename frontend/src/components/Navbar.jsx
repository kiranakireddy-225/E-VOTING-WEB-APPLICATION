import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">E-Voting System</h1>
      <div className="space-x-4">
        <Link className="hover:underline" to="/">Home</Link>
        <Link className="hover:underline" to="/dashboard">Dashboard</Link>
        <Link className="hover:underline" to="/results">Results</Link>
        <Link className="hover:underline" to="/login">Login</Link>
        <Link className="hover:underline" to="/register">Register</Link>
      </div>
    </nav>
  );
}
