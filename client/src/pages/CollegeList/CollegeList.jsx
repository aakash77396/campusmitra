import React from 'react'
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Backend_url = import.meta.env.VITE_BACKEND_URL;

function CollegeList() {

    const [colleges, setColleges] = useState([]);  // Sabhi college names

    useEffect(() => {
        const fetchColleges = async () => {
            try {
                const response = await fetch(`${Backend_url}/api/colleges`, {
                    headers: {
                        "x-api-source": "campusmitra-client"
                    }
                });
                const data = await response.json();
                console.log("Fetched Colleges:", data); // Debugging ke liye

                if (data.success && Array.isArray(data.colleges)) {
                    setColleges(data.colleges.map(college => college.name)); // ✅ Extract `name` only
                } else {
                    setColleges([]); // Default empty array
                }
            } catch (error) {
                console.error("Error fetching colleges:", error);
                setColleges([]); // Prevent crash
            }
        };

        fetchColleges();
    }, []);

    console.log("coggesgs list:", colleges);

    return (
        <div className="p-6 max-w-3xl mx-auto text-gray-200">
            <h1 className="text-2xl font-bold mb-4">Select Your College</h1>
            <ul className="space-y-2">
                {colleges.length > 0 ? (
                    colleges.map((college, index) => (
                        <li key={index} className="p-2 border-b">
                            <Link
                                to={`/college/${college.toLowerCase().replace(/\s+/g, "")}`} // Convert to lowercase & remove spaces
                                className="text-purple-500 hover:underline"
                            >
                                {college}
                            </Link>
                        </li>
                    ))
                ) : (
                    <p>Loading...</p>
                )}
            </ul>
        </div>
    )
}

export default CollegeList
