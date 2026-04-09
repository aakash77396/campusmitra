// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//     BsCheck2Circle,
//     BsGrid3X3,
//     BsPencilSquare,
//     BsLink45Deg,
//     BsAt,
//     BsBookmark,
//     BsThreeDots,
// } from "react-icons/bs";
// import { FiEdit2 } from "react-icons/fi";

// export default function Profile({ isEditable = false }) {
//     const [activeTab, setActiveTab] = useState("posts");
//     const [isFollowing, setIsFollowing] = useState(false);

//     const stats = [
//         { label: "Posts", value: "245" },
//         { label: "Followers", value: "15.3K" },
//         { label: "Following", value: "420" },
//     ];

//     const posts = Array(12)
//         .fill()
//         .map((_, i) => ({
//             id: i,
//             image: `https://picsum.photos/500/500?random=${i}`,
//         }));

//     return (
//         <div className="min-h-screen bg-gray-900 pb-20">
//             {/* Profile Header */}
//             <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="relative px-4 pt-6 pb-8 border-b border-gray-800"
//             >
//                 <div className="flex justify-between items-start mb-6">
//                     <div className="relative">
//                         <div className="w-24 h-24 rounded-full border-4 border-purple-500 relative overflow-hidden">
//                             <img
//                                 src="https://picsum.photos/200/200"
//                                 alt="Profile"
//                                 className="w-full h-full object-cover"
//                             />
//                             {isEditable && (
//                                 <motion.div
//                                     initial={{ opacity: 0 }}
//                                     animate={{ opacity: 1 }}
//                                     className="absolute inset-0 bg-black/50 flex items-center justify-center cursor-pointer"
//                                 >
//                                     <FiEdit2 className="text-white text-xl" />
//                                 </motion.div>
//                             )}
//                         </div>
//                         <motion.div
//                             className="absolute -bottom-1 -right-1 bg-purple-500 rounded-full p-1"
//                             whileHover={{ scale: 1.1 }}
//                         >
//                             <BsCheck2Circle className="text-white text-lg" />
//                         </motion.div>
//                     </div>

//                     <div className="flex items-center space-x-3">
//                         {isEditable ? (
//                             <motion.button
//                                 whileHover={{ scale: 1.05 }}
//                                 whileTap={{ scale: 0.95 }}
//                                 className="px-4 py-2 bg-gray-800 text-white rounded-lg font-medium"
//                             >
//                                 Edit Profile
//                             </motion.button>
//                         ) : (
//                             <motion.button
//                                 whileHover={{ scale: 1.05 }}
//                                 whileTap={{ scale: 0.95 }}
//                                 onClick={() => setIsFollowing(!isFollowing)}
//                                 className={`px-6 py-2 rounded-lg font-medium ${
//                                     isFollowing
//                                         ? "bg-gray-800 text-white"
//                                         : "bg-purple-500 text-white"
//                                 }`}
//                             >
//                                 {isFollowing ? "Following" : "Follow"}
//                             </motion.button>
//                         )}
//                         <motion.button
//                             whileHover={{ scale: 1.1 }}
//                             whileTap={{ scale: 0.9 }}
//                             className="p-2 bg-gray-800 rounded-lg"
//                         >
//                             <BsThreeDots className="text-white" />
//                         </motion.button>
//                     </div>
//                 </div>

//                 <div className="space-y-4">
//                     <div>
//                         <h1 className="text-xl font-bold text-white flex items-center gap-2">
//                             sarah_anderson
//                             <motion.span
//                                 whileHover={{ scale: 1.1 }}
//                                 className="text-purple-400 text-sm bg-purple-500/20 px-2 py-0.5 rounded-full"
//                             >
//                                 Creator
//                             </motion.span>
//                         </h1>
//                         <p className="text-gray-400">Sarah Anderson</p>
//                     </div>

