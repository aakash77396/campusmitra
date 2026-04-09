import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

// Ensure only one socket connection
const socket = io("http://localhost:5001", { autoConnect: true });

const OnlineStatusIndicator = ({ userId }) => {
    const [isOnline, setIsOnline] = useState(false);

    useEffect(() => {
        socket.emit("user-online", userId);

        return () => {
            socket.disconnect();
        };
    }, [userId]);

    return (
        <span
            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                isOnline ? "bg-green-500" : "bg-gray-400"
            }`}
        ></span>
    );
};

export default OnlineStatusIndicator;
