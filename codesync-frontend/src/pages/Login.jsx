import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthService from "../services/AuthService";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const login = async (e) => {

        e.preventDefault();

        try {

            const response = await AuthService.login({

                email,
                password

            });

            localStorage.setItem("token", response.data.token);

            localStorage.setItem("email", response.data.email);

            alert("Login Successful");

            navigate("/dashboard");

        }

        catch (e) {

            alert("Invalid Credentials");

        }

    };

    return (

        <div className="auth-container">

            <div className="auth-card">

                <h2>

                    Welcome Back 👋

                </h2>

                <p>

                    Login to continue coding

                </p>

                <form onSubmit={login}>

                    <input

                        type="email"

                        placeholder="Email"

                        className="form-control mb-3"

                        value={email}

                        onChange={(e)=>setEmail(e.target.value)}

                    />

                    <input

                        type="password"

                        placeholder="Password"

                        className="form-control mb-4"

                        value={password}

                        onChange={(e)=>setPassword(e.target.value)}

                    />

                    <button

                        className="btn btn-primary w-100"

                    >

                        Login

                    </button>

                </form>

                <div className="text-center mt-3">

                    <Link to="/register">

                        Create Account

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Login;