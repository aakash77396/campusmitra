import React from "react";
import { motion } from "framer-motion";
import { BsFillChatDotsFill, BsHeartFill, BsShareFill } from "react-icons/bs";

const CommunitySection = () => {
    const posts = [
        {
            avatar: "https://i.pravatar.cc/150?img=1",
            name: "Sarah Chen",
            time: "2 hours ago",
            content:
                "Just aced my midterm! Study group meetup at the library really paid off 📚✨",
            likes: 45,
            comments: 12,
            shares: 5,
        },
        {
            avatar: "https://i.pravatar.cc/150?img=2",
            name: "Mike Rodriguez",
            time: "3 hours ago",
            content:
                "Basketball tournament this weekend! Who's joining our team? 🏀",
            likes: 89,
            comments: 24,
            shares: 15,
        },
        {
            avatar: "https://i.pravatar.cc/150?img=3",
            name: "Emma Thompson",
            time: "5 hours ago",
            content:
                "Looking for volunteers for the upcoming charity event! DM if interested 💝",
            likes: 156,
            comments: 34,
            shares: 28,
        },
    ];
    

    return (
        <section className="bg-gradient-to-b from-gray-900 to-gray-800 py-24">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-white mb-4">
                        Join the
                        <span className="text-purple-400 ml-2">
                            Conversation
                        </span>
                    </h2>
                    <p className="text-gray-300 text-xl max-w-2xl mx-auto">
                        See what's happening in your campus community right now
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300"
                        >
                            <div className="flex items-center mb-4">
                                <img
                                    src={post.avatar}
                                    alt={post.name}
                                    className="w-12 h-12 rounded-full"
                                />
                                <div className="ml-3">
                                    <h4 className="text-white font-medium">
                                        {post.name}
                                    </h4>
                                    <p className="text-gray-400 text-sm">
                                        {post.time}
                                    </p>
                                </div>
                            </div>
                            <p className="text-gray-300 mb-4">{post.content}</p>
                            <div className="flex justify-between items-center">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    className="flex items-center text-purple-400 hover:text-purple-300"
                                >
                                    <BsHeartFill className="mr-2" />
                                    <span>{post.likes}</span>
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    className="flex items-center text-purple-400 hover:text-purple-300"
                                >
                                    <BsFillChatDotsFill className="mr-2" />
                                    <span>{post.comments}</span>
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    className="flex items-center text-purple-400 hover:text-purple-300"
                                >
                                    <BsShareFill className="mr-2" />
                                    <span>{post.shares}</span>
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-16 text-center"
                >
                    <button className="bg-purple-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-purple-700 transition-all duration-300 transform hover:-translate-y-1">
                        View More Posts
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default CommunitySection;
