import { BsBell } from "react-icons/bs";
import { BiMessageSquareDetail } from "react-icons/bi";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "./../../../store/slices/authSlice";
import { useState, useEffect } from "react";
import RightSideMenu from "../../../components/menuBar/RightSideMenu";
import { Menu } from "lucide-react";
import { BiLogOut } from "react-icons/bi";


export default function Navbar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 1024);
        };

        window.addEventListener("resize", handleResize);

        // Cleanup
        return () => window.removeEventListener("resize", handleResize);
    }, []);


    return isMobile ? (
        <nav className=" relative top-0 max-w-[100%] mx-auto bg-gray-900/95 backdrop-blur-md border-b border-gray-800 z-999">
            <div className="max-w-[100%] mx-auto px-4 h-16 flex items-center justify-between">
                <motion.div
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <img
                        src="https://res.cloudinary.com/dtliniqaw/image/upload/v1745033401/campusmitra/yvud0w582erq4zrcinwj.jpg" // yahaan apne logo ka path daalo
                        alt="Logo"
                        className="w-10 h-10 rounded-full object-cover transition-transform duration-500 hover:rotate-[360deg]" // size adjust kar sakte ho
                    />
                    <h1 className="text-2xl font-bold text-white">
                        Campus<span className="text-purple-400">Mitra</span>
                    </h1>
                </motion.div>

                <div className="flex items-center space-x-4">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-white p-2"
                    >
                        <BsBell className="text-xl" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-white p-2"
                    >
                        <BiMessageSquareDetail className="text-xl" />
                    </motion.button>

                    {/* <motion.button
                        onClick={handleLogout}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-red-500 p-2"
                    >
                        <BiLogOut className="text-xl rotate-180" />
                    </motion.button> */}

                    {/* MENU BUTTON */}
                    <motion.button
                        onClick={() => setIsOpen(true)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-white p-2"
                    >
                        <Menu size={24} />
                    </motion.button>
                </div>
            </div>

            {/* RightSideMenu Component */}
            <RightSideMenu isOpen={isOpen} setIsOpen={setIsOpen} />
        </nav>
    ) : (
        <nav className=" relative top-0 max-w-[650px] mx-auto bg-gray-900/95 backdrop-blur-md border-b border-gray-800 z-999">
            <div className="max-w-[650px] mx-auto px-4 h-16 flex items-center justify-between">
                <motion.div
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <img
                        src="https://res.cloudinary.com/dtliniqaw/image/upload/v1745033401/campusmitra/yvud0w582erq4zrcinwj.jpg" // yahaan apne logo ka path daalo
                        alt="Logo"
                        className="w-10 h-10 rounded-full object-cover transition-transform duration-500 hover:rotate-[360deg]" // size adjust kar sakte ho
                    />
                    <h1 className="text-2xl font-bold text-white">
                        Campus<span className="text-purple-400">Mitra</span>
                    </h1>
                </motion.div>


                <div className="flex items-center space-x-4">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-white p-2"
                    >
                        <BsBell className="text-xl" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-white p-2"
                    >
                        <BiMessageSquareDetail className="text-xl" />
                    </motion.button>

                    {/* <motion.button
                        onClick={handleLogout}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-red-500 p-2"
                    >
                        <BiLogOut className="text-xl rotate-180" />
                    </motion.button> */}

                    {/* MENU BUTTON */}
                    <motion.button
                        onClick={() => setIsOpen(true)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-white p-2"
                    >
                        <Menu size={24} />
                    </motion.button>
                </div>
            </div>

            {/* RightSideMenu Component */}
            <RightSideMenu isOpen={isOpen} setIsOpen={setIsOpen} />
        </nav>
    );
};