//                     <div className="space-y-2">
//                         <p className="text-white">
//                             📚 Computer Science @Stanford
//                             <br />
//                             🎨 Digital Artist & Tech Enthusiast
//                             <br />
//                             🌱 Building @CampusConnect
//                         </p>

//                         <a
//                             href="#"
//                             className="text-purple-400 flex items-center gap-1 hover:text-purple-300 transition-colors"
//                         >
//                             <BsLink45Deg />
//                             portfolio.sarah.dev
//                         </a>
//                     </div>

//                     <div className="flex justify-between px-4 py-3 bg-gray-800/50 rounded-xl">
//                         {stats.map((stat, index) => (
//                             <motion.div
//                                 key={stat.label}
//                                 initial={{ opacity: 0, y: 20 }}
//                                 animate={{ opacity: 1, y: 0 }}
//                                 transition={{ delay: index * 0.1 }}
//                                 className="text-center"
//                             >
//                                 <div className="text-white font-bold">
//                                     {stat.value}
//                                 </div>
//                                 <div className="text-gray-400 text-sm">
//                                     {stat.label}
//                                 </div>
//                             </motion.div>
//                         ))}
//                     </div>
//                 </div>
//             </motion.div>

//             {/* Tabs */}
//             <div className="border-b border-gray-800">
//                 <div className="flex justify-around">
//                     {[
//                         { id: "posts", icon: BsGrid3X3, label: "Posts" },
//                         { id: "mentions", icon: BsAt, label: "Mentions" },
//                         { id: "saved", icon: BsBookmark, label: "Saved" },
//                     ].map((tab) => (
//                         <motion.button
//                             key={tab.id}
//                             whileHover={{ color: "#fff" }}
//                             onClick={() => setActiveTab(tab.id)}
//                             className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
//                                 activeTab === tab.id
//                                     ? "border-purple-500 text-white"
//                                     : "border-transparent text-gray-400"
//                             }`}
//                         >
//                             <tab.icon className="text-lg" />
//                             {tab.label}
//                         </motion.button>
//                     ))}
//                 </div>
//             </div>

//             {/* Content */}
//             <AnimatePresence mode="wait">
//                 {activeTab === "posts" && (
//                     <motion.div
//                         key="posts"
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         className="grid grid-cols-3 gap-0.5 p-0.5"
//                     >
//                         {posts.map((post) => (
//                             <motion.div
//                                 key={post.id}
//                                 initial={{ opacity: 0 }}
//                                 animate={{ opacity: 1 }}
//                                 whileHover={{ scale: 0.98 }}
//                                 className="aspect-square relative group"
//                             >
//                                 <img
//                                     src={post.image}
//                                     alt={`Post ${post.id}`}
//                                     className="w-full h-full object-cover"
//                                 />
//                                 <motion.div
//                                     initial={{ opacity: 0 }}
//                                     whileHover={{ opacity: 1 }}
//                                     className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 transition-opacity"
//                                 >
//                                     <div className="text-white text-2xl">
//                                         <BsPencilSquare />
//                                     </div>
//                                 </motion.div>
//                             </motion.div>
//                         ))}
//                     </motion.div>
//                 )}

//                 {activeTab === "mentions" && (
//                     <motion.div
//                         key="mentions"
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         className="p-8 text-center text-gray-400"
//                     >
//                         <BsAt className="text-4xl mx-auto mb-4" />
//                         <p>
//                             When people mention you in their posts, they'll
//                             appear here.
//                         </p>
//                     </motion.div>
//                 )}

