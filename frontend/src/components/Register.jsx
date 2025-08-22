import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import './style.css'

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Register Data:", form);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", form);
      setMessage("✅ Registration successful! You can now login.");
      console.log("Backend Response:", res.data);
    } catch (error) {
      if (error.response) {
        setMessage(`❌ ${error.response.data.message}`);
      } else {
        setMessage("⚠️ Server error. Please try again later.");
      }
    }
  };

  return (
    <div className="container">
      <h2 className="auth-title">Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="auth-inpute"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="auth-inpute"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="auth-inpute"
          required
        />
        <button type="submit" className="auth-btn">Register</button>
      </form>
  
      {message && <p className="auth-message">{message}</p>}
  
      <p className="auth-link">
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
  );
}

export default Register;
