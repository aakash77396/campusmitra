import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    BsHeart,
    BsChatDots,
    BsShare,
    BsBookmark,
    BsThreeDots,
    BsHash,
} from "react-icons/bs";
import {
    FiTrendingUp,
    FiUsers,
    FiAward,
    FiImage,
    FiVideo,
    FiFileText,
} from "react-icons/fi";

export default function SocialFeedSection() {
    const [activeTab, setActiveTab] = useState("trending");

    const tabs = [
        { id: "trending", icon: <FiTrendingUp />, label: "Trending" },
        { id: "communities", icon: <FiUsers />, label: "Communities" },
        { id: "events", icon: <FiAward />, label: "Events" },
    ];

    return (
        <section className="bg-gray-900 py-16 relative">
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at center center, rgb(107, 33, 168), rgb(107, 33, 168) 3px, transparent 3px, transparent 100%)",
                    backgroundSize: "20px 20px",
                }}
            />

            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Discover What's{" "}
                        <span className="text-purple-400">Happening</span>
                    </h2>
                    <p className="text-gray-300 max-w-2xl mx-auto">
                        Stay connected with the latest campus buzz, join
                        trending discussions, and never miss out on important
                        events.
                    </p>
                </motion.div>

                <div className="flex justify-center mb-8">
                    <div className="flex space-x-2 bg-gray-800/50 p-1 rounded-xl">
                        {tabs.map((tab) => (
                            <motion.button
                                key={tab.id}
                                className={`flex items-center space-x-2 px-6 py-3 rounded-lg ${
                                    activeTab === tab.id
                                        ? "bg-purple-600 text-white"
                                        : "text-gray-300 hover:text-white"
                                }`}
                                onClick={() => setActiveTab(tab.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {tab.icon}
                                <span>{tab.label}</span>
                            </motion.button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <motion.div
                        className="md:col-span-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="bg-gray-800/90 backdrop-blur-md rounded-xl overflow-hidden shadow-xl">
                            <div className="relative">
                                <img
                                    src="https://anchoring.in/wp-content/uploads/2024/12/Anchoring-Script-for-College-Cultural-Fest.webp"
                                    alt="Featured Post"
                                    className="w-full h-[23rem] object-fill"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
                                        Featured
                                    </span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
                                        <FiUsers className="text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold">
                                            Student Council
                                        </h3>
                                        <p className="text-gray-400 text-sm">
                                            2 hours ago
                                        </p>
                                    </div>
                                </div>
                                <h4 className="text-xl font-bold text-white mb-3">
                                    Annual Cultural Fest Announcement 🎭
                                </h4>
                                <p className="text-gray-300 mb-4">
                                    Get ready for three days of music, dance,
                                    and artistic expression! This year's theme
                                    is "Digital Renaissance" - where tradition
                                    meets technology.
                                </p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-4">
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            className="text-purple-400 hover:text-purple-300"
                                        >
                                            <BsHeart className="text-xl" />
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            className="text-purple-400 hover:text-purple-300"
                                        >
                                            <BsChatDots className="text-xl" />
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            className="text-purple-400 hover:text-purple-300"
                                        >
                                            <BsShare className="text-xl" />
                                        </motion.button>
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        className="bg-purple-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        Learn More
                                    </motion.button>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="bg-gray-800/90 backdrop-blur-md rounded-xl p-6 shadow-xl">
                            <h3 className="text-white font-bold mb-4 flex items-center">
                                <FiTrendingUp className="mr-2" />
                                Trending Topics
                            </h3>
                            <div className="space-y-4">
                                {[
                                    {
                                        tag: "CulturalFest2025",
                                        posts: "2.5K posts",
                                    },
                                    { tag: "CampusLife", posts: "1.8K posts" },
                                    { tag: "StudyGroup", posts: "956 posts" },
                                    { tag: "CampusCafe", posts: "784 posts" },
                                ].map((topic, index) => (
                                    <motion.div
                                        key={index}
                                        className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-700/50 transition-colors"
                                        whileHover={{ x: 5 }}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <BsHash className="text-purple-400" />
                                            <span className="text-white">
                                                {topic.tag}
                                            </span>
                                        </div>
                                        <span className="text-gray-400 text-sm">
                                            {topic.posts}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            className="mt-6 bg-gray-800/90 backdrop-blur-md rounded-xl p-6 shadow-xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <h3 className="text-white font-bold mb-4">
                                Create Content
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: <FiImage />, label: "Photo" },
                                    { icon: <FiVideo />, label: "Video" },
                                    { icon: <FiFileText />, label: "Post" },
                                    { icon: <FiAward />, label: "Event" },
                                ].map((action, index) => (
                                    <motion.button
                                        key={index}
                                        className="flex flex-col items-center justify-center p-4 bg-gray-700/50 rounded-lg hover:bg-purple-600/20 transition-colors"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <span className="text-purple-400 text-xl mb-2">
                                            {action.icon}
                                        </span>
                                        <span className="text-gray-300 text-sm">
                                            {action.label}
                                        </span>
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
