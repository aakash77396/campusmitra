import React, { useEffect, useState } from "react";
import axios from "axios";
const Backend_url = import.meta.env.VITE_BACKEND_URL;

const CollegesNoticeHub = () => {
    const [notices, setNotices] = useState([]);

    useEffect(() => {
        const fetchNotices = async () => {
            try {
                const response = await axios.get(`${Backend_url}/api/notices`, {
                    headers: {
                        "x-api-source": "campusmitra-client"
                    }
                });
                console.log("Fetched notices:", response.data);

                if (response.data && typeof response.data === "object" && Array.isArray(response.data.response)) {
                    // Sort by date first, then by _id to ensure latest posts appear first
                    const sortedNotices = response.data.response.sort((a, b) => {
                        // Convert date (DD-MM-YYYY → YYYY-MM-DD) for proper sorting
                        const dateA = new Date(a.date.split("-").reverse().join("-"));
                        const dateB = new Date(b.date.split("-").reverse().join("-"));

                        if (dateB - dateA !== 0) {
                            return dateB - dateA; // Sort by date first
                        }

                        return b._id.localeCompare(a._id); // Sort by ID (latest first if same date)
                    });

                    setNotices(sortedNotices);
                } else {
                    console.error("Invalid response format:", response.data);
                    setNotices([]);
                }
            } catch (error) {
                console.error("Error fetching notices:", error);
                setNotices([]);
            }
        };

        fetchNotices();
    }, []);

    return (
        <div className="max-w-4xl mx-auto p-6 text-gray-200">
            <h1 className="text-4xl font-extrabold mb-6 text-center text-purple-500 drop-shadow-lg">📢 Colleges Notice Hub</h1>

            <div className="space-y-6">
                {notices.length > 0 ? (
                    notices.map((notice, index) => (
                        <div key={index} className="bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-xl shadow-lg border border-purple-500 hover:scale-105 transition-transform">
                            <h2 className="text-2xl font-bold text-purple-300 mb-2">{notice.title}</h2>
                            <p className="text-gray-300 text-lg italic">{notice.description}</p>
                            <span className="block mt-2 text-gray-400 text-sm">📅 {notice.date}</span>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-400 text-center text-lg">🚀 No notices available</p>
                )}
            </div>
        </div>
    );
};

export default CollegesNoticeHub;
