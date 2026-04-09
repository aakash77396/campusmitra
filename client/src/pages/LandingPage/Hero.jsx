// import { motion } from "framer-motion";

// import { useEffect,useState } from "react";
// import { BsArrowRightShort } from "react-icons/bs";
// import { FiClock,FiUser } from "react-icons/fi";

// export default function LandingPageHero(){

//     const [animateArrow, setAnimateArrow] = useState(false);

//     useEffect(() => {
//         const timer = setTimeout(() => setAnimateArrow(false), 3000);
//         return () => clearTimeout(timer);
//     }, []);

//     return (
//         <>

//                         <header className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">

//             <div className="absolute inset-0 opacity-5"
//                  style={{
//                    backgroundImage: 'radial-gradient(circle at center center, rgb(107, 33, 168), rgb(107, 33, 168) 3px, transparent 3px, transparent 100%)',
//                    backgroundSize: '20px 20px'
//                  }}>
//             </div>

//                   <div className="container mx-auto px-4 relative">
//                     <div className="grid md:grid-cols-2 gap-12 items-center">
//                       {/* Content Column */}
//                       <motion.div
//                         className="space-y-8"
//                         initial={{ opacity: 0, x: -50 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.8 }}
//                       >
//                         <div className="space-y-6">
//                           {/* Status Indicators */}
//                           <div className="flex items-center space-x-4">
//                             <motion.div
//                               className="flex items-center space-x-2"
//                               initial={{ opacity: 0, y: 20 }}
//                               animate={{ opacity: 1, y: 0 }}
//                               transition={{ delay: 0.2 }}
//                             >
//                               <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
//                               <span className="text-purple-400 font-medium">Online Now</span>
//                             </motion.div>
//                             <motion.div
//                               className="flex items-center space-x-2"
//                               initial={{ opacity: 0, y: 20 }}
//                               animate={{ opacity: 1, y: 0 }}
//                               transition={{ delay: 0.3 }}
//                             >
//                               <div className="w-3 h-3 bg-purple-500/50 rounded-full animate-pulse"></div>
//                               <span className="text-purple-400/80 font-medium">24/7 Support</span>
//                             </motion.div>
//                           </div>

//                           {/* Main Heading */}
//                           <motion.h1
//                             className="text-5xl md:text-6xl font-bold text-white leading-tight"
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: 0.4 }}
//                           >
//                             Connect with
//                             <span className="relative mx-2">
//                               <span className="text-purple-400">Campus</span>
//                               <motion.span
//                                 className="absolute -bottom-2 left-0 w-full h-1 bg-purple-400/30 rounded-full"
//                                 initial={{ width: 0 }}
//                                 animate={{ width: "100%" }}
//                                 transition={{ delay: 0.8, duration: 0.8 }}
//                               ></motion.span>
//                             </span>
//                             <br />Community
//                           </motion.h1>

//                           {/* Description */}
//                           <motion.p
//                             className="text-gray-300 text-xl leading-relaxed"
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: 0.5 }}
//                           >
//                             Share experiences, connect with peers, and build lasting relationships.
//                             <span className="block font-semibold text-white mt-2">Join thousands of students already on board.</span>
//                           </motion.p>

//                           {/* CTA Buttons */}
//                           <motion.div
//                             className="flex items-center space-x-4"
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: 0.6 }}
//                           >
//                             <motion.button
//                               className="group relative bg-purple-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-purple-700 transition-all duration-300 transform hover:-translate-y-1"
//                               whileHover={{ scale: 1.05 }}
//                               whileTap={{ scale: 0.95 }}
//                             >
//                               <span className="flex items-center space-x-2">
//                                 <span>Get Started</span>
//                               </span>
//                               <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
//                             </motion.button>

//                             <motion.a
//                               href="#learn-more"
//                               className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
//                               whileHover={{ x: 5 }}
//                             >
//                               <span>Learn more</span>
//                               <BsArrowRightShort className="text-2xl" />
//                             </motion.a>
//                           </motion.div>

