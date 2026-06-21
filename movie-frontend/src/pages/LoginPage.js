import React, { useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate, Link } from "react-router-dom";

function LoginPage() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        if (!email || !password) {
            alert("Please enter email and password");
            return;
        }

        try {

            const response = await api.post(
                "/api/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data)
            );

            alert(
                `Welcome ${response.data.username}`
            );

            window.location.href = "/";

        } catch (error) {

            console.log(error);

            alert(
                "Invalid Email or Password"
            );
        }
    };

    return (

        <div className="container mt-5">

            <h2>Login</h2>

            <input
                type="email"
                className="form-control mb-3"
                placeholder="Email"
                value={email}
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />

            <input
                type="password"
                className="form-control mb-3"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <button
                className="btn btn-primary"
                onClick={login}
            >
                Login
            </button>

            <p className="mt-3">
                Don't have an account?
                <Link
                    to="/register"
                    className="ms-2"
                >
                    Register
                </Link>
            </p>

        </div>
    );
}

export default LoginPage;