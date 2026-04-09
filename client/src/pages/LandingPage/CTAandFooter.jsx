import React from "react";
import { motion } from "framer-motion";
import {
    BsArrowRight,
    BsInstagram,
    BsTwitter,
    BsFacebook,
    BsLinkedin,
    BsApple,
    BsGoogle,
} from "react-icons/bs";

const CTAandFooter = () => {
    return (
        <>
            {/* CTA Section */}
            <section className="bg-gradient-to-b from-gray-900 to-gray-800 py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="bg-gradient-to-r from-purple-600/20 to-purple-900/20 rounded-2xl p-12 text-center relative overflow-hidden"
                    >
                        <div className="absolute inset-0 opacity-30">
                            <div
                                className="absolute inset-0"
                                style={{
                                    backgroundImage:
                                        "radial-gradient(circle at center center, rgb(107, 33, 168), rgb(107, 33, 168) 3px, transparent 3px, transparent 100%)",
                                    backgroundSize: "20px 20px",
                                }}
                            />
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 relative z-10">
                            Ready to Join Your Campus Community?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 relative z-10 max-w-2xl mx-auto">
                            Download our app now and connect with your campus
                            community in seconds
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center justify-center space-x-2 bg-black text-white px-8 py-4 rounded-xl"
                            >
                                <BsApple className="text-2xl" />
                                <span>App Store</span>
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center justify-center space-x-2 bg-black text-white px-8 py-4 rounded-xl"
                            >
                                <BsGoogle className="text-2xl" />
                                <span>Play Store</span>
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 pt-24 pb-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-white mb-4">
                                CampusMitra
                            </h3>
                            <p className="text-gray-400">
                                Your complete campus community platform for
                                connecting, sharing, and growing together.
                            </p>
                            <div className="flex space-x-4">
                                <motion.a
                                    whileHover={{ scale: 1.1 }}
                                    href="#"
                                    className="text-purple-400 hover:text-purple-300"
                                >
                                    <BsInstagram />
                                </motion.a>
                                <motion.a
                                    whileHover={{ scale: 1.1 }}
                                    href="#"
                                    className="text-purple-400 hover:text-purple-300"
                                >
                                    <BsTwitter />
                                </motion.a>
                                <motion.a
                                    whileHover={{ scale: 1.1 }}
                                    href="#"
                                    className="text-purple-400 hover:text-purple-300"
                                >
                                    <BsFacebook />
                                </motion.a>
                                <motion.a
                                    whileHover={{ scale: 1.1 }}
                                    href="#"
                                    className="text-purple-400 hover:text-purple-300"
                                >
                                    <BsLinkedin />
                                </motion.a>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">
                                Platform
                            </h4>
                            <ul className="space-y-2">
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Features
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Community
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Events
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Mobile App
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">
                                Support
                            </h4>
                            <ul className="space-y-2">
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Help Center
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Safety Center
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Community Guidelines
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Contact Us
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">
                                Legal
                            </h4>
                            <ul className="space-y-2">
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Terms of Service
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        Cookie Policy
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-gray-400 hover:text-purple-400"
                                    >
                                        GDPR
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <p className="text-gray-400 text-sm">
                                © 2025 CampusMitra. All rights reserved.
                            </p>
                            <div className="flex space-x-4 mt-4 md:mt-0">
                                <a
                                    href="#"
                                    className="text-gray-400 hover:text-purple-400 text-sm"
                                >
                                    Privacy
                                </a>
                                <a
                                    href="#"
                                    className="text-gray-400 hover:text-purple-400 text-sm"
                                >
                                    Terms
                                </a>
                                <a
                                    href="#"
                                    className="text-gray-400 hover:text-purple-400 text-sm"
                                >
                                    Cookies
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default CTAandFooter;
