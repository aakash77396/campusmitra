import React, { useState, useEffect, useRef, useCallback } from "react";
import PostHeader from "./PostHeader";
import PostBottom from "./PostBottom";
import {
    FaHeart,
    FaComment,
    FaShare,
    FaDownload,
    FaBookmark,
} from "react-icons/fa";

function PostPage() {
    const [userPosts, setUserPosts] = useState([]); // Stores all user posts
    const [displayQueue, setDisplayQueue] = useState([]); // Stores posts to display
    const [seenImages, setSeenImages] = useState(new Set()); // Tracks already shown images
    const [loading, setLoading] = useState(true);
    const observer = useRef(null);
    const [error, setError] = useState(null);

    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    console.log(serverUrl); // Debug
    

    useEffect(() => {
        const fetchUsersAndPosts = async () => {
            try {
                // Fetch users with headers
                const response = await fetch(`${serverUrl}/api/users`, {
                    method: 'GET',
                    headers: {
                        "x-api-source": "campusmitra-client",  // Add the x-api-source header
                        "Content-Type": "application/json",
                    }
                });
                const users = await response.json();
    
                let postsByUser = [];
    
                const postPromises = users.users.map(async (user) => {
                    // Fetch posts by each user with headers
                    const res = await fetch(
                        `${serverUrl}/api/posts/${user.sub}`,
                        {
                            method: 'GET',
                            headers: {
                                "x-api-source": "campusmitra-client", // Same header for post requests
                                "Content-Type": "application/json",
                            }
                        }
                    );
                    const posts = await res.json();
    
                    if (posts.length > 0) {
                        postsByUser.push({
                            userId: user.sub,
                            name: user.name,
                            profilePicture: user.profilePicture,
                            posts,
                        });
                    }
                });
    
                await Promise.all(postPromises);
    
                if (postsByUser.length > 0) {
                    setUserPosts(postsByUser);
                    selectRandomPosts(postsByUser); // ✅ Load random posts
                }
    
                setLoading(false);
            } catch (error) {
                console.error("Error fetching data:", error);
                setLoading(false);
            }
        };
    
        fetchUsersAndPosts();
    }, []);
    

    //Function to Select Random Posts
    const selectRandomPosts = (allPosts) => {
        let selectedPosts = [];
        let seenImagesSet = new Set(); // Prevent duplicates

        // Shuffle users randomly
        const shuffledUsers = allPosts.sort(() => 0.5 - Math.random());

        shuffledUsers.forEach((user) => {
            if (user.posts.length > 0) {
                // Pick a random post from the user
                const randomPostIndex = Math.floor(
                    Math.random() * user.posts.length
                );
                const post = user.posts[randomPostIndex];

                // Pick a random image from the post (if multiple images exist)
                const randomImageIndex = Math.floor(
                    Math.random() * post.base64Image.length
                );
                const imageUrl = `${serverUrl}${post.base64Image[randomImageIndex]}`;

                // ✅ Ensure no duplicates
                if (!seenImagesSet.has(imageUrl)) {
                    seenImagesSet.add(imageUrl);
                    selectedPosts.push({
                        user: {
                            userId: user.userId,
                            name: user.name,
                            profilePicture: user.profilePicture,
                        },
                        post,
                        imgIndex: randomImageIndex,
                    });
                }
            }
        });

        setSeenImages(seenImagesSet);
        setDisplayQueue(selectedPosts);
    };

    // Function to load non-repeating images until all are shown
    const loadUniqueImages = useCallback((allPosts, seen) => {
        let newQueue = [];
        let tempSeenImages = new Set(seen); // Temporary storage for newly seen images

        for (let user of allPosts) {
            for (let post of user.posts) {
                for (
                    let imgIndex = 0;
                    imgIndex < post.base64Image.length;
                    imgIndex++
                ) {
                    const imageUrl = `${serverUrl}${post.base64Image[imgIndex]}`;

                    // ✅ Ensure image is not repeated
                    if (!tempSeenImages.has(imageUrl)) {
                        tempSeenImages.add(imageUrl);

                        newQueue.push({
                            user: {
                                userId: user.userId,
                                name: user.name, // ✅ Store user name
                                profilePicture: user.profilePicture, // ✅ Store user profile pic
                            },
                            post,
                            imgIndex,
                        });

                        break; // Move to next user after adding one image
                    }
                }
            }
        }

        if (newQueue.length === 0 && seen.size > 0) return;

        setSeenImages(tempSeenImages);
        setDisplayQueue((prevQueue) => [...prevQueue, ...newQueue]);
    }, []);

    // Intersection observer to load more unique images when reaching the bottom
    const lastPostRef = useCallback(
        (node) => {
            if (loading) return;

            if (observer.current) observer.current.disconnect();

            observer.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    loadUniqueImages(userPosts, seenImages);
                }
            });

            if (node) observer.current.observe(node);
        },
        [loading, loadUniqueImages, userPosts, seenImages]
    );

    const handleShare = async (imageUrl) => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "Check out this cool post!",
                    text: "Look at this amazing post I found!",
                    url: imageUrl,
                });
                console.log("Post shared successfully!");
            } catch (error) {
                console.error("Error sharing post:", error);
            }
        } else {
            // Fallback: Copy link to clipboard
            navigator.clipboard
                .writeText(imageUrl)
                .then(() => alert("🔗 Link copied to clipboard!"))
                .catch((err) => console.error("Failed to copy:", err));
        }
    };

    const handleDownload = (imageUrl) => {
        const newTab = window.open(imageUrl, "_blank");
        if (!newTab) {
            alert("Allow pop-ups to download the image.");
            return;
        }

        setTimeout(() => {
            newTab.document.execCommand("SaveAs", true, imageUrl);
        }, 1000); // Small delay to allow page load
    };

    return (
        <div>
            {loading && <p className="text-center">Loading...</p>}
            {!loading && displayQueue.length === 0 && (
                <p className="text-center">No posts available</p>
            )}

            {!loading &&
                displayQueue.length > 0 &&
                displayQueue.map((item, index) => (
                    <div
                        key={`${item.user.userId}-${item.post._id}-${item.imgIndex}`}
                        className="max-w-md mx-auto p-2"
                        ref={
                            index === displayQueue.length - 1
                                ? lastPostRef
                                : null
                        }
                    >
                        {item.post.base64Image?.length > 0 && (
                            <>
                                {" "}
                                {/* ✅ React Fragment to fix syntax issue */}
                                <PostHeader user={item.user} post={item.post} />
                                <img
                                    className="w-full rounded-md shadow-md"
                                    src={`${serverUrl}${item.post.base64Image[item.imgIndex]}`}
                                    alt="Post"
                                />
                                {/* Post Actions (Fun UI) */}
                                <div className="flex justify-between items-center  py-3 bg-white/20 backdrop-blur-lg ">
                                    {/* Left Side: Like, Comment, Share */}
                                    <div className="flex space-x-4">
                                        <button className="flex items-center space-x-2 text-gray-700 hover:text-red-500 transition-all duration-300 group">
                                            <FaHeart className="text-xl group-hover:scale-125 transition-transform" />
                                            <span className="text-sm font-semibold group-hover:underline">
                                                Like
                                            </span>
                                        </button>
                                        <button className="flex items-center space-x-2 text-gray-700 hover:text-blue-500 transition-all duration-300 group">
                                            <FaComment className="text-xl group-hover:scale-125 transition-transform" />
                                            <span className="text-sm font-semibold group-hover:underline">
                                                Comment
                                            </span>
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleShare(
                                                    `${serverUrl}${item.post.base64Image[item.imgIndex]}`
                                                )
                                            }
                                            className="flex items-center space-x-2 text-gray-700 hover:text-green-500 transition-all duration-300 group"
                                        >
                                            <FaShare className="text-xl group-hover:scale-125 transition-transform" />
                                            <span className="text-sm font-semibold group-hover:underline">
                                                Share
                                            </span>
                                        </button>
                                    </div>

                                    {/* Right Side: Download, Save */}
                                    <div className="flex space-x-4">
                                        <button
                                            onClick={() =>
                                                handleDownload(
                                                    `${serverUrl}${item.post.base64Image[item.imgIndex]}`
                                                )
                                            }
                                            className="flex items-center space-x-2 text-gray-700 hover:text-indigo-500 transition-all duration-300 group"
                                        >
                                            <FaDownload className="text-xl group-hover:scale-125 transition-transform" />
                                            <span className="text-sm font-semibold group-hover:underline">
                                                Download
                                            </span>
                                        </button>
                                        <button className="flex items-center space-x-2 text-gray-700 hover:text-yellow-500 transition-all duration-300 group">
                                            <FaBookmark className="text-xl group-hover:scale-125 transition-transform" />
                                            <span className="text-sm font-semibold group-hover:underline">
                                                Save
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                ))}
        </div>
    );
}

export default PostPage;
