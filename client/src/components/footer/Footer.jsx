import React, { useContext, useState } from "react";
import { MdHomeFilled } from "react-icons/md";
import { PiVideoDuotone } from "react-icons/pi";
import { BsSignpostSplitFill } from "react-icons/bs";
import { GiOldMicrophone } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import SelectOptions from "../SelectOptions/SelectOptions"; // Import the SelectOptions component
import { Link } from "react-router-dom";
import { UserContext } from "../../UserContext";

function Footer() {
    const { user } = useContext(UserContext);
    const [showOptions, setShowOptions] = useState(false);

    return (
        <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 max-w-md w-full bg-slate-900 shadow-lg p-2">
            {/* Conditionally render SelectOptions above the footer */}
            {showOptions && <SelectOptions />}

            <div className="flex p-2 justify-around font-medium text-2xl text-slate-400">
                <Link to="/">
                    <MdHomeFilled className="hover:text-slate-50 cursor-pointer" />
                </Link>
                <Link to="/posts">
                    <PiVideoDuotone className="hover:text-slate-50 cursor-pointer" />
                </Link>

                {/* Toggle SelectOptions on click */}
                <BsSignpostSplitFill
                    className="hover:text-slate-50 cursor-pointer"
                    onClick={() => setShowOptions((prev) => !prev)}
                />

                <GiOldMicrophone className="hover:text-slate-50 cursor-pointer" />

                <Link to="/profile">
                    <div>
                        {user?.picture ? (
                            <img
                                className="w-8 h-8 mx-auto my-auto rounded-full cursor-pointer"
                                src={user?.picture}
                                alt="User Profile"
                            />
                        ) : (
                            <CgProfile className="w-7 h-7 mx-auto my-auto text-gray-500 hover:text-slate-50 cursor-pointer" />
                        )}
                    </div>
                </Link>
            </div>
        </div>
    );
}

export default Footer;
