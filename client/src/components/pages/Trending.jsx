import React, { useState } from "react";
import clsx from "clsx";
import { Flame, Crown, Hash, Users, Sparkles } from "lucide-react";

const hashtags = ["#campusmitra", "#rrsdce", "#love", "#sad"];
const trendingUsers = [
    { name: "Ritika Sharma", profile: "https://i.pravatar.cc/150?img=10", score: 97 },
    { name: "Sahil Khan", profile: "https://i.pravatar.cc/150?img=15", score: 89 },
];
const creativeIdeas = [
    { title: "🔥 Rising Star of the Week", description: "Student who's gone viral with memes!" },
    { title: "🎨 Most Creative Post", description: "Doodle post that's loved by all!" },
    { title: "📸 Snapshot King/Queen", description: "Max story uploads this week!" },
];
const leaders = [
    { name: "Aarav Mehta", image: "https://i.pravatar.cc/150?img=20", title: "Tech Lead", contributions: 56 },
    { name: "Khushi Jain", image: "https://i.pravatar.cc/150?img=22", title: "Cultural Co-ordinator", contributions: 44 },
];

const TrendingLeadershipPage = () => {
    const [activeTab, setActiveTab] = useState("trending");
    const [trendingSubTab, setTrendingSubTab] = useState("users");

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
            <h1 className="text-3xl font-bold text-purple-500 mb-6">
                🔥 Trending Now
            </h1>

            <div className="max-w-6xl mx-auto">
                {/* Main Tabs */}
                <div className="flex gap-4 mb-6">
                    <button
                        onClick={() => setActiveTab("trending")}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-3 rounded-full text-sm font-semibold",
                            activeTab === "trending"
                                ? "bg-purple-800 text-purple-300 shadow"
                                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                        )}
                    >
                        <Flame size={18} />
                        Trending
                    </button>
                    <button
                        onClick={() => setActiveTab("leadership")}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-3 rounded-full text-sm font-semibold",
                            activeTab === "leadership"
                                ? "bg-purple-800 text-purple-300 shadow"
                                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                        )}
                    >
                        <Crown size={18} />
                        Leadership
                    </button>
                </div>

                {/* Sub-Tabs for Trending */}
                {activeTab === "trending" && (
                    <>
                        <div className="flex gap-3 mb-5">
                            {[
                                { key: "hashtags", icon: Hash, label: "Hashtags" },
                                { key: "users", icon: Users, label: "Users" },
                                { key: "creative", icon: Sparkles, label: "Creative" },
                            ].map(({ key, icon: Icon, label }) => (
                                <button
                                    key={key}
                                    onClick={() => setTrendingSubTab(key)}
                                    className={clsx(
                                        "flex items-center gap-1 px-3 py-2 rounded-full text-sm transition",
                                        trendingSubTab === key
                                            ? "bg-purple-700 text-purple-200"
                                            : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                                    )}
                                >
                                    <Icon size={16} />
                                    {label}
                                </button>
                            ))}
                        </div>

                        {/* Hashtags */}
                        {trendingSubTab === "hashtags" && (
                            <div className="flex flex-wrap gap-4 flex-col">
                                {hashtags.map((tag, i) => (
                                    <a
                                        key={i}
                                        href={`/tags/${tag.replace("#", "")}`}
                                        className="px-4 py-4 flex items-center gap-2 bg-purple-700 text-purple-200 rounded-lg text-sm font-medium transition relative hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-400 hover:scale-105"
                                    >
                                        {/* Numbering */}
                                        <span className="text-purple-300">{i + 1}.</span>
                                        {/* Hashtag text */}
                                        <span>{tag}</span>
                                    </a>
                                ))}
                            </div>
                        )}




                        {/* Users */}
                        {trendingSubTab === "users" && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-5">
                                {trendingUsers.map((user, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-gray-800 p-4 rounded-2xl shadow transition-transform transform hover:scale-105 hover:bg-purple-800 hover:shadow-lg"
                                    >
                                        <div className="flex items-center gap-3">
                                            <img src={user.profile} className="w-12 h-12 rounded-full object-cover" alt={user.name} />
                                            <div>
                                                <h4 className="text-base font-semibold">{user.name}</h4>
                                                <p className="text-xs text-purple-400">🔥 Score: {user.score}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}


                        {/* Creative Ideas */}
                        {trendingSubTab === "creative" && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                                {creativeIdeas.map((idea, i) => (
                                    <div
                                        key={i}
                                        className="bg-gradient-to-br from-purple-800 to-gray-800 p-4 rounded-2xl shadow transition-transform transform hover:scale-105 hover:bg-gradient-to-br hover:from-purple-700 hover:to-gray-700 hover:shadow-lg"
                                    >
                                        <h3 className="text-lg font-semibold text-purple-300 mb-1">{idea.title}</h3>
                                        <p className="text-sm text-gray-300">{idea.description}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                    </>
                )}

                {/* Leadership */}
                {activeTab === "leadership" && (
                    <div className="flex flex-wrap gap-6 justify-start">
                        {leaders.map((leader, i) => (
                            <div key={i} className="bg-gray-800 p-5 rounded-2xl shadow hover:shadow-lg transition w-[250px]">
                                <div className="flex items-center gap-4">
                                    <img src={leader.image} alt={leader.name} className="w-14 h-14 rounded-full object-cover" />
                                    <div>
                                        <h4 className="text-base font-semibold">{leader.name}</h4>
                                        <p className="text-sm text-gray-400">{leader.title}</p>
                                        <p className="text-sm text-purple-400">🎯 {leader.contributions} Contributions</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}


            </div>
        </div>
    );
};

export default TrendingLeadershipPage;

