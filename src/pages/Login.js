import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../lib/authApi";
import "../styles/Login.css";

export default function Login(){
    const nav = useNavigate();
    const [form, setForm]= useState({email:"", password:""});
    const [error, setError]= useState("");
    const [loading, setLoading]= useState(false);

    function onChange(e){
        setForm((f)=>({...f, [e.target.name]: e.target.value}));
    }

    async function onSubmit(e){
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const user = await loginUser(form);
            localStorage.setItem("user", JSON.stringify(user));
            nav("/home");
            alert(" Login successful!");

        }
        catch (err)
        {
            setError(err.message || "login failed");
        }
        finally {
            setLoading(false);
        }
    }
    return (
    <div className="form-wrap">
      <h2>Login</h2>
      <form onSubmit={onSubmit} className="form">
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={onChange} required />
        <button disabled={loading} type="submit">{loading ? "Checking..." : "Login"}</button>
      </form>

      {error && <p className="error">{error}</p>}

      <p className="switch">
        New here? <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );



}