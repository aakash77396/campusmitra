import React from "react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import OnlineStatusIndicator from "../OnlineStatusIndicator/OnlineStatusIndicator";

function PostHeader({ user, post }) {
    // ✅ Correct destructuring

    const serverUrl = import.meta.env.VITE_BACKEND_URL;


    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, []);

    // const id = user.userId;

    return (
        <div className="flex justify-between items-center p-2 w-full bg-white">
            {/* Profile Picture with Icon */}
            <Link to="/userprofile" state={{ user }} className="relative">
                <img
                    src={
                        user?.profilePicture ||
                        "https://res.cloudinary.com/dpzggvd6q/image/upload/v1738942263/cwstyg4elyshanleoioo.webp"
                    }
                    alt="Profile"
                    className="w-12 h-12 rounded-full border-4 border-transparent bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"
                />
                <OnlineStatusIndicator userId={user?.userId} />
            </Link>

            {/* College Name with Proper Truncation */}
            <div className="flex-1 min-w-0 ml-3 overflow-hidden">
                <p className="text-blue-600 font-semibold flex items-center whitespace-nowrap overflow-hidden text-ellipsis">
                    🎓 RashtraKavi Ramdhari Singh Dinker College of Engineering
                </p>
                <p className="text-gray-700 flex items-center whitespace-nowrap overflow-hidden text-ellipsis">
                    👤 {user?.name || "Campus Mitra"}
                </p>
            </div>
        </div>
    );
}

export default PostHeader;
