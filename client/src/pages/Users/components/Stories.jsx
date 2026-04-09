// components/Stories.jsx
import { motion } from "framer-motion";
import { BsPlusCircleFill } from "react-icons/bs";

export default function Stories() {
    const stories = [
        { id: "your-story", name: "Your Story", isYours: true },
        { id: "1", name: "Sarah M", image: "user1.jpg" },
        { id: "2", name: "John D", image: "user2.jpg" },
        // Add more stories...
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-4 px-2"
        >
            {/* <div className="flex overflow-x-auto space-x-4 scrollbar-hide">
                {stories.map((story) => (
                    <motion.div
                        key={story.id}
                        // whileHover={{ scale: 1.05 }}
                        className="flex flex-col items-center space-y-1 flex-shrink-0"
                    >
                        <div className="w-16 h-16 rounded-full border-2 border-purple-500 p-0.5">
                            {story.isYours ? (
                                <div className="relative w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                                    <BsPlusCircleFill className="text-purple-500 text-xl absolute bottom-0 right-0" />
                                </div>
                            ) : (
                                <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                            )}
                        </div>
                        <span className="text-xs text-gray-300">
                            {story.name}
                        </span>
                    </motion.div>
                ))}
            </div> */}
        </motion.div>
    );
}
