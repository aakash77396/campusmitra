import { useState } from "react";
import { BsFillBuildingFill, BsLaptop } from "react-icons/bs";
import { FaUserGraduate } from "react-icons/fa";

const facultyMembers = [
  { name: "Md. Shahid Ahmad", role: "HOD, CSE", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },

  { name: "Prof. Sankalp Sonu", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },

  { name: "Prof. Ankita Sinha", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },

  { name: "Prof. Ravi Kumar", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },

  { name: "Prof. Rajiv Kumar Ranjan", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },

  { name: "Prof. Rakesh Kumar Roshan", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },

  { name: "Prof. Md Arshad Ali", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },

  { name: "Prof. Rohit Kumar", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },

  { name: "Dr. Santar Pal Singh", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },
];

const achievements = [
  { title: "Hackathon Winner", desc: "Our students won Smart India Hackathon 2024." },
  { title: "AI Research Published", desc: "Research paper on AI accepted in IEEE journal." },
  { title: "Success in GATE Examination", desc: "Cracked GATE with a top score, opening doors to higher studies and PSU placements." },
];

export default function CSEBranchPage() {
  return (
    <div className="p-6 bg-gray-800 min-h-screen">
      {/* Hero Section */}
      <div className="bg-blue-700 text-white p-12 rounded-xl shadow-2xl text-center">
        <h1 className="text-4xl font-extrabold">Computer Science & Engineering</h1>
        <p className="mt-4 text-lg text-gray-200">Empowering the future with technology & innovation.</p>
      </div>

      {/* Department Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <div className="bg-white p-8 shadow-lg rounded-xl text-center hover:scale-105 transition-transform">
          <BsLaptop className="text-blue-600 text-5xl mx-auto" />
          <h3 className="text-xl font-semibold mt-4">Modern Labs</h3>
          <p className="text-sm text-gray-600 mt-2">Well-equipped AI, ML, and Cybersecurity labs.</p>
        </div>
        <div className="bg-white p-8 shadow-lg rounded-xl text-center hover:scale-105 transition-transform">
          <FaUserGraduate className="text-green-600 text-5xl mx-auto" />
          <h3 className="text-xl font-semibold mt-4">High Placements</h3>
          <p className="text-sm text-gray-600 mt-2">Top recruiters: Google, Amazon, Infosys, etc.</p>
        </div>
        <div className="bg-white p-8 shadow-lg rounded-xl text-center hover:scale-105 transition-transform">
          <BsFillBuildingFill className="text-yellow-600 text-5xl mx-auto" />
          <h3 className="text-xl font-semibold mt-4">Industry Collaboration</h3>
          <p className="text-sm text-gray-600 mt-2">MoUs with top tech companies and IITs.</p>
        </div>
      </div>

      {/* Faculty Section */}
      <h2 className="text-3xl font-semibold mt-12 text-center text-white">Our Faculty</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
        {facultyMembers.map((faculty, index) => (
          <div key={index} className="bg-white p-6 shadow-lg rounded-xl text-center hover:scale-105 transition-transform">
            <img src={faculty.img} alt={faculty.name} className="w-24 h-24 rounded-full mx-auto border-4 border-blue-500" />
            <h3 className="font-semibold mt-4">{faculty.name}</h3>
            <p className="text-sm text-gray-600 mt-2">{faculty.role}</p>
          </div>
        ))}
      </div>

      {/* Student Achievements */}
      <h2 className="text-3xl font-semibold mt-12 text-center text-white">Student Achievements</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        {achievements.map((achieve, index) => (
          <div key={index} className="bg-white p-6 shadow-lg rounded-xl hover:scale-105 transition-transform">
            <h3 className="font-semibold text-xl">{achieve.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{achieve.desc}</p>
          </div>
        ))}
      </div>
    </div>

  );
}
