import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaTrashAlt, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import { useContext } from "react";
import { UserContext, UserProvider } from "../../UserContext";

const UploadMedia = (userData) => {
    const user = userData.user;
    const [mediaFiles, setMediaFiles] = useState([]);
    const [mediaFiles2, setMediaFiles2] = useState([]);
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);
    const [selectedFilter, setSelectedFilter] = useState("");
    const navigate = useNavigate();

    console.log("media2:", mediaFiles2);

    // ✅ Fetch uploaded images from database
    useEffect(() => {
        const fetchImages = async () => {
            if (!user || !user.id) return; // Ensure user is available

            try {
                const response = await fetch(
                    `http://ec2-54-227-209-52.compute-1.amazonaws.com:5001/api/posts/${user.id}`
                );
                const data = await response.json();

                if (response.ok) {
                    const fetchedImages = data.posts.flatMap((post) =>
                        post.base64Image.map(
                            (base64) => `data:image/jpeg;base64,${base64}`
                        )
                    );
                    setMediaFiles2(fetchedImages);
                } else {
                    console.error("Failed to fetch images:", data.message);
                }
            } catch (error) {
                console.error("Error fetching images:", error);
            }
        };

        fetchImages();
    }, [user]); // Runs when `user` changes

    const handleFileChange = (event) => {
        const files = Array.from(event.target.files);
        const mediaUrls = files.map((file) => URL.createObjectURL(file));

        setMediaFiles((prev) => [...prev, ...mediaUrls]);
    };

    const convertBlobToFile = async (blobUrl, index) => {
        const response = await fetch(blobUrl);
        const blob = await response.blob();
        return new File([blob], `image_${index}.jpg`, { type: blob.type });
    };

    const handlePost = async () => {
        if (mediaFiles.length > 0) {
            const currentUserId = user?.sub || "guest";

            const formData = new FormData();

            // Convert Blob URLs to File objects
            const filePromises = mediaFiles.map((blobUrl, index) =>
                convertBlobToFile(blobUrl, index)
            );
            const files = await Promise.all(filePromises);

            files.forEach((file) => formData.append("files", file));
            formData.append("userId", currentUserId);

            for (let pair of formData.entries()) {
                console.log(pair[0], pair[1]);
            }

            try {
                const response = await fetch(
                    "http://ec2-54-227-209-52.compute-1.amazonaws.com:5001/api/posts",
                    {
                        method: "POST",
                        body: formData,
                    }
                );

                const data = await response.json();
                if (response.ok) {
                    alert("Images uploaded successfully!");
                    setMediaFiles([]);
                    navigate("/");
                } else {
                    alert(data.message || "Failed to upload images!");
                }
            } catch (error) {
                console.error("Error uploading images:", error);
                alert("An error occurred while uploading images.");
            }
        } else {
            alert("No images to upload!");
        }
    };

    const handleImageClick = (index) => {
        setSelectedImageIndex(index);
    };

    const handleDelete = () => {
        const updatedFiles = mediaFiles.filter(
            (_, index) => index !== selectedImageIndex
        );
        setMediaFiles(updatedFiles);
        setSelectedImageIndex(null);
    };

    const handleNext = () => {
        if (selectedImageIndex < mediaFiles.length - 1) {
            setSelectedImageIndex(selectedImageIndex + 1);
        }
    };

    const handlePrev = () => {
        if (selectedImageIndex > 0) {
            setSelectedImageIndex(selectedImageIndex - 1);
        }
    };

    const handleFilterChange = (filter) => {
        setSelectedFilter(filter);
    };

    const saveFilteredImage = () => {
        const selectedImage = document.getElementById("filtered-image");
        if (selectedImage) {
            html2canvas(selectedImage).then((canvas) => {
                const imgData = canvas.toDataURL();
                const link = document.createElement("a");
                link.href = imgData;
                link.download = "filtered-image.png";
                link.click();
            });
        }
    };

    return (
        <div className="max-w-lg mx-auto p-4 bg-white shadow-lg rounded-xl mt-10">
            <h2 className="text-xl font-bold text-center mb-4">Upload Media</h2>

            {/* Show file input and upload section only when no image is selected */}
            {selectedImageIndex === null && (
                <div>
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                        className="w-full p-2 border rounded-md mb-3"
                    />

                    {/* Only show newly uploaded images in preview */}
                    {mediaFiles.length > 0 && selectedImageIndex === null && (
                        <div className="grid grid-cols-3 gap-2 mt-2">
                            {mediaFiles.map((media, index) => (
                                <motion.img
                                    key={index}
                                    src={media}
                                    alt={`Preview ${index + 1}`}
                                    className="w-full h-24 object-cover rounded-md shadow-md cursor-pointer"
                                    whileHover={{ scale: 1.05 }}
                                    onClick={() => handleImageClick(index)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Full-Size Image Preview */}
            {selectedImageIndex !== null && (
                <div className="flex flex-col items-center mt-4">
                    <h3 className="text-lg font-semibold mb-3">Full Image</h3>
                    <div className="relative">
                        <img
                            id="filtered-image"
                            src={mediaFiles[selectedImageIndex]}
                            alt="Full View"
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
                                disabled={selectedImageIndex === 0}
                            >
                                Previous
                            </motion.button>
                            <motion.button
                                onClick={handleNext}
                                className="bg-blue-500 text-white py-2 px-4 rounded-md"
                                whileTap={{ scale: 0.95 }}
                                disabled={
                                    selectedImageIndex === mediaFiles.length - 1
                                }
                            >
                                Next
                            </motion.button>
                        </motion.div>
                    )}

                    <motion.div
                        className="flex justify-between gap-4 mt-4 w-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Save Filtered Image Button on the Left */}
                        <motion.button
                            onClick={saveFilteredImage}
                            className="bg-green-500 text-white py-2 px-4 rounded-md"
                            whileTap={{ scale: 0.95 }}
                        >
                            Save Filtered Image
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
