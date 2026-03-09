import React, { useState } from "react";

const Login = () => {

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setLoginData({
            // ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = () => {
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (
            storedUser &&
            storedUser.email === loginData.email &&
            storedUser.password === loginData.password
        ) {
            alert("Login Successful ");
        } else {
            alert("Invalid Email or Password ");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-orange-400 via-purple-500 to-indigo-600">
            <div className="bg-black w-[400px] p-6 rounded-xl shadow-lg text-white">

                <h2 className="text-2xl font-semibold text-center mb-5">
                    Login
                </h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    className="w-full mb-3 p-2 border rounded text-white"
                /><input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    className="w-full mb-4 p-2 border rounded text-white"
                />

                <button
                    onClick={handleLogin}
                    className="w-full py-2 rounded-full text-white bg-gradient-to-r from-purple-500 to-pink-500">
                    Login
                </button>

            </div>
        </div>
    );
};

export default Login;
