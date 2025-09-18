import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUpUser } from "../lib/authApi";
import "../styles/Signup.css"

export default function Signup(){
    const nav = useNavigate();
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
         email: "",
         password: "",
         conform: "",
        });
        const [error, setError] = useState("");
        const [loading, setLoading] = useState(false);

        function onChange(e){
            setForm((f) =>({...f, [e.target.name]: e.target.value}));
        }

        async function onSubmit(e){
            e.preventDefault();
            setError("");
            if(form.password !== form.confirm){
                setError("Passwords do not match");
                return;
            }
            
            setLoading(true);
            try {
                await signUpUser({
                    firstName: form.firstName,
                    lastName: form.lastName,
                    email: form.email,
                    password: form.password,
                });
                nav("/login");
            }
            catch (err) {
                setError(err.message || "sign up failed");
            }
            finally{
                setLoading(false);
            }
        }

        return(
            <div className="form-wrap">
                <h2>Create Account</h2>
                <form onSubmit={onSubmit} className="form" >
                    <input name="firstName" placeholder="First name*" value={ form.firstName} onChange={onChange} required/>
                    <input name="lastName" placeholder="Last name" value={form.lastName} onChange={onChange} />
                    <input type="email" name="email" placeholder="Email*" value={form.email} onChange={onChange} required />
                    <input type="password" name="password" placeholder="Password*" value={form.password} onChange={onChange} required />
                    <input type="password" name="confirm" placeholder="Confirm password*" value={form.confirm} onChange={onChange} required />
                    <button disabled={loading} type="submit">{loading ? "Creating..." : "Create"}</button>
                </form>
                {error && <p className="error">{error}</p>}
                <p className="switch"> already have an account? <Link to="/login">Log in</Link></p>
            </div>
        );
        
}