//                           {/* Stats */}
//                           <motion.div
//                             className="flex items-center space-x-6 pt-8"
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: 0.7 }}
//                           >
//                             <div className="flex -space-x-4">
//                               {[1, 2, 3].map((_, index) => (
//                                 <motion.div
//                                   key={index}
//                                   className="w-12 h-12 rounded-full bg-purple-900/50 border-2 border-purple-500/30 flex items-center justify-center"
//                                   initial={{ opacity: 0, scale: 0 }}
//                                   animate={{ opacity: 1, scale: 1 }}
//                                   transition={{ delay: 0.8 + index * 0.1 }}
//                                 >
//                                   {index === 2 ? (
//                                     <span className="text-sm font-medium text-purple-300">500+</span>
//                                   ) : (
//                                     <FiUser className="text-purple-400" />
//                                   )}
//                                 </motion.div>
//                               ))}
//                             </div>
//                             <div className="text-sm text-gray-300">
//                               <strong className="block text-white">Growing Community</strong>
//                               Join 10,000+ active students
//                             </div>
//                           </motion.div>
//                         </div>
//                       </motion.div>

//                       {/* Image Column */}
//                       <motion.div
//                         className="relative"
//                         initial={{ opacity: 0, x: 50 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.8 }}
//                       >
//                         <div className="relative z-10">
//                           <motion.img
//                             src="https://res.cloudinary.com/dpzggvd6q/image/upload/v1738942263/cwstyg4elyshanleoioo.webp"
//                             alt="Campus Community"
//                             className="w-full h-auto rounded-2xl shadow-2xl"
//                             whileHover={{ scale: 1.05 }}
//                             transition={{ duration: 0.5 }}
//                           />

//                           {/* Stats Card */}
//                           <motion.div
//                             className="absolute -bottom-6 -left-6 bg-gray-800/95 backdrop-blur-md p-6 rounded-xl border border-purple-500/20 shadow-xl"
//                             initial={{ opacity: 0, scale: 0.8 }}
//                             animate={{ opacity: 1, scale: 1 }}
//                             transition={{ delay: 1 }}
//                           >
//                             <div className="flex items-center space-x-4">
//                               <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
//                                 <FiClock className="text-purple-400 text-2xl" />
//                               </div>
//                               <div>
//                                 <div className="text-2xl font-bold text-white">24/7</div>
//                                 <div className="text-purple-400 text-sm">Always Available</div>
//                               </div>
//                             </div>
//                           </motion.div>
//                         </div>

//                         {/* Background Decorative Elements */}
//                         <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-purple-500/50 rounded-full filter blur-3xl"></div>
//                         <div className="absolute -top-10 -left-10 w-64 h-64 bg-purple-500/50 rounded-full filter blur-3xl"></div>
//                       </motion.div>
//                     </div>
//                   </div>
//                 </header>
//         </>
//     )
// }

import { useEffect, useState } from "react";
import {
    BsArrowRightShort,
    BsHeart,
    BsShare,
    BsChatDots,
} from "react-icons/bs";
import { FiClock, FiUser } from "react-icons/fi";
import { motion } from "framer-motion";

