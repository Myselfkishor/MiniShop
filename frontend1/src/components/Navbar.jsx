
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
    const { isLoggedIn, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">

                <Link className="navbar-brand" to="/">
                    MiniShop
                </Link>

                <div className="d-flex gap-3 align-items-center">

                    <Link className="nav-link text-white" to="/">
                        Home
                    </Link>

                    {isLoggedIn && (
                        <>
                            <Link className="nav-link text-white" to="/cart">
                                Cart
                            </Link>

                            <Link className="nav-link text-white" to="/orders">
                                My Orders
                            </Link>
                        </>
                    )}

                    {isLoggedIn ? (
                        <button
                            className="btn btn-danger"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link className="btn btn-outline-light" to="/login">
                                Login
                            </Link>

                            <Link className="btn btn-primary" to="/register">
                                Register
                            </Link>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