//                 {activeTab === "saved" && (
//                     <motion.div
//                         key="saved"
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         className="p-8 text-center text-gray-400"
//                     >
//                         <BsBookmark className="text-4xl mx-auto mb-4" />
//                         <p>Save posts that you want to see again.</p>
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </div>
//     );
// }
import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
    BsCheck2Circle,
    BsGrid3X3,
    BsPencilSquare,
    BsLink45Deg,
    BsAt,
    BsBookmark,
    BsThreeDots,
    BsX, BsChevronLeft, BsChevronRight
} from "react-icons/bs";
import { FiEdit2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux"


export default function Profile() {
    // State for user profile
    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [activeTab, setActiveTab] = useState("posts");
    const [isFollowing, setIsFollowing] = useState(false);
    const [isUserProfile, setUserProfile] = useState(false);
    const [isCurrentUser, setIsCurrentUser] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user, token } = useSelector((state) => state.auth);
    const userId = user._id;
    // Pagination for posts
    const [postPage, setPostPage] = useState(1);
    const [hasMorePosts, setHasMorePosts] = useState(true);

    // Followers and Following state
    const [followers, setFollowers] = useState([]);
    const [following, setFollowing] = useState([]);
    const Backend_url = import.meta.env.VITE_BACKEND_URL;

    //post length
    const postLength = posts.length;
    // console.log(postLength);

    // updated profile bio and profilePic
    const [bio, setBio] = useState("");
    const [profileImage, setProfileImage] = useState("");

    // img prev
    const [selectedPost, setSelectedPost] = useState(null); // State to track clicked post
    const currentIndex = posts.findIndex((post) => post.media[0].url === selectedPost);
    const prevPost = currentIndex > 0 ? posts[currentIndex - 1].media[0].url : null;
    const nextPost = currentIndex < posts.length - 1 ? posts[currentIndex + 1].media[0].url : null;

    const handlePrev = (e) => {
        e.stopPropagation(); // Prevent modal close
        if (prevPost) setSelectedPost(prevPost);
    };

    const handleNext = (e) => {
        e.stopPropagation();
        if (nextPost) setSelectedPost(nextPost);
    };

    // ✅ Fetch user bio and profilePic
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch(`${Backend_url}/api/profile/update/${user._id}`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                        "x-api-source": "campusmitra-client"
                    },
                });

                const data = await response.json();
                // console.log("data...:",data);
                if (response.ok) {
                    setBio(data.bio || "");
                    setProfileImage(data.profileImage || "");
                } else {
                    console.error("Error fetching profile:", data.message);
                }
            } catch (error) {
                console.error("Fetch error:", error);
            }
        };

        fetchProfile();
    }, [Backend_url, user._id, user.token]);

    useEffect(() => {
        // Fetch user profile
        const fetchProfile = async () => {
            try {

                const profileResponse = await axios.get(`${Backend_url}/api/users/${userId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "x-api-source": "campusmitra-client"
                    }
                });
                setProfile(profileResponse.data);
                if (userId == profileResponse.data._id) {
                    setUserProfile(true)
                }
                // Check follow status if not current user
                if (!isCurrentUser) {
                    const followResponse = await axios.get(`${Backend_url}/api/follow/check-follow/${userId}`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "x-api-source": "campusmitra-client"
                        }
                    });
                    setIsFollowing(followResponse.data.isFollowing);
                }
            } catch (err) {
                setError('Failed to load profile');
            }
        };

        // Fetch posts
        const fetchPosts = async () => {
            try {
                const postsResponse = await axios.get(`${Backend_url}/api/posts/user/${userId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "x-api-source": "campusmitra-client"
                    }
                });
                setPosts(postsResponse.data.posts);
                setHasMorePosts(postsResponse.data.posts.length > 0);
                setLoading(false);
            } catch (err) {
                setError('Failed to load posts');
                setLoading(false);
            }
        };

        // Fetch followers and following
        const fetchFollowData = async () => {
            try {
                const [followersResponse, followingResponse] = await Promise.all([
                    axios.get(`${Backend_url}/api/follow/${userId}/followers`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "x-api-source": "campusmitra-client"
                        }
                    }),
                    axios.get(`${Backend_url}/api/follow/${userId}/following`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "x-api-source": "campusmitra-client"
                        }
                    })
                ]);

                setFollowers(followersResponse.data.followers);
                setFollowing(followingResponse.data.following);
            } catch (err) {
                setError('Failed to load follow data');
            }
        };

        fetchProfile();
        fetchPosts();
        fetchFollowData();
    }, [userId, postPage]);

    // Follow/Unfollow handler
    const handleFollowToggle = async () => {
        try {
            if (isFollowing) {
                await axios.delete(`${Backend_url}/api/follow/unfollow/${userId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "x-api-source": "campusmitra-client"
                    }
                });
            } else {
                await axios.post(`${Backend_url}/api/follow/follow/${userId}`, {}, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "x-api-source": "campusmitra-client"
                    }
                });
            }
            setIsFollowing(!isFollowing);
        } catch (err) {
            setError('Failed to update follow status');
        }
    };


    const funnyMessages = [
        "Loading... Just like your crush’s reply! 😂",
        "Hold on, your profile is getting a glow-up! ✨",
        "Patience is a virtue... or so they say! ⏳",
        "Fetching your profile... Meanwhile, go grab a coffee! ☕",
        "Processing... Hope it’s faster than your internet! 🚀",
    ];

    // Select a random message ONCE per page load
    const randomMessage = React.useMemo(() => {
        return funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
    }, []);

    if (loading) return <div className=" justify-center items-center h-64 mt-[5rem]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500 text-center mx-auto"></div>
        <p className="text-lg text-center text-purple-500 mt-5">{randomMessage}</p>;
    </div>

    if (error) return <div>Error: {error}</div>;
    if (!profile) return <div className=" justify-center items-center h-64 mt-[5rem]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500 text-center mx-auto"></div>
        <p className="text-lg text-center text-purple-500 mt-5">{randomMessage}</p>;
    </div>

    return (
        <div className="min-h-screen bg-gray-900 pb-20">
            {/* Profile Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative px-4 pt-6 pb-8 border-b border-gray-800"
            >
                <div className="flex justify-between items-start mb-6">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full border-4 border-purple-500 relative overflow-hidden">
                            <img
                                src={profileImage ? profileImage : "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />

                            {isCurrentUser && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute inset-0 bg-black/50 flex items-center justify-center cursor-pointer"
                                >
                                    <FiEdit2 onClick={() => setIsOpen(true)} className="text-white text-xl" />
                                </motion.div>
                            )}
                        </div>
                        <motion.div
                            className="absolute -bottom-1 -right-1 bg-purple-500 rounded-full p-1"
                            whileHover={{ scale: 1.1 }}
                        >
                            <BsCheck2Circle className="text-white text-lg" />
                        </motion.div>
                    </div>

                    <div className="flex items-center space-x-3">
                        {isUserProfile ? (
                            <Link
                                to={`/edit-profile`}
                            >
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-4 py-2 bg-gray-800 text-white rounded-lg font-medium"
                                >
                                    Edit Profile
                                </motion.div>
                            </Link>
                        ) : ""}

                        {isCurrentUser ? (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleFollowToggle}
                                className={`px-6 py-2 rounded-lg font-medium ${isFollowing
                                    ? "bg-gray-800 text-white"
                                    : "bg-purple-500 text-white"
                                    }`}
                            >
                                {isFollowing ? "Following" : "Follow"}
                            </motion.button>
                        ) : ""}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 bg-gray-800 rounded-lg"
                        >
                            <BsThreeDots className="text-white" />
                        </motion.button>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <h1 className="text-xl font-bold text-white flex items-center gap-2">
                            {profile.name}
                            {profile.role === 'creator' && (
                                <motion.span
                                    whileHover={{ scale: 1.1 }}
                                    className="text-purple-400 text-sm bg-purple-500/20 px-2 py-0.5 rounded-full"
                                >
                                    Creator
                                </motion.span>
                            )}
                        </h1>
                        <p className="text-gray-400">{profile.email}</p>
                    </div>

                    <div className="space-y-2">
                        <p className="text-white">
                            {bio || 'No bio available'}
                        </p>

                        {profile.portfolio && (
                            <a
                                href={profile.portfolio}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-purple-400 flex items-center gap-1 hover:text-purple-300 transition-colors"
                            >
                                <BsLink45Deg />
                                {profile.portfolio}
                            </a>
                        )}
                    </div>

                    <div className="flex justify-between px-4 py-3 bg-gray-800/50 rounded-xl">
                        {[
                            {
                                label: "Posts",
                                value: profile.postsCount || postLength || '0'
                            },
                            {
                                label: "Followers",
                                value: profile.followersCount || '0'
                            },
                            {
                                label: "Following",
                                value: profile.followingCount || '0'
                            }
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-white font-bold">
                                    {stat.value}
                                </div>
                                <div className="text-gray-400 text-sm">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Tabs */}
            <div className="border-b border-gray-800">
                <div className="flex justify-around">
                    {[
                        { id: "posts", icon: BsGrid3X3, label: "Posts" },
                        { id: "mentions", icon: BsAt, label: "Mentions" },
                        { id: "saved", icon: BsBookmark, label: "Saved" },
                    ].map((tab) => (
                        <motion.button
                            key={tab.id}
                            whileHover={{ color: "#fff" }}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
                                ? "border-purple-500 text-white"
                                : "border-transparent text-gray-400"
                                }`}
                        >
                            <tab.icon className="text-lg" />
                            {tab.label}
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <AnimatePresence mode="sync">
                {activeTab === "posts" && (
                    <motion.div
                        key="posts"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="grid grid-cols-3 gap-0.5 p-0.5"
                    >
                        {posts.length > 0 ? (
                            posts.map((post, index) => (
                                <motion.div
                                    key={post._id + index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    whileHover={{ scale: 0.98 }}
                                    className="aspect-square relative group bg-black flex items-center justify-center cursor-pointer"
                                    onClick={() => setSelectedPost(post.media[0].url)} // Open modal on click
                                >
                                    <img
                                        src={post.media[0].url}
                                        alt={`Post ${post._id}`}
                                        className="max-w-full max-h-full object-contain"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileHover={{ opacity: 1 }}
                                        className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 transition-opacity"
                                    >
                                        <div className="text-white text-2xl">
                                            <BsPencilSquare />
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-3 flex flex-col items-center justify-center h-40 text-gray-400">
                                <p className="text-lg">No posts yet! 📭</p>
                                <p className="text-sm text-gray-500">Share something interesting! 🚀</p>
                            </div>
                        )}
                    </motion.div>
                )}
                {/* Full-Screen Image Modal */}
                <AnimatePresence mode="sync">
                    {selectedPost && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
                            onClick={() => setSelectedPost(null)} // Close modal on click
                        >
                            <motion.img
                                src={selectedPost}
                                alt="Full Image"
                                className="max-w-[90vw] max-h-[90vh] object-contain"
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0.8 }}
                            />
                            <button
                                className="absolute top-5 right-5 text-white text-3xl"
                                onClick={() => setSelectedPost(null)}
                            >
                                <BsX />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>




                {activeTab === "mentions" && (
                    <motion.div
                        key="mentions"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="p-8 text-center text-gray-400"
                    >
                        <BsAt className="text-4xl mx-auto mb-4" />
                        <p className="text-center text-gray-400">
                            📣 No mentions yet! When someone gives you a shoutout, you'll find it here.
                            Time to make some noise and get noticed! 🚀🔥
                        </p>

                    </motion.div>
                )}

                {activeTab === "saved" && (
                    <motion.div
                        key="saved"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="p-8 text-center text-gray-400"
                    >
                        <BsBookmark className="text-4xl mx-auto mb-4" />
                        <p className="text-center text-gray-400">
                            ⭐ Save posts you love, so you never lose them!
                            Your favorites will be waiting for you right here. 🔥📌
                        </p>

                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}