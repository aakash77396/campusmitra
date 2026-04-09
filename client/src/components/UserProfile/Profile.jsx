import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaUserPlus, FaUserCheck } from "react-icons/fa";
import { BsThreeDots } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import { MdFavorite, MdShare, MdDownload } from "react-icons/md";
import profilepic from "./ProfilePic";
import { FaUserEdit, FaCloudUploadAlt } from "react-icons/fa";
import { Link, Navigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import axios from "axios";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { VscUnverified } from "react-icons/vsc";
import { AnimatePresence } from "framer-motion";

const UserProfile = (userData) => {
    const [base64Images, setBase64Images] = useState([]);
    const [isFollowing, setIsFollowing] = useState(false);
    const [activeTab, setActiveTab] = useState("posts");
    const [isViewerOpen, setIsViewerOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [imageToDelete, setImageToDelete] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newCaption, setNewCaption] = useState(""); // Store caption input

    const [image, setImage] = useState(null);
    const [error, setError] = useState("");
    const [progress, setProgress] = useState(0);
    const [profilePic, setProfilePic] = useState(null);
    const [verified, setVerified] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);

    const user = useOutletContext();

    // const user = userData.user;
    const userId = user.sub;

    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    // Replace with your actual server URL

    // fetch user post
    useEffect(() => {
        console.log("heyyy");
        const fetchUserPosts = async () => {
            try {
                const response = await fetch(
                    `${serverUrl}/api/posts/${userId}`,
                    {
                        method: 'GET',
                        headers: {
                            "x-api-source": "campusmitra-client",  // Add the x-api-source header
                            "Content-Type": "application/json",  // Optional, but safe to include
                        }
                    }
                );
                const data = await response.json();
                console.log(data, userId);

                if (response.ok) {
                    // Sort posts by `createdAt` (newest first)
                    const sortedPosts = data.sort(
                        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
                    );

                    setPosts(sortedPosts);
                } else {
                    console.error("Error:", data.message);
                    setPosts([]); // Ensure empty state if no posts found
                }
            } catch (error) {
                console.error("Error fetching user posts:", error);
            } finally {
                setLoading(false);
            }
        };

        if (userId) {
            fetchUserPosts();
        }
    }, [userId]);


    useEffect(() => {
        if (posts.length > 0) {
            setBase64Images(posts.flatMap((post) => post.base64Image || []));
        }
    }, [posts]);

    console.log("sortedpost:", base64Images);

    // fetch verified status
    useEffect(() => {
        fetch(`${serverUrl}/verified/${userId}`)
            .then((res) => res.json())
            .then((data) => setVerified(data.verified))
            .catch((error) => console.error("Error fetching data:", error));
    }, [userId]);

    // fetch user DP
    useEffect(() => {
        const fetchProfilePic = async () => {
            try {
                const res = await axios.get(
                    `${serverUrl}/api/profile/${userId}`,
                    {
                        responseType: "blob", // Important for image data
                        headers: {
                            "x-api-source": "campusmitra-client", // Add the x-api-source header
                            "Content-Type": "application/json",  // Optional, but good practice
                            // If you're using Authorization token, add it here:
                            // "Authorization": `Bearer ${token}`
                        }
                    }
                );

                // Assuming the response contains an image URL
                const imageUrl = res.data.picture; // If picture is stored in `data`
                setProfilePic(imageUrl);
            } catch (error) {
                console.error("Error loading profile picture:", error);
            }
        };

        fetchProfilePic();
    }, [userId]);


    const handleFollow = () => setIsFollowing(!isFollowing);

    // Open fullscreen viewer & set selected image
    const openImageViewer = (image, index) => {
        setSelectedImage(image);
        setSelectedImageIndex(index);
        setIsViewerOpen(true);
    };

    // Close full-screen viewer
    const closeImageViewer = () => {
        setIsViewerOpen(false);
    };
    // Ensure base64Images is derived correctly from posts
    const allReversedImages = posts
        .slice()
        .reverse()
        .flatMap((post) => post.base64Image.slice().reverse());

    // Function to handle previous image navigation
    const handlePrevious = () => {
        if (selectedImageIndex > 0) {
            const newIndex = selectedImageIndex - 1;
            setSelectedImageIndex(newIndex);
            setSelectedImage(`${serverUrl}${allReversedImages[newIndex]}`);
        }
    };

    // Function to handle next image navigation
    const handleNext = () => {
        if (selectedImageIndex < allReversedImages.length - 1) {
            const newIndex = selectedImageIndex + 1;
            setSelectedImageIndex(newIndex);
            setSelectedImage(`${serverUrl}${allReversedImages[newIndex]}`);
        }
    };

    // Handle Delete button click, set image to delete
    const handleDeleteClick = (originalPostIndex, imageIndex) => {
        setImageToDelete({ originalPostIndex, imageIndex });
        setShowDeleteConfirmation(true);
    };

    // Confirm delete action
    const confirmDelete = async () => {
        if (imageToDelete !== null) {
            try {
                const response = await fetch(
                    `${serverUrl}/api/posts/${posts[imageToDelete.originalPostIndex].userId}/delete-image`,
                    {
                        method: "DELETE",
                        headers: {
                            "Content-Type": "application/json",
                            "x-api-source": "campusmitra-client",
                        },
                        body: JSON.stringify({
                            imageIndex: imageToDelete.imageIndex,
                        }),
                    }
                );

                const data = await response.json();
                if (response.ok) {
                    // Update posts state and remove the correct image
                    setPosts((prevPosts) =>
                        prevPosts.map((post, idx) =>
                            idx === imageToDelete.originalPostIndex
                                ? {
                                    ...post,
                                    base64Image: post.base64Image.filter(
                                        (_, i) =>
                                            i !== imageToDelete.imageIndex
                                    ),
                                }
                                : post
                        )
                    );
                } else {
                    console.error("Error:", data.message);
                }
            } catch (error) {
                console.error("❌ Error deleting image:", error);
            }
        }
        setShowDeleteConfirmation(false);
        setImageToDelete(null);
    };

    // Cancel delete action
    const cancelDelete = () => {
        setShowDeleteConfirmation(false); // Hide confirmation modal
        setImageToDelete(null); // Reset image to delete
    };
    // Handle Like Button Click (Save to Database)
    const handleLike = async (userId, postIndex) => {
        try {
            const response = await fetch(`${serverUrl}/api/posts/like`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-source": "campusmitra-client",
                },
                body: JSON.stringify({ userId, postId: posts[postIndex]?._id }),
            });

            const data = await response.json();
            if (response.ok) {
                setPosts((prevPosts) =>
                    prevPosts.map((post, idx) =>
                        idx === postIndex
                            ? { ...post, likes: (post.likes || 0) + 1 }
                            : post
                    )
                );
            } else {
                console.error("Error:", data.message);
            }
        } catch (error) {
            console.error("❌ Error liking post:", error);
        }
    };

    // Function to handle sharing a post on different platforms
    const handleShare = () => {
        if (selectedImage) {
            navigator.clipboard
                .writeText(selectedImage) // Copy the image URL
                .then(() => alert("Image link copied to clipboard!"))
                .catch((error) => console.error("Failed to copy link:", error));
        }
    };

    // Handle Download Button Click
    const handleDownload = (imageUrl) => {
        const link = document.createElement("a");
        link.href = imageUrl;
        link.download = "image.jpg"; // Change as needed
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Handle save captions
    const handleSaveCaption = async () => {
        if (!selectedImage || selectedImageIndex === null) return;

        try {
            const response = await fetch(
                `${serverUrl}/api/posts/${userId}/update-caption`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json",
                        "x-api-source": "campusmitra-client",
                     },
                    body: JSON.stringify({
                        postIndex: selectedImageIndex,
                        caption: newCaption,
                    }),
                }
            );

            const data = await response.json();
            if (response.ok) {
                alert("Caption updated successfully!");
                setPosts((prevPosts) =>
                    prevPosts.map((post, index) =>
                        index === selectedImageIndex
                            ? { ...post, caption: newCaption }
                            : post
                    )
                );
            } else {
                console.error("Error:", data.message);
            }
        } catch (error) {
            console.error("Error updating caption:", error);
        }
    };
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
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file)); // To show the preview
        }
    };

    // Profile image upload
    const handleUpload = async () => {
        if (!image) return alert("Please select an image");

        const formData = new FormData();
        formData.append("userDP", image);

        console.log("Selected file:", formData.get("userDP"));

        setLoading(true);

        try {
            const res = await axios.post(
                `${serverUrl}/api/upload-profile/${userId}`,
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" ,
                        "x-api-source": "campusmitra-client",
                    },
                }
            );

            if (res.status === 200) {
                alert("Profile picture updated successfully!");
                // window.location.reload(); // Refresh profile picture
                Navigate("/");
            }
        } catch (error) {
            console.error("Upload failed", error);
            alert("Upload failed, try again!");
        } finally {
            setLoading(false);
        }
    };

    const uploadRef = useRef(null);

    // 🔹 Close on outside click
    useEffect(() => {
        function handleClickOutside(event) {
            if (
                uploadRef.current &&
                !uploadRef.current.contains(event.target)
            ) {
                setShowUpload(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="max-w-lg mx-auto p-4 bg-white shadow-lg rounded-xl mt-10">
            {/* Profile Header */}
            <div className="flex justify-between">
                <div>
                    <motion.img
                        src={user?.picture || { profilePic }}
                        alt="Profile"
                        className="w-24 h-24 rounded-full border-4 border-transparent bg-gradient-to-r from-blue-500 to-purple-500"
                        whileHover={{ scale: 1.1 }}
                    />

                    {/* Profile edit */}
                    <div className="relative mx-auto text-center">
                        {/* 🔹 Click icon to toggle UI */}
                        <FaUserEdit
                            className="text-2xl text-gray-600 cursor-pointer hover:text-blue-500 transition duration-300"
                            onClick={toggleUploadUI}
                        />

                        {/* 🔹 Upload UI (Animated) */}
                        {showUpload && (
                            <motion.div
                                ref={uploadRef}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-white shadow-lg p-5 rounded-lg w-[28rem] z-50 border border-gray-200"
                            >
                                <h2 className="text-lg font-semibold mb-3 text-gray-700">
                                    Change Profile Picture
                                </h2>

                                <input
                                    type="file"
                                    id="fileInput"
                                    className="hidden"
                                    onChange={handleFileChange}
                                />
                                <label
                                    htmlFor="fileInput"
                                    className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer hover:bg-blue-600 transition duration-300"
                                >
                                    <FaCloudUploadAlt className="text-lg" />{" "}
                                    Choose File
                                </label>

                                {preview && (
                                    <motion.img
                                        src={preview}
                                        alt="Preview"
                                        className="w-32 h-32 mx-auto mt-3 object-cover rounded-full border-2 border-gray-300 shadow"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                )}

                                <button
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-600 transition duration-300"
                                    onClick={handleUpload}
                                >
                                    Set Profile {progress}%
                                </button>

                                {message && (
                                    <motion.p
                                        className="mt-3 text-green-600 font-medium"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {message}
                                    </motion.p>
                                )}
                            </motion.div>
                        )}
                    </div>
                </div>

                <div className="text-center mt-3">
                    <h2 className="text-xl font-bold flex p-1">
                        {user?.name || "Unknown User"}{" "}
                        <div className="relative flex items-center">
                            {/* Clickable & Hoverable Badge */}
                            <div
                                className="group cursor-pointer flex items-center"
                                onClick={() => setShowTooltip(!showTooltip)}
                                onMouseEnter={() => setShowTooltip(true)}
                                onMouseLeave={() => setShowTooltip(false)}
                            >
                                {verified ? (
                                    <RiVerifiedBadgeFill className="mx-2 my-auto text-blue-500" />
                                ) : (
                                    <VscUnverified className="mx-2 my-auto text-gray-500" />
                                )}
                            </div>

                            {/* Tooltip (Shown on Hover or Click) */}
                            <AnimatePresence>
                                {showTooltip && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -5 }}
                                        className="absolute -top-8 left-0 px-2 py-1 bg-gray-900 text-white text-xs rounded-lg shadow-lg"
                                    >
                                        {verified
                                            ? "Verified User"
                                            : "Unverified User"}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>{" "}
                    </h2>
                    <p className="text-gray-600">
                        {user?.email || "No bio available"}
                    </p>
                </div>
            </div>

            {/* Stats */}
            <div className="flex justify-around my-4">
                <div className="text-center">
                    <h3 className="text-lg font-semibold">
                        {base64Images.length}
                    </h3>
                    <p className="text-gray-500">Posts</p>
                </div>
                <div className="text-center">
                    <h3 className="text-lg font-semibold">
                        {user?.followers || 0}
                    </h3>
                    <p className="text-gray-500">Followers</p>
                </div>
                <div className="text-center">
                    <h3 className="text-lg font-semibold">
                        {user?.following || 0}
                    </h3>
                    <p className="text-gray-500">Following</p>
                </div>
            </div>

            {/* Follow Button */}
            <motion.button
                onClick={handleFollow}
                className={`w-full py-2 rounded-lg text-white font-semibold transition duration-300 ${isFollowing ? "bg-gray-500" : "bg-blue-500"
                    }`}
                whileTap={{ scale: 0.9 }}
            >
                {isFollowing ? (
                    <span className="flex items-center justify-center">
                        <FaUserCheck className="mr-2" /> Following
                    </span>
                ) : (
                    <span className="flex items-center justify-center">
                        <FaUserPlus className="mr-2" /> Follow
                    </span>
                )}
            </motion.button>

            {/* Tabs */}
            <div className="flex justify-around mt-5 border-t pt-3">
                <button
                    className={`text-gray-600 hover:text-blue-500 font-semibold ${activeTab === "posts"
                        ? "text-blue-500 border-b-2 border-blue-500"
                        : ""
                        }`}
                    onClick={() => setActiveTab("posts")}
                >
                    Posts
                </button>
                <button
                    className={`text-gray-600 hover:text-blue-500 font-semibold ${activeTab === "likes"
                        ? "text-blue-500 border-b-2 border-blue-500"
                        : ""
                        }`}
                    onClick={() => setActiveTab("likes")}
                >
                    Likes
                </button>
                <button
                    className={`text-gray-600 hover:text-blue-500 font-semibold ${activeTab === "saved"
                        ? "text-blue-500 border-b-2 border-blue-500"
                        : ""
                        }`}
                    onClick={() => setActiveTab("saved")}
                >
                    Saved
                </button>
            </div>

            {/* Content Based on Selected Tab */}
            <div className="mt-5">
                {activeTab === "posts" && (
                    <div>
                        <h3 className="text-lg font-semibold text-center">
                            Your Posts
                        </h3>
                        {posts.length > 0 ? (
                            <div className="grid grid-cols-4 gap-2 md:gap-4 p-2 md:p-4">
                                {posts
                                    .map((post, originalPostIndex) => ({
                                        ...post,
                                        originalPostIndex,
                                    })) // Store original index
                                    .slice()
                                    .reverse() // Reverse posts so recent ones come first
                                    .map((post) =>
                                        post.base64Image
                                            .slice()
                                            .reverse() // Reverse images inside each post (recent first)
                                            .map((media, index) => (
                                                <div
                                                    key={`${post.userId}-${index}`}
                                                    className="relative group"
                                                >
                                                    <img
                                                        src={`${serverUrl}${media}`}
                                                        alt={`Post ${index + 1}`}
                                                        className="w-[100px] h-[100px] object-cover rounded-md shadow-md cursor-pointer"
                                                        onClick={() =>
                                                            openImageViewer(
                                                                `${serverUrl}${media}`,
                                                                index
                                                            )
                                                        }
                                                    />

                                                    <motion.button
                                                        onClick={() =>
                                                            handleDeleteClick(
                                                                post.originalPostIndex,
                                                                post.base64Image
                                                                    .length -
                                                                1 -
                                                                index
                                                            )
                                                        }
                                                        className="absolute top-2 right-2 text-white text-lg bg-red-500 p-1 rounded-full opacity-0 group-hover:opacity-100"
                                                        whileHover={{
                                                            scale: 1.2,
                                                        }}
                                                    >
                                                        <MdDelete />
                                                    </motion.button>
                                                </div>
                                            ))
                                    )}
                            </div>
                        ) : (
                            <p className="text-center text-gray-500 mt-2">
                                No posts yet.
                            </p>
                        )}
                    </div>
                )}

                {activeTab === "likes" && (
                    <p className="text-center text-gray-500">
                        No liked posts yet.
                    </p>
                )}
                {activeTab === "saved" && (
                    <p className="text-center text-gray-500">
                        No saved posts yet.
                    </p>
                )}
            </div>

            {/* Confirmation Modal for Deletion */}
            {showDeleteConfirmation && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h3 className="text-lg font-semibold mb-4">
                            Are you sure you want to delete this image?
                        </h3>
                        <div className="flex justify-around">
                            <button
                                onClick={confirmDelete}
                                className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                            >
                                Yes
                            </button>
                            <button
                                onClick={cancelDelete}
                                className="bg-gray-500 text-white px-4 py-2 rounded-lg"
                            >
                                No
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Fullscreen Image Viewer */}
            {isViewerOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col justify-center items-center z-50 p-4">
                    {/* Close Button */}
                    <button
                        className="absolute top-4 right-4 text-white text-3xl"
                        onClick={closeImageViewer}
                    >
                        <IoMdClose />
                    </button>

                    {/* Caption Input Field */}
                    {/* <div className=" bottom-10 w-full flex justify-center">
            <input
              type="text"
              value={newCaption}
              onChange={(e) => setNewCaption(e.target.value)}
              placeholder="Add a caption..."
              className="px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 w-2/3"
            />
            <button
              onClick={handleSaveCaption}
              className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Save
            </button>
          </div> */}

                    {/* Prev Button */}
                    <motion.button
                        onClick={handlePrevious}
                        className="absolute left-4 text-white text-3xl"
                        disabled={selectedImageIndex === 0}
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        ❮
                    </motion.button>

                    {/* Image Display */}
                    <motion.img
                        src={selectedImage}
                        alt="Full View"
                        className="w-auto max-w-[90%] max-h-[80vh] object-contain rounded-lg shadow-lg"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    />

                    {/* Next Button */}
                    <motion.button
                        onClick={handleNext}
                        className="absolute right-4 text-white text-3xl"
                        disabled={
                            selectedImageIndex === base64Images.length - 1
                        }
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 100, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        ❯
                    </motion.button>

                    {/* Action Buttons (Like, Share, Download) */}
                    <div className="flex justify-around items-center w-full max-w-lg mt-4 bg-black bg-opacity-50 p-3 rounded-lg">
                        {/* Like Button */}
                        <button
                            onClick={() =>
                                handleLike(
                                    posts[selectedImageIndex]?.userId,
                                    selectedImageIndex
                                )
                            }
                            className="flex items-center gap-1 text-gray-300 hover:text-red-500"
                        >
                            <MdFavorite className="text-2xl" />
                            <span>{posts[selectedImageIndex]?.likes || 0}</span>
                        </button>

                        {/* Share Button */}
                        <motion.button
                            onClick={handleShare}
                            className="bg-blue-600 text-white px-3 py-2 rounded-lg flex items-center space-x-2 mt-4"
                            whileHover={{ scale: 1.1 }}
                        >
                            <span>Copy Link</span>
                        </motion.button>

                        {/* Download Button */}
                        <button
                            onClick={() => handleDownload(selectedImage)}
                            className="flex items-center gap-1 text-gray-300 hover:text-green-500"
                        >
                            <MdDownload className="text-2xl" />
                            <span>Download</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserProfile;