export default function LandingPageHero() {
    const [animateArrow, setAnimateArrow] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setAnimateArrow(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <header className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at center center, rgb(107, 33, 168), rgb(107, 33, 168) 3px, transparent 3px, transparent 100%)",
                    backgroundSize: "20px 20px",
                }}
            />

            <div className="max-w-7xl mx-auto px-4 relative">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        className="space-y-8"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="space-y-6">
                            <div className="flex items-center space-x-4">
                                <motion.div
                                    className="flex items-center space-x-2"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                                    <span className="text-purple-400 font-medium">
                                        Live Feed
                                    </span>
                                </motion.div>
                                <motion.div
                                    className="flex items-center space-x-2"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <div className="w-3 h-3 bg-purple-500/50 rounded-full animate-pulse" />
                                    <span className="text-purple-400/80 font-medium">
                                        500+ Online
                                    </span>
                                </motion.div>
                            </div>

                            <motion.h1
                                className="text-5xl md:text-6xl font-bold text-white leading-tight"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                Your Campus
                                <span className="relative mx-2">
                                    <span className="text-purple-400">
                                        Story
                                    </span>
                                    <motion.span
                                        className="absolute -bottom-2 left-0 w-full h-1 bg-purple-400/30 rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: "100%" }}
                                        transition={{
                                            delay: 0.8,
                                            duration: 0.8,
                                        }}
                                    />
                                </span>
                                <br />
                                Starts Here
                            </motion.h1>

                            <motion.p
                                className="text-gray-300 text-xl leading-relaxed"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                Share your moments, connect with classmates, and
                                make your college experience unforgettable.
                                <span className="block font-semibold text-white mt-2">
                                    Your authentic campus community awaits.
                                </span>
                            </motion.p>

                            <motion.div
                                className="flex items-center space-x-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                            >
                                <motion.button
                                    className="group relative bg-purple-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-purple-700 transition-all duration-300 transform hover:-translate-y-1"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="flex items-center space-x-2">
                                        <span>Join Community</span>
                                    </span>
                                    <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                                </motion.button>

                                <motion.a
                                    href="#explore"
                                    className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                                    whileHover={{ x: 5 }}
                                >
                                    <span>Explore Feed</span>
                                    <BsArrowRightShort className="text-2xl" />
                                </motion.a>
                            </motion.div>

                            <motion.div
                                className="flex items-center space-x-6 pt-8"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                            >
                                <div className="flex -space-x-4">
                                    {[1, 2, 3, 4].map((_, index) => (
                                        <motion.div
                                            key={index}
                                            className="w-12 h-12 rounded-full bg-purple-900/50 border-2 border-purple-500/30 flex items-center justify-center"
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{
                                                delay: 0.8 + index * 0.1,
                                            }}
                                        >
                                            <FiUser className="text-purple-400" />
                                        </motion.div>
                                    ))}
                                </div>
                                <div className="text-sm text-gray-300">
                                    <strong className="block text-white">
                                        Active Community
                                    </strong>
                                    1000+ posts shared today
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="relative h-[600px]"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            className="absolute top-28 right-[-25px] w-80 bg-gray-800/95 backdrop-blur-md rounded-xl overflow-hidden shadow-xl"
                            initial={{ rotate: 0 }}
                            animate={{ rotate: -3 }}
                            whileHover={{ scale: 1.02, rotate: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <img
                                src="https://english.news.cn/20240118/8f6e890075784cbdbdb9cfdb04295da3/a84f247a7f0445289ab6412262c02adb.jpg"
                                alt="Campus Event"
                                className="w-full h-94 object-cover"
                            />
                            <div className="p-4 space-y-3">
                                <h3 className="text-white font-semibold">
                                    Campus Spring Festival 🎉
                                </h3>
                                <p className="text-gray-300 text-sm">
                                    Join us for the biggest event of the year!
                                </p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-4">
                                        <motion.button
                                            whileHover={{ scale: 1.2 }}
                                            className="text-purple-400 hover:text-purple-300"
                                        >
                                            <BsHeart className="text-xl" />
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.2 }}
                                            className="text-purple-400 hover:text-purple-300"
                                        >
                                            <BsChatDots className="text-xl" />
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.2 }}
                                            className="text-purple-400 hover:text-purple-300"
                                        >
                                            <BsShare className="text-xl" />
                                        </motion.button>
                                    </div>
                                    <span className="text-purple-400 text-sm">
                                        2m ago
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="absolute top-44 left-0 w-80 bg-gray-800/95 backdrop-blur-md rounded-xl overflow-hidden shadow-xl"
                            initial={{ rotate: 0 }}
                            animate={{ rotate: 3 }}
                            whileHover={{ scale: 1.02, rotate: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <img
                                src="https://www.collegefashion.net/wp-content/uploads/2021/03/study-group-thumb.png"
                                alt="Study Group"
                                className="w-full h-94 object-cover"
                            />
                            <div className="p-4 space-y-3">
                                <h3 className="text-white font-semibold">
                                    Study Group Formation 📚
                                </h3>
                                <p className="text-gray-300 text-sm">
                                    Looking for study buddies for finals!
                                </p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-4">
                                        <motion.button
                                            whileHover={{ scale: 1.2 }}
                                            className="text-purple-400 hover:text-purple-300"
                                        >
                                            <BsHeart className="text-xl" />
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.2 }}
                                            className="text-purple-400 hover:text-purple-300"
                                        >
                                            <BsChatDots className="text-xl" />
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.2 }}
                                            className="text-purple-400 hover:text-purple-300"
                                        >
                                            <BsShare className="text-xl" />
                                        </motion.button>
                                    </div>
                                    <span className="text-purple-400 text-sm">
                                        5m ago
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="absolute -top-10 -right-10 w-64 h-64 bg-purple-500/30 rounded-full filter blur-3xl"
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.3, 0.5, 0.3],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                            }}
                        />
                        <motion.div
                            className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-500/30 rounded-full filter blur-3xl"
                            animate={{
                                scale: [1.2, 1, 1.2],
                                opacity: [0.5, 0.3, 0.5],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                            }}
                        />
                    </motion.div>
                </div>
            </div>
        </header>
    );
}
