import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import Button from "../ui/button";
import { FaCalendarAlt } from "react-icons/fa";  // For calendar icon

const initialEvents = [
    {
        id: 1,
        title: "Tech Talk: The Future of AI",
        date: "2025-05-20",
        description: "Join us for an insightful tech talk on the future of Artificial Intelligence.",
        category: "Tech",
        location: "Room 101, Tech Building",
        registered: false,
    },
    {
        id: 2,
        title: "Coding Bootcamp",
        date: "2025-06-15",
        description: "A 3-day hands-on bootcamp for budding developers.",
        category: "Coding",
        location: "Room 202, CodeLab",
        registered: false,
    },
    {
        id: 3,
        title: "Cybersecurity Workshop",
        date: "2025-07-10",
        description: "Learn how to protect your digital life in this workshop.",
        category: "Tech",
        location: "Room 303, Security Lab",
        registered: false,
    },
    {
        id: 4,
        title: "Design Thinking Seminar",
        date: "2025-08-05",
        description: "A seminar on creative problem-solving through design thinking.",
        category: "Design",
        location: "Room 404, Design Studio",
        registered: false,
    },
];

export default function EventsWorkshopsPage() {
    const [events, setEvents] = useState(initialEvents);
    const [selectedCategory, setSelectedCategory] = useState("All");

    const handleRegister = (id) => {
        setEvents(
            events.map((event) =>
                event.id === id ? { ...event, registered: true } : event
            )
        );
    };

    const filteredEvents = selectedCategory === "All"
        ? events
        : events.filter(event => event.category === selectedCategory);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 p-6 md:p-12">
            <h1 className="text-4xl font-bold text-center text-purple-400 mb-10">
                🎉 Events & Workshops
            </h1>

            {/* Category Filter */}
            <div className="mb-6 flex justify-center gap-4">
                {["All", "Tech", "Coding", "Design"].map((category) => (
                    <Button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-lg text-white ${selectedCategory === category
                            ? "bg-purple-600"
                            : "bg-gray-700 hover:bg-purple-700"
                            }`}
                    >
                        {category}
                    </Button>
                ))}
            </div>

            {/* Featured Event */}
            <div className="mb-10 bg-gray-800 p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold text-purple-300 mb-4">
                    Featured Event: {events[0].title}
                </h2>
                <p className="text-gray-400 mb-4">{events[0].description}</p>
                <p className="text-sm text-gray-500 mb-4">Date: {events[0].date}</p>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                    Register for Featured Event
                </Button>
            </div>

            {/* Event List */}
            <div className="flex flex-wrap gap-6 justify-center">
                {filteredEvents.map((event) => (
                    <Card
                        key={event.id}
                        className="bg-gray-800 rounded-2xl shadow-md p-6 transform transition-transform duration-300 hover:scale-105 w-full sm:w-1/1"
                    >
                        <CardContent>
                            <h2 className="text-xl font-semibold text-purple-300 mb-4">
                                {event.title}
                            </h2>
                            <p className="text-gray-400 mb-4">{event.description}</p>
                            <p className="text-sm text-gray-500 mb-4">
                                Date: {event.date} | Location: {event.location}
                            </p>

                            {/* Countdown Timer */}
                            <div className="text-sm text-gray-500 mb-4">
                                Seats Remaining: <span>{new Date(event.date) - new Date()}</span>
                            </div>

                            {/* Register Button */}
                            {!event.registered ? (
                                <Button
                                    onClick={() => handleRegister(event.id)}
                                    className="bg-purple-600 hover:bg-purple-700 text-white w-full"
                                >
                                    Register
                                </Button>
                            ) : (
                                <Button
                                    disabled
                                    className="bg-gray-600 text-white w-full cursor-not-allowed opacity-60"
                                >
                                    ✅ Registered
                                </Button>
                            )}

                        </CardContent>
                    </Card>
                ))}
            </div>

        </div>
    );
}
