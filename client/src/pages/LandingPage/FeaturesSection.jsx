import React from "react";
import { motion } from "framer-motion";
import { BsLightning, BsShield, BsPeople, BsCalendar } from "react-icons/bs";

const FeaturesSection = () => {
    const features = [
        {
            icon: <BsLightning className="text-3xl" />,
            title: "Real-time Engagement",
            description:
                "Stay connected with instant updates, live chat, and dynamic content sharing.",
        },
        {
            icon: <BsShield className="text-3xl" />,
            title: "Safe Campus Space",
            description:
                "Verified student profiles and moderated content for a trusted community experience.",
        },
        {
            icon: <BsPeople className="text-3xl" />,
            title: "Study Groups",
            description:
                "Form study circles, share resources, and collaborate with peers in your courses.",
        },
        {
            icon: <BsCalendar className="text-3xl" />,
            title: "Event Planning",
            description:
                "Organize and discover campus events, meetups, and academic activities.",
        },
    ];

    return (
        <section className="bg-gray-900 py-24">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-white mb-4">
                        Everything You Need for
                        <span className="text-purple-400 ml-2">
                            Campus Life
                        </span>
                    </h2>
                    <p className="text-gray-300 text-xl max-w-2xl mx-auto">
                        Connect, collaborate, and create meaningful experiences
                        with your campus community
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 hover:bg-gray-800/70 transition-all duration-300"
                        >
                            <div className="bg-purple-500/20 w-14 h-14 rounded-lg flex items-center justify-center text-purple-400 mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-gray-300">
                                {feature.description}
                            </p>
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
                        Explore All Features
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default FeaturesSection;
