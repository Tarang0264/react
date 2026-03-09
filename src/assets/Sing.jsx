import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Sing = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = () => {
        localStorage.setItem("user", JSON.stringify(formData));
        alert("Signup Successful!");
        navigate("/login");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-orange-400 via-purple-500 to-indigo-600">
            <div className="bg-black w-[400px] p-6 rounded-xl shadow-lg text-white">

                <h2 className="text-2xl font-semibold text-center mb-5">
                    Sign Up
                </h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    className="w-full mb-3 p-2 border rounded text-white"
                />

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    className="w-full mb-3 p-2 border rounded text-white"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    className="w-full mb-4 p-2 border rounded text-white"
                />

                <button
                    onClick={handleSubmit}
                    className="w-full py-2 rounded-full text-white bg-gradient-to-r from-purple-500 to-pink-500">
                    Sign Up
                </button>

            </div>
        </div>
    );
};

export default Sing;