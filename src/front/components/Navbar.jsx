import React from "react";
import { useNavigate } from "react-router-dom"; 

export const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token'); 
    const handleLogout = () => {
        localStorage.removeItem('token'); 
        navigate("/login"); 
    };

    return (
        <nav className="navbar navbar-light bg-light">
            <div className="container">
                <a className="navbar-brand mb-0 h1" href="/">
                    JWT Project
                </a>

                <div className="ml-auto d-flex gap-2">
                    
                    {token ? (
                        <button 
                            className="btn btn-danger"
                            onClick={handleLogout}
                        >
                            Log Out
                        </button>
                    ) : (
                        <>
                            <button 
                                className="btn btn-outline-primary"
                                onClick={() => navigate("/register")}
                            >
                                Sign Up
                            </button>

                            <button 
                                className="btn btn-success"
                                onClick={() => navigate("/login")}
                            >
                                Log In
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav >
    );
};