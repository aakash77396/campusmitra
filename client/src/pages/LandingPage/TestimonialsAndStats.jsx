import React from "react";
import { motion } from "framer-motion";
import {
    BsStarFill,
    BsArrowRight,
    BsGraphUp,
    BsCalendarCheck,
    BsPeople,
    BsChatDots,
} from "react-icons/bs";

const TestimonialsAndStats = () => {
    const stats = [
        { icon: <BsGraphUp />, value: "50K+", label: "Active Users" },
        { icon: <BsCalendarCheck />, value: "1000+", label: "Events Posted" },
        { icon: <BsPeople />, value: "200+", label: "Study Groups" },
        { icon: <BsChatDots />, value: "15K+", label: "Daily Messages" },
    ];

    const testimonials = [
        {
            avatar: "https://i.pravatar.cc/150?img=4",
            name: "Alex Thompson",
            role: "Computer Science",
            quote: "This platform completely transformed my campus experience. I've made lasting friendships and found amazing study partners!",
        },
        {
            avatar: "https://i.pravatar.cc/150?img=5",
            name: "Maria Garcia",
            role: "Business Admin",
            quote: "The event planning features helped our student organization grow from 10 to 100 members in just one semester!",
        },
        {
            avatar: "https://i.pravatar.cc/150?img=7",
            name: "James Wilson",
            role: "Engineering",
            quote: "Finding study groups has never been easier. My GPA improved significantly thanks to the collaborative community.",
        },
    ];

    return (
        <section className="bg-gray-900 py-24">
            <div className="max-w-7xl mx-auto px-4">
                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-purple-400 text-3xl mb-2 flex justify-center">
                                {stat.icon}
                            </div>
                            <div className="text-4xl font-bold text-white mb-1">
                                {stat.value}
                            </div>
                            <div className="text-gray-400">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Testimonials Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-white mb-4">
                        What Students Are
                        <span className="text-purple-400 ml-2">Saying</span>
                    </h2>
                    <p className="text-gray-300 text-xl max-w-2xl mx-auto">
                        Join thousands of students who are already part of our
                        community
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 relative"
                        >
                            <div className="flex items-center mb-4">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className="w-16 h-16 rounded-full"
                                />
                                <div className="ml-4">
                                    <h4 className="text-white font-medium">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-purple-400">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>
                            <p className="text-gray-300 italic">
                                &ldquo;{testimonial.quote}&rdquo;
                            </p>
                            <div className="flex text-yellow-400 mt-4">
                                {[...Array(5)].map((_, i) => (
                                    <BsStarFill key={i} className="text-sm" />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsAndStats;
