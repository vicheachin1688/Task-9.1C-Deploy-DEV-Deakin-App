import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Home.css";

export default function Home() {
  const nav = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    const query = e.target.search.value.trim();
    if (query) {
      alert(" You searched for: " + query);
    }
  }

  function handleLogout(){
    localStorage.removeItem("user");
    nav("/login");

  }

  return (
    <div>
    
      <header className="navbar">
        <div className="logo">DEV@Deakin</div>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            name="search"
            placeholder="Search..."
            className="search-input"
          />
        </form>

        <nav className="nav-links">
          <Link to="/post">Post</Link>
          <Link to="/login">Login</Link>
          <button type="button" className="signout-link" onClick={handleLogout}>Sign Out</button>
        </nav>
      </header>

      
    </div>
  );
}

