import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

const eventImages = [
  "https://rrsdce.wordpress.com/wp-content/uploads/2019/10/img_20190807_200315_109.jpg",  // Replace with actual image URLs

  "https://world-schools.com/wp-content/uploads/2023/01/IMG-Academy-cover-WS.webp",

  "https://images.unsplash.com/photo-1520209759809-a9bcb6cb3241?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1nfGVufDB8fDB8fHww",
];

const RRSDCE = () => {
  const navigate = useNavigate();

  // Function to handle navigation
  const handleNavigation = (branch) => {
    if (branch === "CSE") navigate("/college/rrsdcebegusarai/cse"); // Redirects to CSE page
    if (branch === "EEE") navigate("/college/rrsdcebegusarai/eee"); // Redirects to EEE page
    if (branch === "MECH") navigate("/college/rrsdcebegusarai/mech"); // Redirects to MECH page
    if (branch === "DS") navigate("/college/rrsdcebegusarai/ds"); // Redirects to DS page
    if (branch === "CHE") navigate("/college/rrsdcebegusarai/che"); // Redirects to CHE page
    if (branch === "CIVIL") navigate("/college/rrsdcebegusarai/civil"); // Redirects to CIVIL page
  };

  const [selectedGroup, setSelectedGroup] = useState(null);

  const groupDescriptions = {
    Sports: "Engage in various sports activities, tournaments, and fitness programs.",
    "Samvaad Srijan Samiti": "A platform for debate, discussion, and literary excellence.",
    "Talent Hub Society": "Showcase and enhance your creative and artistic skills.",
    NSS: "Join social service initiatives and contribute to the community.",
  };

  // notice sliding top to bottom
  const noticeRef = useRef(null);

  useEffect(() => {
    const notices = noticeRef.current;
    if (!notices) return;

    let scrollAmount = 0;
    const speed = 10; // Adjust speed (Lower = Faster)

    const scrollNotices = () => {
      scrollAmount += 1;
      if (scrollAmount >= notices.scrollHeight / 2) {
        scrollAmount = 0;
      }
      notices.scrollTop = scrollAmount;
    };

    const interval = setInterval(scrollNotices, speed);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-indigo-700 shadow-lg p-6 text-center text-white rounded-b-2xl">
        <h1 className="text-3xl font-extrabold drop-shadow-md">
          Rashtrakavi Ramdhari Singh Dinkar College of Engineering, Begusarai
        </h1>
        <p className="text-md mt-2 text-gray-200 font-medium tracking-wide">
          🎓 AKU Ranking 1 | 🚀 Campus Mitra
        </p>
      </header>


      {/* Slider */}
      <div className="mt-4 bg-gray-300 h-40 rounded-lg shadow-md overflow-hidden">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{ delay: 3000 }}
          loop={true}
          className="w-full h-full"
        >
          {eventImages.map((img, index) => (
            <SwiperSlide key={index}>
              <img src={img} alt={`Event ${index + 1}`} className="w-full h-40 object-cover" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>


      {/* Principal's Message Section */}
      <h1 className="mt-10 text-3xl font-bold text-center text-gray-800">
        📢 Principal's Message
      </h1>

      <div className="grid grid-cols-1 gap-6 mt-6">
        <div className="bg-white p-6 shadow-lg rounded-xl flex items-center space-x-6 border border-gray-200 hover:shadow-2xl transition-shadow duration-300">
          {/* Principal's Image */}
          <img
            src="#"
            alt="Principal"
            onError={(e) => (e.target.src = "https://png.pngtree.com/png-vector/20220709/ourmid/pngtree-businessman-user-avatar-wearing-suit-with-red-tie-png-image_5809521.png")}
            className="w-24 h-24 rounded-full border-4 border-gray-300 object-cover"
          />

          {/* Principal's Message Content */}
          <div className="w-[80%]">
            <h3 className="text-xl font-semibold text-gray-700">Principal's Message</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              "Education is the key to success. We strive for excellence and innovation in every aspect of learning. Our institution is committed to nurturing bright minds for a better tomorrow."
            </p>
          </div>
        </div>
      </div>




      {/* Chat-like Notice Board */}
      <div className="mt-6 bg-white p-6 shadow-md rounded-lg">
        <h3 className="font-semibold text-gray-800">📜 Notice Board</h3>

        {/* Notice Box with Auto-Scroll */}
        <div
          ref={noticeRef}
          className="mt-3 bg-gray-200 p-4 rounded-lg h-32 overflow-hidden relative"
          style={{ scrollBehavior: "smooth" }}
        >
          <div className="space-y-3 animate-scroll">
            <p className="text-sm text-gray-700">📢 #1: Important announcement...</p>
            <p className="text-sm text-gray-700">📅 #2: Exam schedule updated...</p>
            <p className="text-sm text-gray-700">🎓 #3: New internship opportunities...</p>
            <p className="text-sm text-gray-700">📢 #4: Campus recruitment drive...</p>
            <p className="text-sm text-gray-700">🔔 #5: Holiday notice...</p>
            <p className="text-sm text-gray-700">✨ #6: Annual Fest registration open...</p>
          </div>
        </div>
      </div>




      {/* Branch Section */}
      <div className="p-6">
        <h1 className="mt-5 text-2xl font-bold">Departments</h1>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mt-6">
          {["CSE", "EEE", "MECH", "DS", "CHE", "CIVIL"].map((branch) => (
            <div
              key={branch}
              onClick={() => handleNavigation(branch)}
              className="bg-white p-4 shadow-md rounded-lg text-center cursor-pointer hover:bg-gray-100 transition"
            >
              <h2 className="text-lg font-semibold text-purple-600">{branch}</h2>
              <p className="text-sm text-gray-500">Activities</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Groups Section */}
        <h1 className="text-2xl font-bold mb-4 text-center">Groups</h1>
        <div className="grid grid-cols-3 gap-4">
          {Object.keys(groupDescriptions).map((group) => (
            <div
              key={group}
              className="bg-white p-4 shadow-md rounded-lg text-center cursor-pointer transition-transform transform hover:scale-105"
              onMouseEnter={() => setSelectedGroup(group)}
              onMouseLeave={() => setSelectedGroup(null)}
              onClick={() => setSelectedGroup(group)}
            >
              <h2 className="text-lg font-semibold text-purple-600">{group}</h2>
              <p className="text-sm text-gray-500">Activities</p>
            </div>
          ))}
        </div>

        {/* Display Group Description */}
        {selectedGroup && (
          <div className="mt-6 p-4 bg-gray-800 text-white text-center rounded-lg shadow-lg">
            <h3 className="text-xl font-bold">{selectedGroup}</h3>
            <p className="text-sm">{groupDescriptions[selectedGroup]}</p>
          </div>
        )}
      </div>

      {/* Campus Facilities Section */}
      <h1 className="mt-5">Campus Facilities</h1>
      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          { name: "Hostels (3)", available: true },
          { name: "Library", available: true },
          { name: "ATM", available: true },
          { name: "Cricket Ground", available: true },
          { name: "Sudha", available: true },
          { name: "Medical", available: true },
          { name: "Wi-Fi", available: true },
          { name: "Canteen", available: false },
          { name: "Zym", available: false }
        ].map((facility) => (
          <div key={facility.name} className="bg-white p-4 shadow-md rounded-lg text-center">
            <h2 className="text-lg font-semibold text-purple-600">{facility.name}</h2>
            <p className="text-sm text-gray-500">{facility.available ? "✅" : "❌"}</p>
          </div>
        ))}
      </div>


      {/* Meet Your Peers Section */}
      <h1 className="mt-5">Meet Your Peers</h1>
      <div className="mt-6 overflow-x-auto whitespace-nowrap">
        <div className="flex space-x-4">
          {["Aakash", "Ritu", "Rahul", "Prakash", "Sonu"].map((student) => (
            <div
              key={student}
              className="bg-white p-6 shadow-md rounded-lg flex items-center space-x-4 min-w-[200px]"
            >
              <img
                src="#"
                alt="img"
                onError={(e) => (e.target.src = "https://img.freepik.com/free-psd/3d-illustration-person-with-sunglasses_23-2149436188.jpg")}
                className="w-20 h-20 rounded-full bg-gray-500"
              />
              <h3 className="font-semibold text-purple-600">{student}</h3>
            </div>
          ))}
        </div>
      </div>


      {/* Successful Alumni Section */}
      <h1 className="mt-5"> Successful Alumni</h1>
      <div className="grid grid-cols-2 gap-4 mt-6">
        {["Placement List", "Startup Idea"].map((branch) => (
          <div key={branch} className="bg-white p-4 shadow-md rounded-lg text-center">
            <h2 className="text-lg font-semibold text-purple-600">{branch}</h2>
            <p className="text-sm text-gray-500"> Activities</p>
          </div>
        ))}
      </div>


      {/* Rating & Feedback */}
      <div className="mt-6 bg-white p-6 shadow-md rounded-lg text-center">
        <h3 className="font-semibold text-purple-600">Rate the College</h3>
        <p className="mt-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 text-lg animate-pulse">
          ⭐⭐⭐⭐⭐
        </p>

        <button
          className="mt-3 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-md transition-transform transform hover:scale-105 hover:from-purple-600 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onClick={() => window.open("https://forms.gle/fd9ux7pfQKq9c9Tx9", "_blank")}>
          Submit Feedback
        </button>


      </div>

      {/* Contact & Navigation */}
      <div className="mt-6 bg-white p-6 shadow-md rounded-lg border-l-4 border-blue-500">
        <h3 className="font-semibold text-lg text-blue-600 flex items-center gap-2">
          📍 How to Reach
        </h3>
        <p className="text-sm text-gray-700 mt-2">🚉 Station → 🚌 Bus → 🎓 College</p>
        <p className="text-sm text-gray-700 mt-1">🏛️ Rashtrakavi Ramdhari Singh Dinkar College of Engineering, Begusarai</p>
        <p className="text-sm text-gray-700">📍 Address: <span className="font-semibold">Jubli Petrol Pump,Singhaul, Begusarai, Bihar - 851134</span></p>
        <p className="text-sm text-gray-700 mt-1">📞 Contact: +91 XXXXXXXXXX</p>
      </div>


    </div>
  );
};

export default RRSDCE;
