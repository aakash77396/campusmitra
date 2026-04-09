import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";

const UploadMedia = () => {
    const [mediaFiles, setMediaFiles] = useState([]);
    const [selectedMediaIndex, setSelectedMediaIndex] = useState(null);
    const [selectedFilter, setSelectedFilter] = useState("");
    const navigate = useNavigate();

    // Load previous uploads from localStorage when the component mounts
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        const currentUserId = user?.sub || "guest";

        const savedMedia =
            JSON.parse(localStorage.getItem(`posts_${currentUserId}`)) || [];
        // Don't display saved media in the preview box, they are only saved for post
    }, []);

    const handleFileChange = (event) => {
        const files = Array.from(event.target.files);
        const mediaUrls = files.map((file) => URL.createObjectURL(file));

        setMediaFiles((prev) => [...prev, ...mediaUrls]);
    };

    const handlePost = () => {
        if (mediaFiles.length > 0) {
            const user = JSON.parse(localStorage.getItem("user"));
            const currentUserId = user?.sub || "guest";
            const savedMedia =
                JSON.parse(localStorage.getItem(`posts_${currentUserId}`)) ||
                [];

            const newSavedMedia = [...savedMedia, ...mediaFiles];
            localStorage.setItem(
                `posts_${currentUserId}`,
                JSON.stringify(newSavedMedia)
            );

            setMediaFiles([]);
            alert("Media uploaded successfully!");
            navigate("/");
        } else {
            alert("No media to upload!");
        }
    };

    const handleMediaClick = (index) => {
        setSelectedMediaIndex(index);
    };

    const handleDelete = () => {
        const updatedFiles = mediaFiles.filter(
            (_, index) => index !== selectedMediaIndex
        );
        setMediaFiles(updatedFiles);
        setSelectedMediaIndex(null);
    };

    const handleNext = () => {
        if (selectedMediaIndex < mediaFiles.length - 1) {
            setSelectedMediaIndex(selectedMediaIndex + 1);
        }
    };

    const handlePrev = () => {
        if (selectedMediaIndex > 0) {
            setSelectedMediaIndex(selectedMediaIndex - 1);
        }
    };

    const handleFilterChange = (filter) => {
        setSelectedFilter(filter);
    };

    const saveFilteredVideo = () => {
        const selectedMedia = document.getElementById("filtered-media");
        if (selectedMedia) {
            html2canvas(selectedMedia).then((canvas) => {
                const imgData = canvas.toDataURL();
                const link = document.createElement("a");
                link.href = imgData;
                link.download = "filtered-video.png";
                link.click();
            });
        }
    };

    return (
        <div className="max-w-lg mx-auto p-4 bg-white shadow-lg rounded-xl mt-10">
            <h2 className="text-xl font-bold text-center mb-4">Upload Media</h2>

            {/* Show file input and upload section only when no media is selected */}
            {selectedMediaIndex === null && (
                <div>
                    <input
                        type="file"
                        accept="video/*"
                        multiple
                        onChange={handleFileChange}
                        className="w-full p-2 border rounded-md mb-3"
                    />

                    {/* Only show newly uploaded media in preview */}
                    {mediaFiles.length > 0 && selectedMediaIndex === null && (
                        <div className="grid grid-cols-3 gap-2 mt-2">
                            {mediaFiles.map((media, index) => (
                                <motion.div
                                    key={index}
                                    className="w-full h-24 cursor-pointer"
                                    whileHover={{ scale: 1.05 }}
                                    onClick={() => handleMediaClick(index)}
                                >
                                    <video
                                        className="w-full h-full object-cover rounded-md shadow-md"
                                        controls
                                    >
                                        <source src={media} type="video/mp4" />
                                    </video>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Full-Size Media Preview */}
            {selectedMediaIndex !== null && (
                <div className="flex flex-col items-center mt-4">
                    <h3 className="text-lg font-semibold mb-3">Full Video</h3>
                    <div className="relative">
                        <video
                            id="filtered-video"
                            src={mediaFiles[selectedMediaIndex]}
                            controls
                            className="w-full h-auto object-contain rounded-md shadow-md"
                            style={{
                                filter: selectedFilter,
                            }}
                        />
                    </div>

                    {/* Animated Filter Options */}
                    <motion.div
                        className="flex gap-2 mt-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.button
                            onClick={() =>
                                handleFilterChange("grayscale(100%)")
                            }
                            className="bg-gray-500 text-white py-1 px-4 rounded-md"
                            whileHover={{ scale: 1.1 }}
                        >
                            Grayscale
                        </motion.button>
                        <motion.button
                            onClick={() => handleFilterChange("sepia(100%)")}
                            className="bg-brown-500 text-white py-1 px-4 rounded-md"
                            whileHover={{ scale: 1.1 }}
                        >
                            Sepia
                        </motion.button>
                        <motion.button
                            onClick={() => handleFilterChange("blur(5px)")}
                            className="bg-blue-500 text-white py-1 px-4 rounded-md"
                            whileHover={{ scale: 1.1 }}
                        >
                            Blur
                        </motion.button>
                        <motion.button
                            onClick={() => handleFilterChange("invert(100%)")}
                            className="bg-purple-500 text-white py-1 px-4 rounded-md"
                            whileHover={{ scale: 1.1 }}
                        >
                            Invert
                        </motion.button>
                        <motion.button
                            onClick={() => handleFilterChange("none")}
                            className="bg-red-500 text-white py-1 px-4 rounded-md"
                            whileHover={{ scale: 1.1 }}
                        >
                            Reset
                        </motion.button>
                    </motion.div>

                    {/* Navigation Buttons with Animation */}
                    {mediaFiles.length > 1 && (
                        <motion.div
                            className="flex justify-between mt-4 w-full"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <motion.button
                                onClick={handlePrev}
                                className="bg-blue-500 text-white py-2 px-4 rounded-md"
                                whileTap={{ scale: 0.95 }}
                                disabled={selectedMediaIndex === 0}
                            >
                                Previous
                            </motion.button>
                            <motion.button
                                onClick={handleNext}
                                className="bg-blue-500 text-white py-2 px-4 rounded-md"
                                whileTap={{ scale: 0.95 }}
                                disabled={
                                    selectedMediaIndex === mediaFiles.length - 1
                                }
                            >
                                Next
                            </motion.button>
                        </motion.div>
                    )}

                    {/* Save and Delete Buttons */}
                    <motion.div
                        className="flex justify-between gap-4 mt-4 w-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Save Filtered Video Button on the Left */}
                        <motion.button
                            onClick={saveFilteredVideo}
                            className="bg-green-500 text-white py-2 px-4 rounded-md"
                            whileTap={{ scale: 0.95 }}
                        >
                            Save Filtered Video
                        </motion.button>

                        {/* Delete Button on the Right */}
                        <motion.button
                            onClick={handleDelete}
                            className="bg-red-500 text-white py-2 px-4 rounded-md"
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaTrashAlt />
                        </motion.button>
                    </motion.div>
                </div>
            )}

            {/* Post Button */}
            <motion.button
                onClick={handlePost}
                className="w-full py-2 mt-4 rounded-lg bg-blue-500 text-white font-semibold flex items-center justify-center gap-2 transition duration-300 hover:bg-blue-600"
                whileTap={{ scale: 0.95 }}
            >
                Post <FaArrowRight />
            </motion.button>
        </div>
    );
};

export default UploadMedia;
