import { useState } from "react";
import axios from "axios";
import "./Login.css";
import {useNavigate} from 'react-router-dom';
export default function Login() {
  const navigate=useNavigate("");
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/olx/login", formData);
      localStorage.setItem("token", res.data.token);
      alert("Login Successful");
      navigate('/dashboard');

    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Welcome Back</h2>
      <input name="email" type="email" placeholder="Email" onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      <button type="submit" className="login-btn">Login</button>
    </form>
  );
}
