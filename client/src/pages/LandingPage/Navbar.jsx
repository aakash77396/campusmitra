import { motion } from "framer-motion";
import { FiUser, FiUserPlus } from "react-icons/fi";
import { useState } from "react";
import Login from "./../../components/login/Login";
import { Link } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { setUser, logout } from "./../../store/slices/authSlice";
import { toggleTheme } from "./../../store/slices/themeSlice";
import { BsSun, BsMoon } from "react-icons/bs";

export default function LandingPageNavbar({ handleLogin }) {
    const dispatch = useDispatch();
    const { user, token } = useSelector((state) => state.auth);
    const theme = useSelector((state) => state.theme.theme);

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const handleLogout = () => {
        dispatch(logout());
    };
    return (
        <>
            <nav className="fixed top-0 w-full z-50 transition-colors duration-300 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-auto py-4">
                        <Link to="/">
                            <motion.div
                                className="flex items-center space-x-2"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <motion.img
                                    src="https://res.cloudinary.com/dtliniqaw/image/upload/v1745033401/campusmitra/yvud0w582erq4zrcinwj.jpg"
                                    alt="logo"
                                    className="w-11 h-11 rounded-full"
                                    whileHover={{ scale: 1.1, rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                />

                                <span className="text-xl font-bold text-white">
                                    Campus
                                    <span className="bg-gradient-to-r from-purple-600 to-purple-500 bg-clip-text text-transparent">
                                        Mitra
                                    </span>
                                </span>
                            </motion.div>
                        </Link>
                        <div className="hidden md:flex items-center space-x-8">
                            {/* <Login handleLogin={handleLogin} /> */}

                            <button
                                onClick={() => dispatch(toggleTheme())}
                                className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 transition duration-300"
                            >
                                {theme === "light" ? (
                                    <BsMoon className="text-gray-900 dark:text-gray-100 text-2xl" />
                                ) : (
                                    <BsSun className="text-yellow-500 text-2xl" />
                                )}
                            </button>

                            {user ? (
                                <>
                                    <p>Name: {user.name}</p>
                                    <p>Email: {user.email}</p>
                                    <p>Role: {user.role}</p>
                                    <button onClick={handleLogout}>
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="inline-flex items-center text-white px-3 py-2 border border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
                                    >
                                        <FiUser className="mr-1" /> Login
                                    </Link>

                                    <Link
                                        to="/signup"
                                        className="inline-flex items-center text-white px-3 py-2 bg-purple-600 border border-transparent rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors shadow-lg shadow-purple-600/20"
                                    >
                                        <FiUserPlus className="mr-1" /> Sign Up
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile menu  */}
                        <div className="md:hidden flex items-center space-x-4">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-gray-600 dark:text-gray-300"
                            >
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d={
                                            isMenuOpen
                                                ? "M6 18L18 6M6 6l12 12"
                                                : "M4 6h16M4 12h16M4 18h16"
                                        }
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                {isMenuOpen && (
                    <motion.div
                        className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="px-4 pt-2 pb-3 space-y-2">
                            {user ? (
                                <>
                                    <p>Name: {user.name}</p>
                                    <p>Email: {user.email}</p>
                                    <button>Logout</button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className=" w-full  flex justify-center items-center text-white px-3 py-2 border border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
                                    >
                                        <FiUser className="mr-1" /> Login
                                    </Link>
                                    <Link
                                        to="/signup"
                                        className=" w-full flex justify-center items-center text-white px-3 py-2 bg-purple-600 border border-transparent rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors shadow-lg shadow-purple-600/20"
                                    >
                                        <FiUserPlus className="mr-1" /> Sign Up
                                    </Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </nav>
        </>
    );
}
