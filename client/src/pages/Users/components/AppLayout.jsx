import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Stories from "./Stories";
import PostsFeed from "./PostsFeed";
import BottomTabs from "./BottomTabs";
import Profile from "./../Profile/Profile";
import { motion, AnimatePresence } from "framer-motion";

export default function AppLayout({ children }) {
    const [activeTab, setActiveTab] = useState("posts");
    const [isOverlayOpen, setIsOverlayOpen] = useState(false);

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 1024);
        };

        window.addEventListener("resize", handleResize);

        // Cleanup
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="bg-gray-900 min-h-screen">
            {/* Navbar always on top */}
            <div className="fixed top-0 left-0 w-full z-[999]">
                <Navbar />
            </div>
            {/* Push content below the navbar */}
            {isMobile ? (
                <main className="pt-16 pb-20 mx-auto max-w-[100%] relative z-10">
                    {children}
                </main>
            ) : (
                <main className="pt-16 pb-20 mx-auto max-w-[650px] relative z-10">
                    {children}
                </main>
            )
            };


            {/* Bottom Tabs (below everything) */}
            <div className="fixed bottom-0 left-0 w-full z-[999]">
                <BottomTabs />
            </div>
        </div>
    );
}
