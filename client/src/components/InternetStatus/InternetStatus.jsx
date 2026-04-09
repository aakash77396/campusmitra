import React, { useState, useEffect } from "react";

const InternetStatus = () => {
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

    return (
        !isOnline && (
            <div className="fixed top-0 left-0 w-full bg-red-600 text-white text-center z-10 py-2 font-semibold">
                ⚠️ No Internet Connection
            </div>
        )
    );
};

export default InternetStatus;
