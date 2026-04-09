// import { useRef, useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { MdOutlineKeyboardDoubleArrowDown, MdOutlineKeyboardDoubleArrowUp } from "react-icons/md";

// export default function LandingPage() {
//     const signupRef = useRef(null);
//     const [animateArrow, setAnimateArrow] = useState(false);

//     useEffect(() => {
//         // Hide bounce animation after a few seconds
//         const timer = setTimeout(() => setShowBounce(false), 3000);
//         return () => clearTimeout(timer);
//     }, []);

//     const scrollToSignup = () => {
//         signupRef.current?.scrollIntoView({ behavior: "smooth" });
//     };

//     const scrollToTop = () => {
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     const cardVariants = {
//         hidden: { opacity: 0, y: 30 },
//         visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
//     };

//     return (
//         <div className=" bg-gray-100 text-gray-900">
//             {/* Hero Section */}
//             <section className="flex flex-col items-center justify-center text-center py-10 bg-gray-900 text-slate-200">
//                 <div className="text-center">
//                     <motion.h1
//                         className="text-5xl font-bold mb-4"
//                         initial={{ x: -50, opacity: 0 }}
//                         animate={{ x: 0, opacity: 1 }}
//                         transition={{ duration: 1, ease: "easeOut" }}
//                     >
//                         Welcome to CampusMitra
//                     </motion.h1>

//                     <motion.p
//                         className="text-lg max-w-2xl mx-auto"
//                         initial={{ x: 50, opacity: 0 }}
//                         animate={{ x: 0, opacity: 1 }}
//                         transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
//                     >
//                         Connect with college students, share fun activities, and build your community!
//                     </motion.p>
//                 </div>
//                 {/* Image and Scroll Button in a flex container */}
//                 <div className="flex items-center gap-4 mt-6">
//                     <motion.img
//                         src="https://res.cloudinary.com/dpzggvd6q/image/upload/v1738942263/cwstyg4elyshanleoioo.webp"
//                         alt="logo"
//                         className="w-[15rem] p-5 rounded-full"
//                         initial={{ y: -10, opacity: 0 }}
//                         animate={{ y: 0, opacity: 1 }}
//                         transition={{ duration: 1, ease: "easeOut" }}
//                         whileHover={{ scale: 1.1, rotate: 2 }}
//                         whileTap={{ scale: 0.9 }}
//                     />

//                     <motion.button
//                         className="bg-gray-800 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-md hover:bg-gray-700"
//                         onClick={scrollToSignup}
//                         initial={{ opacity: 0, y: -20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 1, ease: "easeOut" }}
//                         whileHover={{ scale: 1.1 }}
//                     >
//                         Scroll Down
//                         <MdOutlineKeyboardDoubleArrowDown className="text-xl" />
//                     </motion.button>
//                 </div>
//             </section>

//             {/* Features Section */}
//             <motion.section
//                 className="py-16 px-6 grid md:grid-cols-3 gap-8"
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ staggerChildren: 0.3 }}
//             >
//                 <motion.div variants={cardVariants}>
//                     <FeatureCard title="Connect" description="Meet and interact with students from various colleges and universities." />
//                 </motion.div>

//                 <motion.div variants={cardVariants}>
//                     <FeatureCard title="Share" description="Post updates, images, and fun activities from your campus life." />
//                 </motion.div>

//                 <motion.div variants={cardVariants}>
//                     <FeatureCard title="Explore" description="Discover events, trends, and opportunities happening around you." />
//                 </motion.div>
//             </motion.section>

//             {/* Testimonials */}
//             <motion.section
//                 className="py-16 bg-gray-200 text-center"
//                 initial="hidden"
//                 animate="visible"
//                 transition={{ staggerChildren: 0.3 }}
//             >
//                 {/* Animated Heading */}
//                 <motion.h2
//                     className="text-3xl font-bold mb-6"
//                     initial={{ opacity: 0, y: -20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 1, ease: "easeOut" }}
//                 >
//                     What Students Say
//                 </motion.h2>

//                 {/* Animated Testimonial Cards */}
//                 <div className="flex flex-wrap justify-center gap-6">
//                     <motion.div variants={cardVariants}>
//                         <TestimonialCard name="Amit" text="CampusMitra helped me connect with amazing people!" />
//                     </motion.div>

//                     <motion.div variants={cardVariants}>
//                         <TestimonialCard name="Priya" text="Great platform to share our college moments!" />
//                     </motion.div>
//                 </div>
//             </motion.section>

//             {/* CTA Section */}
//             <motion.section
//                 ref={signupRef}
//                 className="py-16 text-center"
//                 id="signup"
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 1, ease: "easeOut" }}
//             >
//                 {/* Animated Heading */}
//                 <motion.h2
//                     className="text-3xl font-bold"
//                     initial={{ opacity: 0, y: -20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
//                 >
//                     Join the CampusMitra Community
//                 </motion.h2>

//                 {/* Animated Paragraph */}
//                 <motion.p
//                     className="mt-4 text-lg"
//                     initial={{ opacity: 0, y: -10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
//                 >
//                     Start sharing and connecting today!
//                 </motion.p>
//                 {/* Scroll Up Button (Fixed at bottom-right) */}
//             <motion.button
//                 className="fixed bottom-5 right-5 bg-gray-800 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-md hover:bg-gray-700"
//                 onClick={scrollToTop}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 1, ease: "easeOut" }}
//                 whileHover={{ scale: 1.1 }}
//             >
//                 Scroll Up
//                 <MdOutlineKeyboardDoubleArrowUp className="text-xl" />
//             </motion.button>

//                 {/* Animated Button with Moving Arrow */}
//                 <button
//                     className="mt-6 mx-auto bg-gray-800 text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-gray-700 flex items-center gap-2"
//                     onClick={() => {
//                         setAnimateArrow(true);
//                         setTimeout(() => setAnimateArrow(false), 2000); // Reset after 2s
//                     }}
//                 >
//                     Sign Up Now
//                     <motion.div
//                         animate={animateArrow ? { y: 20 } : { y: 0 }} // Moves down 20px
//                         transition={{ duration: 2, ease: "easeInOut" }}
//                     >
//                         <MdOutlineKeyboardDoubleArrowDown className="inline-block" />
//                     </motion.div>
//                 </button>
//             </motion.section>
//         </div>
//     );
// }

// function FeatureCard({ title, description }) {
//     return (
//         <div className="p-6 bg-white rounded-lg shadow-lg text-center">
//             <h3 className="text-2xl font-semibold mb-2">{title}</h3>
//             <p>{description}</p>
//         </div>
//     );
// }

// function TestimonialCard({ name, text }) {
//     return (
//         <div className="p-6 bg-white rounded-lg shadow-lg max-w-sm">
//             <p className="italic">"{text}"</p>
//             <p className="mt-2 font-semibold">- {name}</p>
//         </div>
//     );
// }

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    MdOutlineKeyboardDoubleArrowDown,
    MdOutlineKeyboardDoubleArrowUp,
} from "react-icons/md";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";
import { BsArrowRightShort } from "react-icons/bs";
import { FiClock, FiUser } from "react-icons/fi";

export default function LandingPage({ handleLogin }) {
    return (
        <>
            <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-100"></div>
        </>
    );
}
