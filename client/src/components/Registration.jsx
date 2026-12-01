import React from "react";
import './components.css'
import { useNavigate } from "react-router-dom";


function Register(){
    const navigate=useNavigate();
    const handleSubmit=(e)=>{
        e.preventDefault();
        navigate("/home");
    }
    return(
        <div className="container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Registration Form</h2>

        <label>Full Name</label>
        <input type="text" placeholder="Enter Full Name" />

        <label>Email</label>
        <input type="email" placeholder="Enter Email" />

        <label>Mobile Number</label>
        <input type="tel" placeholder="Enter Mobile Number" />


        <label>Password</label>
        <input type="password" placeholder="Enter Password" />

        <label>Confirm Password</label>
        <input type="password" placeholder="Confirm Password" />

        <button type="submit">Register</button>
      </form>
    </div>
    )
}
export default Register;