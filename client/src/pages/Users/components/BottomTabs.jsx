// import { BiHomeAlt, BiMoviePlay, BiUser, BiGroup } from 'react-icons/bi';
// import { BsPlusSquare } from 'react-icons/bs';
// import { motion } from 'framer-motion';
// import { NavLink } from 'react-router-dom';

// export default function BottomTabs({ activeTab, setActiveTab }) {
//   const tabs = [
//     { id: 'posts', icon: BiHomeAlt, label: 'Posts', links:'/' },
//     { id: 'reels', icon: BiMoviePlay, label: 'Reels', links:'/reel' },
//     { id: 'create', icon: BsPlusSquare, label: 'Create', links:'/create' },
//     { id: 'friends', icon: BiGroup, label: 'Friends', links:'/friends' },
//     { id: 'profile', icon: BiUser, label: 'Profile', links:'/profile' }
//   ];

//   return (
//     <div className="fixed bottom-0 w-full bg-gray-900/95 backdrop-blur-md border-t border-gray-800 z-50">
//       <div className="max-w-[600px] mx-auto px-4">
//         <div className="flex justify-between items-center h-16">
//           {tabs.map((tab) => (
//             {/** navlink work very well */}
//             <motion.button
//               key={tab.id}
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setActiveTab(tab.id)}
//               className={`flex flex-col items-center space-y-1 ${
//                 activeTab === tab.id ? 'text-purple-400' : 'text-gray-400'
//               }`}
//             >
//               {tab.id === 'create' ? (
//                 <div className="relative">
//                   <tab.icon className="text-2xl" />
//                   <motion.div
//                     className="absolute inset-0 bg-purple-500 rounded-lg opacity-20"
//                     animate={{
//                       scale: [1, 1.2, 1],
//                       opacity: [0.2, 0.4, 0.2],
//                     }}
//                     transition={{
//                       duration: 2,
//                       repeat: Infinity,
//                     }}
//                   />
//                 </div>
//               ) : (
//                 <tab.icon className="text-2xl" />
//               )}
//               <span className="text-xs">{tab.label}</span>
//             </motion.button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

import { BiHomeAlt, BiMoviePlay, BiUser, BiGroup } from "react-icons/bi";
import { BsPlusSquare } from "react-icons/bs";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

export default function BottomTabs() {
    const tabs = [
        { id: "posts", icon: BiHomeAlt, label: "Posts", link: "/" },
        { id: "reels", icon: BiMoviePlay, label: "Reels", link: "/reels" },
        { id: "create", icon: BsPlusSquare, label: "Create", link: "/create" },
        { id: "friends", icon: BiGroup, label: "Friends", link: "/friends" },
        { id: "profile", icon: BiUser, label: "Profile", link: "/profile" },
    ];

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 1024);
        };

        window.addEventListener("resize", handleResize);

        // Cleanup
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return isMobile ? (
        <div className="fixed bottom-0 w-full bg-gray-900/95 backdrop-blur-md border-t border-gray-800 z-50">
            <div className="max-w-[700px] mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {tabs.map((tab) => (
                        <NavLink
                            key={tab.id}
                            to={tab.link}
                            className={({ isActive }) =>
                                `flex flex-col items-center space-y-1 transition-all ${isActive
                                    ? "text-purple-400"
                                    : "text-gray-400"
                                }`
                            }
                        >
                            {tab.id === "create" ? (
                                <div className="relative">
                                    <tab.icon className="text-2xl" />
                                    <motion.div
                                        className="absolute inset-0 bg-purple-500 rounded-lg opacity-20"
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            opacity: [0.2, 0.4, 0.2],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                        }}
                                    />
                                </div>
                            ) : (
                                <tab.icon className="text-2xl" />
                            )}
                            <span className="text-xs">{tab.label}</span>
                        </NavLink>
                    ))}
                </div>
            </div>
        </div>
    ) : (
        <div className="fixed bottom-0 w-full bg-gray-900/95 backdrop-blur-md border-t border-gray-800 z-50">
            <div className="max-w-[650px] mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {tabs.map((tab) => (
                        <NavLink
                            key={tab.id}
                            to={tab.link}
                            className={({ isActive }) =>
                                `flex flex-col items-center space-y-1 transition-all ${isActive
                                    ? "text-purple-400"
                                    : "text-gray-400"
                                }`
                            }
                        >
                            {tab.id === "create" ? (
                                <div className="relative">
                                    <tab.icon className="text-2xl" />
                                    <motion.div
                                        className="absolute inset-0 bg-purple-500 rounded-lg opacity-20"
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            opacity: [0.2, 0.4, 0.2],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                        }}
                                    />
                                </div>
                            ) : (
                                <tab.icon className="text-2xl" />
                            )}
                            <span className="text-xs">{tab.label}</span>
                        </NavLink>
                    ))}
                </div>
            </div>
        </div>
    );
};
