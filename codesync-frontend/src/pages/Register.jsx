import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthService from "../services/AuthService";

function Register() {

    const navigate = useNavigate();

    const [name,setName]=useState("");

    const [email,setEmail]=useState("");

    const [password,setPassword]=useState("");

    const register=async(e)=>{

        e.preventDefault();

        try{

            await AuthService.register({

                name,

                email,

                password

            });

            alert("Registration Successful");

            navigate("/login");

        }

        catch(e){

            alert("Registration Failed");

        }

    }

    return(

<div className="auth-container">

<div className="auth-card">

<h2>

Create Account 🚀

</h2>

<p>

Join CodeSync Today

</p>

<form onSubmit={register}>

<input

className="form-control mb-3"

placeholder="Full Name"

value={name}

onChange={(e)=>setName(e.target.value)}

/>

<input

type="email"

className="form-control mb-3"

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>

<input

type="password"

className="form-control mb-4"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>

<button

className="btn btn-success w-100"

>

Register

</button>

</form>

<div className="text-center mt-3">

<Link to="/login">

Already have an account?

</Link>

</div>

</div>

</div>

    );

}

export default Register;