import React, { useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate, Link } from "react-router-dom";

function RegisterPage() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const register = async () => {

        try {

            await api.post("/api/auth/register", {
                username,
                email,
                password
            });

            alert("Registration Successful");

            navigate("/login");

        } catch (error) {

            alert("Registration Failed");
        }
    };

    return (
        <div className="container mt-5">

            <h2>Register</h2>

            <input
                className="form-control mb-3"
                placeholder="Username"
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                className="form-control mb-3"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                className="form-control mb-3"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                className="btn btn-success"
                onClick={register}
            >
                Register
            </button>

            <p className="mt-3">
                Already have an account?
                <Link to="/login"> Login</Link>
            </p>

        </div>
    );
}

export default RegisterPage;