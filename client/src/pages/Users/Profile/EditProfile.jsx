import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


function EditProfile() {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    if (!user) return <p>Loading...</p>;

    const [colleges, setColleges] = useState([]);  // Sabhi college names
    const [selectedCollege, setSelectedCollege] = useState(""); // User ka selected college

    const [bio, setBio] = useState(user.bio || "");
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const Backend_url = import.meta.env.VITE_BACKEND_URL;

    useEffect(() => {
        const fetchColleges = async () => {
            try {
                const response = await fetch(`${Backend_url}/api/colleges`, {
                    method: 'GET',
                    headers: {
                        "x-api-source": "campusmitra-client",
                        "Content-Type": "application/json"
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
    





    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];

        if (selectedFile && !allowedTypes.includes(selectedFile.type)) {
            alert("Only JPG, JPEG, and PNG files are allowed.");
            return;
        }
        setFile(selectedFile);
    };

    const handleUpdate = async () => {
        setLoading(true);
        const formData = new FormData();
        formData.append("bio", bio);
        if (file) formData.append("profileImage", file);

        try {
            const response = await fetch(`${Backend_url}/api/profile/update/${user._id}`, {
                method: "PATCH",
                body: formData,
                headers: {
                    Authorization: `Bearer ${user.token}`,
                    "x-api-source": "campusmitra-client"
                },
            });

            const text = await response.text();
            console.log("Raw response:", text);

            if (!text) {
                alert("No response from server!");
                return;
            }

            const data = JSON.parse(text);
            alert(data.message);
            navigate("/");
        } catch (error) {
            console.error("Error:", error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };


console.log("selected college:",selectedCollege);
    return (
        <div className="p-6 bg-gray-900 text-white rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>

            <div className="flex items-center space-x-4">
                <img
                    src={file ? URL.createObjectURL(file) : user.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover"
                />
                <input type="file" onChange={handleFileChange} className="text-gray-400" />
            </div>

            <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Update your bio..."
                className="w-full p-2 mt-4 bg-gray-800 text-white rounded-lg"
            />

            {/* College Selection Dropdown */}
            <select
                value={selectedCollege}
                onChange={(e) => setSelectedCollege(e.target.value)}
                className="w-full p-2 mt-4 bg-gray-800 text-white rounded-lg"
            >
                <option value="">Select your college</option>
                {colleges.length > 0 ? (
                    colleges.map((college, index) => (
                        <option key={index} value={college}>{college}</option>
                    ))
                ) : (
                    <option disabled>Loading...</option>
                )}
            </select>


            <button
                onClick={handleUpdate}
                className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg"
                disabled={loading}
            >
                {loading ? "Updating..." : "Save Changes"}
            </button>
        </div>
    );
}

export default EditProfile;
