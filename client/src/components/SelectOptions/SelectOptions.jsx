import React from "react";
import { Link } from "react-router-dom";

function SelectOptions() {
    return (
        <div className="absolute bottom-14 left-1/2 transform -translate-x-1/2 max-w-md w-full bg-white shadow-lg rounded-lg p-2">
            <div className="text-center">
                <Link to="/live">
                    <div className="w-64 p-2 m-2 mx-auto bg-cyan-400 text-slate-900 rounded-md cursor-pointer">
                        LIVE
                    </div>
                </Link>
                <Link to="/post">
                    <div className="w-64 p-2 m-2 mx-auto bg-orange-400 hover:bg-purple-500 rounded-md cursor-pointer">
                        PHOTO
                    </div>
                </Link>
                <Link to="/reels">
                    <div className="w-64 p-2 m-2 mx-auto bg-orange-400 hover:bg-purple-500 rounded-md cursor-pointer">
                        VIDEO
                    </div>
                </Link>
            </div>
        </div>
    );
}

export default SelectOptions;
