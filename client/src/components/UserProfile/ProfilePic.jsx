import React, { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import axios from "axios";
import { h1 } from "framer-motion/client";

const serverUrl = import.meta.env.VITE_BACKEND_URL;

function UploadImage({ sub }) {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [message, setMessage] = useState("");
    const [showUpload, setShowUpload] = useState(false); // 🔹 Toggle state

    // 🔹 Function to toggle upload UI
    const toggleUploadUI = () => {
        setShowUpload((prev) => !prev);
        setMessage(""); // Clear message on open/close
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const handleUpload = async () => {
        if (!file) return alert("Please select a file");

        const formData = new FormData();
        formData.append("image", file);

        try {
            const response = await axios.post(
                `${serverUrl}/api/upload/${sub}`,
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data",
                        "x-api-source": "campusmitra-client",
                     },
                }
            );

            setMessage(response.data.message);
            setFile(null);
            setPreview(null);
        } catch (error) {
            setMessage("Upload failed");
            console.error("Upload error:", error);
        }
    };

    return <h1>hi</h1>;
}

export default UploadImage;
