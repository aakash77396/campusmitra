import React from "react";
import MenuBar from "../menuBar/MenuBar";
import Notifications from "../notifications/Notifications";
import { IoMdMenu } from "react-icons/io";
// import { MdOutlinePersonSearch } from "react-icons/md";
import { LuBookHeart } from "react-icons/lu";
import { BsCoin } from "react-icons/bs";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div className="flex justify-between bg-slate-950 text-slate-200 max-w-md mx-auto p-1">
            <div className="flex p-2 max-w-fit">
                <Link className="my-auto" to="/menuBar">
                    <IoMdMenu className="mx-3 justify-center my-auto test-lg" />
                </Link>
                <h2 className="mx-3 justify-center my-auto font-nunito text-lg">
                    campus
                </h2>
                <div className="flex mx-3 justify-center my-auto relative text-xs">
                    <input
                        placeholder="search "
                        className="p-1 px-2 rounded-lg max-w-14 text-black"
                    />
                    {/* <MdOutlinePersonSearch className='absolute top-[30%] origin-[-30%] justify-end ' /> */}
                </div>
            </div>
            <div className="flex p-2">
                <Link className="my-auto" to="/Notifications">
                    <LuBookHeart className="mx-5 justify-center my-auto text-lg" />
                </Link>
                <BsCoin className="mx-5 justify-center my-auto text-lg" />
            </div>
        </div>
    );
}

export default Navbar;
