import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs"; // Radix UI tabs
import { Card, CardContent } from "../ui/card"; // Your custom Card components

const internships = [
    {
        title: "Web Development Intern",
        company: "CampusMitra",
        location: "Remote",
        deadline: "April 30, 2025",
        type: "Remote",
    },
    {
        title: "UI/UX Design Intern",
        company: "CampusMitra",
        location: "Hybrid (Pune)",
        deadline: "May 5, 2025",
        type: "Hybrid",
    },
];

const jobs = [
    {
        title: "Junior Frontend Developer",
        company: "CampusMitra",
        location: "Remote",
        status: "Open",
    },
    {
        title: "Campus Ambassador",
        company: "CampusMitra",
        location: "Aurangabad",
        status: "Interviewing",
    },
];

const certificates = [
    {
        title: "Resume Building Masterclass",
        duration: "2 Weeks",
        mode: "Online",
    },
    {
        title: "LinkedIn Optimization Bootcamp",
        duration: "3 Weeks",
        mode: "Online",
    },
];

export default function InternshipsAndJobsPage() {
    const [activeTab, setActiveTab] = useState("internships");

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 p-4 md:p-8">
            {/* Updated Header */}
            <h1 className="text-3xl md:text-5xl font-bold mb-8 text-center tracking-tight">
                <span className="text-purple-500">Internships</span> <span className="text-gray-300">&</span> <span className="text-purple-500">Jobs</span> <span className="text-xl">🚀</span>
            </h1>

            <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="w-full">
                <Tabs.List className="grid grid-cols-4 w-full mb-6 gap-4">
                    <Tabs.Trigger
                        value="internships"
                        className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-300 bg-gray-800 py-1 px-2 rounded-lg shadow-md hover:bg-purple-700 hover:text-white transition duration-200"
                    >
                        Internships
                    </Tabs.Trigger>
                    <Tabs.Trigger
                        value="jobs"
                        className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-300 bg-gray-800 py-1 px-2 rounded-lg shadow-md hover:bg-purple-700 hover:text-white transition duration-200"
                    >
                        Jobs
                    </Tabs.Trigger>
                    <Tabs.Trigger
                        value="certificates"
                        className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-300 bg-gray-800 py-1 px-2 rounded-lg shadow-md hover:bg-purple-700 hover:text-white transition duration-200"
                    >
                        Certificate Programs
                    </Tabs.Trigger>
                    <Tabs.Trigger
                        value="applications"
                        className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-300 bg-gray-800 py-1 px-2 rounded-lg shadow-md hover:bg-purple-700 hover:text-white transition duration-200"
                    >
                        My Applications
                    </Tabs.Trigger>
                </Tabs.List>

                <Tabs.Content value="internships">
                    <div className="grid gap-4">
                        {internships.map((intern, idx) => (
                            <Card key={idx} className="bg-gray-800 shadow-md border border-gray-700 hover:shadow-lg hover:border-purple-600 transition-all duration-200 rounded-lg">
                                <CardContent className="p-4">
                                    <h2 className="text-xl font-semibold text-purple-400">{intern.title}</h2>
                                    <p className="text-sm text-gray-400">{intern.company} • {intern.location}</p>
                                    <p className="text-sm mt-2">Deadline: {intern.deadline}</p>
                                    <span className="text-xs bg-purple-900 text-purple-300 px-2 py-1 rounded-full inline-block mt-2">{intern.type}</span>
                                    {/* Apply Button */}
                                    <button className="mt-4 bg-purple-500 text-white py-2 px-4 mx-4 rounded-lg hover:bg-purple-600 transition duration-200">
                                        Apply
                                    </button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </Tabs.Content>

                <Tabs.Content value="jobs">
                    <div className="grid gap-4">
                        {jobs.map((job, idx) => (
                            <Card key={idx} className="bg-gray-800 shadow-md border border-gray-700 hover:shadow-lg hover:border-purple-600 transition-all duration-200 rounded-lg">
                                <CardContent className="p-4">
                                    <h2 className="text-xl font-semibold text-purple-400">{job.title}</h2>
                                    <p className="text-sm text-gray-400">{job.company} • {job.location}</p>
                                    <span className={`text-xs px-2 py-1 rounded-full inline-block mt-2 ${job.status === 'Open' ? 'bg-green-900 text-green-300' : job.status === 'Interviewing' ? 'bg-yellow-900 text-yellow-300' : 'bg-red-900 text-red-300'}`}>{job.status}</span>
                                    {/* Apply Button */}
                                    <button className="mt-4 bg-purple-500 text-white py-2 px-4 mx-4 rounded-lg hover:bg-purple-600 transition duration-200">
                                        Apply
                                    </button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </Tabs.Content>

                <Tabs.Content value="certificates">
                    <div className="grid gap-4">
                        {certificates.map((cert, idx) => (
                            <Card key={idx} className="bg-gray-800 shadow-md border border-gray-700 hover:shadow-lg hover:border-purple-600 transition-all duration-200 rounded-lg">
                                <CardContent className="p-4">
                                    <h2 className="text-lg font-medium text-purple-400">{cert.title}</h2>
                                    <p className="text-sm text-gray-400">Duration: {cert.duration}</p>
                                    <p className="text-sm">Mode: {cert.mode}</p>
                                    {/* Apply Button */}
                                    <button className="mt-4 bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition duration-200">
                                        Apply
                                    </button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </Tabs.Content>

                <Tabs.Content value="applications">
                    <div className="grid gap-4">
                        {/* Demo 1 */}
                        <Card className="bg-gray-800 shadow-md border border-gray-700 hover:shadow-lg hover:border-purple-600 transition-all duration-200 rounded-lg">
                            <CardContent className="p-4">
                                <h2 className="text-xl font-semibold text-purple-400">Web Development Intern</h2>
                                <p className="text-sm text-gray-400">CampusMitra • Remote</p>
                                <p className="text-sm mt-2">Status: <span className="text-green-400">Accepted</span></p>
                                <p className="text-sm mt-2">Deadline: April 30, 2025</p>
                            </CardContent>
                        </Card>

                        {/* Demo 2 */}
                        <Card className="bg-gray-800 shadow-md border border-gray-700 hover:shadow-lg hover:border-purple-600 transition-all duration-200 rounded-lg">
                            <CardContent className="p-4">
                                <h2 className="text-xl font-semibold text-purple-400">Junior Frontend Developer</h2>
                                <p className="text-sm text-gray-400">CampusMitra • Remote</p>
                                <p className="text-sm mt-2">Status: <span className="text-yellow-400">Interviewing</span></p>
                            </CardContent>
                        </Card>

                        {/* Demo 3 */}
                        <Card className="bg-gray-800 shadow-md border border-gray-700 hover:shadow-lg hover:border-purple-600 transition-all duration-200 rounded-lg">
                            <CardContent className="p-4">
                                <h2 className="text-xl font-semibold text-purple-400">UI/UX Design Intern</h2>
                                <p className="text-sm text-gray-400">CampusMitra • Hybrid (Pune)</p>
                                <p className="text-sm mt-2">Status: <span className="text-red-400">Rejected</span></p>
                                <p className="text-sm mt-2">Deadline: May 5, 2025</p>
                            </CardContent>
                        </Card>

                        {/* Demo 4 */}
                        <Card className="bg-gray-800 shadow-md border border-gray-700 hover:shadow-lg hover:border-purple-600 transition-all duration-200 rounded-lg">
                            <CardContent className="p-4">
                                <h2 className="text-xl font-semibold text-purple-400">LinkedIn Optimization Bootcamp</h2>
                                <p className="text-sm text-gray-400">Duration: 3 Weeks</p>
                                <p className="text-sm">Mode: Online</p>
                                <p className="text-sm mt-2">Status: <span className="text-green-400">Completed</span></p>
                            </CardContent>
                        </Card>
                    </div>
                </Tabs.Content>

            </Tabs.Root>
        </div>
    );
}
