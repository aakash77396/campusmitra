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
  
  { name: "Prof. Rohit Kumar", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png"},

  { name: "Dr. Santar Pal Singh", role: "Assistant Professor", img: "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png" },
];

const achievements = [
  { title: "Hackathon Winner", desc: "Our students won Smart India Hackathon 2024." },
  { title: "AI Research Published", desc: "Research paper on AI accepted in IEEE journal." },
  { title: "Success in GATE Examination", desc: "Cracked GATE with a top score, opening doors to higher studies and PSU placements." },
];

 function EEEBranchPage() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white p-10 rounded-lg shadow-lg text-center">
        <h1 className="text-3xl font-bold">Electrical and Electronics Engineering</h1>
        <p className="mt-2 text-lg">Empowering the future with technology & innovation.</p>
      </div>

      {/* Department Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <div className="bg-white p-6 shadow-md rounded-lg text-center">
          <BsLaptop className="text-blue-600 text-4xl mx-auto" />
          <h3 className="text-lg font-semibold mt-2">Modern Labs</h3>
          <p className="text-sm text-gray-600">Well-equipped AI, ML, and Cybersecurity labs.</p>
        </div>
        <div className="bg-white p-6 shadow-md rounded-lg text-center">
          <FaUserGraduate className="text-green-600 text-4xl mx-auto" />
          <h3 className="text-lg font-semibold mt-2">High Placements</h3>
          <p className="text-sm text-gray-600">Top recruiters: Google, Amazon, Infosys, etc.</p>
        </div>
        <div className="bg-white p-6 shadow-md rounded-lg text-center">
          <BsFillBuildingFill className="text-yellow-600 text-4xl mx-auto" />
          <h3 className="text-lg font-semibold mt-2">Industry Collaboration</h3>
          <p className="text-sm text-gray-600">MoUs with top tech companies and IITs.</p>
        </div>
      </div>

      {/* Faculty Section */}
      <h2 className="text-2xl font-semibold mt-10">Our Faculty</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        {facultyMembers.map((faculty, index) => (
          <div key={index} className="bg-white p-4 shadow-md rounded-lg text-center">
            <img src={faculty.img} alt={faculty.name} className="w-20 h-20 rounded-full mx-auto" />
            <h3 className="font-semibold mt-2">{faculty.name}</h3>
            <p className="text-sm text-gray-600">{faculty.role}</p>
          </div>
        ))}
      </div>

      {/* Student Achievements */}
      <h2 className="text-2xl font-semibold mt-10">Student Achievements</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {achievements.map((achieve, index) => (
          <div key={index} className="bg-white p-4 shadow-md rounded-lg">
            <h3 className="font-semibold">{achieve.title}</h3>
            <p className="text-sm text-gray-600">{achieve.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EEEBranchPage;