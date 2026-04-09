import React, { useState } from "react";
import { FaArrowRight, FaHome } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { IoMdTrendingUp, IoMdHelpCircleOutline } from "react-icons/io";
import { MdLeaderboard } from "react-icons/md";
import { RiVerifiedBadgeLine } from "react-icons/ri";
import { SiGnuprivacyguard } from "react-icons/si";
import { HiOutlineLogout } from "react-icons/hi";

function MenuBar() {
    const navigate = useNavigate(); // Hook to navigate after logout
    const userData = JSON.parse(localStorage.getItem("user"));
    const [user, setUser] = useState(userData);

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem("user"); // Remove user data from localStorage
        navigate("/"); // Redirect user to the home page
        window.location.reload(); // Refresh the page immediately
    };

    return (
        <div>
            <ul className="list-none bg-slate-900 text-left p-2 min-h-screen max-w-md mx-auto ">
                <Link to="/">
                    <div className="flex p-3 m-3 pt-5 text-slate-200 relative justify-between max-w-md bg-slate-800 text-lg hover:bg-slate-700 ">
                        <FaHome className="block" />
                        <FaArrowRight className="block" />
                    </div>
                </Link>
                <li className="hover:cursor-pointer p-3 font-nunito m-3 bg-slate-800 text-slate-200 hover:bg-slate-700 flex ">
                    <IoMdTrendingUp className="mx-2 my-auto" />
                    Trending
                </li>
                <li className="hover:cursor-pointer p-3 font-nunito m-3 bg-slate-800 text-slate-200 hover:bg-slate-700 flex ">
                    <MdLeaderboard className="mx-2 my-auto" />
                    Leader Board
                </li>
                <li className="hover:cursor-pointer p-3 font-nunito m-3 bg-slate-800 text-slate-200 hover:bg-slate-700 flex ">
                    <IoMdHelpCircleOutline className="mx-2 my-auto" />
                    Help Centre
                </li>
                <li className="hover:cursor-pointer p-3 font-nunito m-3 bg-slate-800 text-slate-200 hover:bg-slate-700 flex ">
                    <RiVerifiedBadgeLine className="mx-2 my-auto" />
                    Verified
                </li>
                <li className="hover:cursor-pointer p-3 font-nunito m-3 bg-slate-800 text-slate-200 hover:bg-slate-700 flex ">
                    <SiGnuprivacyguard className="mx-2 my-auto" />
                    Terms & Conditions
                </li>
                <li
                    onClick={handleLogout} // Add the onClick function for logout
                    className="hover:cursor-pointer p-3 font-nunito m-3 bg-red-700 text-white hover:bg-red-600 flex"
                >
                    <HiOutlineLogout className="mx-2 my-auto" />
                    Log out
                </li>
            </ul>
        </div>
    );
}

export default MenuBar;
