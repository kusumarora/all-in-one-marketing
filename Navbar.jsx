import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { read, remove } from "../utils/localStorage";

export default function Navbar() {
    const cart = read("cart", []);
    const user = read("loggedInUser", null);
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const logout = () => {
        remove("loggedInUser");
        navigate("/");
    };

    // ✅ Determine display name safely
    const displayName =
        user && (user.name || user.email?.split("@")[0] || "User");

    return (
        <nav className="header-bar">
            <Link
                to="/"
                className="text-white text-decoration-none fw-bold fs-5"
            >
                ALL-IN-ONE <span className="brand-badge">MARKETING</span>
            </Link>

            <div
                style={{
                    marginLeft: "auto",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    position: "relative",
                }}
            >
                {/* Dropdown */}
                <div style={{ position: "relative" }}>
                    <button
                        className="btn btn-light"
                        onClick={() => setOpen(!open)}
                    >
                        Categories ⬇
                    </button>

                    {open && (
                        <ul
                            className="dropdown-menu show"
                            style={{
                                display: "block",
                                position: "absolute",
                                top: "100%",
                                right: 0,
                                zIndex: 1000,
                            }}
                        >
                            <li>
                                <Link
                                    className="dropdown-item"
                                    to="/category/beauty"
                                    onClick={() => setOpen(false)}
                                >
                                    Beauty
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="dropdown-item"
                                    to="/category/electronics"
                                    onClick={() => setOpen(false)}
                                >
                                    Electronics
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="dropdown-item"
                                    to="/category/fragrances"
                                    onClick={() => setOpen(false)}
                                >
                                    Fragrances
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="dropdown-item"
                                    to="/category/home-decoration"
                                    onClick={() => setOpen(false)}
                                >
                                    Home-Decoration
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="dropdown-item"
                                    to="/category/groceries"
                                    onClick={() => setOpen(false)}
                                >
                                    Groceries
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="dropdown-item"
                                    to="/category/furniture"
                                    onClick={() => setOpen(false)}
                                >
                                    Furniture
                                </Link>
                            </li>
                        </ul>
                    )}
                </div>

                {/* Cart Button */}
                <button
                    className="btn btn-outline-light position-relative"
                    onClick={() => navigate("/cart")}
                >
                    Cart{" "}
                    <span className="badge bg-warning text-dark ms-2">
                        {cart.length}
                    </span>
                </button>

                {/* ✅ User Greeting */}
                {user ? (
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <div className="text-white small">Hi, {displayName}</div>
                        <button
                            className="btn btn-sm btn-light"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="btn btn-light">
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
}
