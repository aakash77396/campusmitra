import React, { useState, useEffect } from "react";
import {
  X,
  LogOut,
  TrendingUp,
  BookOpen,
  CheckCircle,
  Briefcase,
  ShoppingCart,
  Smile,
  BarChart,
  MessageCircle,
  Calendar,
  Ghost,
} from "lucide-react";
import { logout } from "../../store/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

const menuItems = [
  { name: "Trending / Leadership", icon: <TrendingUp size={20} />, route: "/trending" },
  { name: "Library", icon: <BookOpen size={20} />, route: "/library" },
  { name: "FocusPad", icon: <Ghost size={20} />, route: "/focuspad" },
  { name: "Internships & Jobs", icon: <Briefcase size={20} />, route: "/internship" },
  { name: "Campus Marketplace", icon: <ShoppingCart size={20} />, route: "/marketplace" },
  { name: "Verified", icon: <CheckCircle size={20} />, route: "/verified" },
  { name: "Memes & Fun", icon: <Smile size={20} />, route: "/memes" },
  { name: "Poll & Survey", icon: <BarChart size={20} />, route: "/polls" },
  { name: "Events & Workshops", icon: <Calendar size={20} />, route: "/events" },
  { name: "Study Groups & Discussions", icon: <BookOpen size={20} />, route: "/groups" },
  { name: "Contact Us - Feedback & Support", icon: <MessageCircle size={20} />, route: "/feedback" },
];


export default function RightSideMenu({ isOpen, setIsOpen }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Reset confirm after 3s
  useEffect(() => {
    if (confirmLogout) {
      setShowTooltip(true);
      const timer = setTimeout(() => {
        setConfirmLogout(false);
        setShowTooltip(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [confirmLogout]);

  const handleLogoutClick = () => {
    if (!confirmLogout) {
      setConfirmLogout(true);
    } else {
      handleLogout(); // confirmed
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleMenuItemClick = (route) => {
    if (route) {
      navigate(route);  // Navigate to the specified route (e.g., "/trending")
      setIsOpen(false);  // Close the menu when an item is clicked
    }
  };

  return (
    <>
      {/* ✅ Blur & Dim Background Behind Sidebar */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-md z-[9998]"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* ✅ Sidebar Always on Top of Blur */}
      <div
        className={`fixed top-0 right-0 w-full h-[calc(100vh-4rem)] bg-gray-900 shadow-lg  p-5 transform z-[9999] ${isOpen ? "translate-y-0" : "translate-y-full opacity-0"
          } transition-transform duration-300 text-white`}
      >
        {/* Header with Close Button */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button onClick={() => setIsOpen(false)} className="text-white p-2">
            <X size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="h-[calc(100vh-300px)] overflow-y-auto">
          <ul className="space-y-3 p-4">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="flex items-center space-x-2 p-2 hover:bg-gray-800 hover:text-purple-400 transition rounded cursor-pointer"
                onClick={() => handleMenuItemClick(item.route)}
              >
                {item.icon}
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </div>


        {/* Logout Button */}
        <div className="mt-8 border-t border-gray-700 pt-4 relative">
          <button
            className={`w-full flex items-center justify-center space-x-2 ${confirmLogout ? "bg-yellow-600 hover:bg-yellow-700" : "bg-red-600 hover:bg-red-700"
              } text-white p-2 rounded transition-all`}
            onClick={handleLogoutClick}
          >
            <LogOut size={20} />
            <span>{confirmLogout ? "Tap again to confirm" : "Logout"}</span>
          </button>

          {/* ✅ Tooltip */}
          {showTooltip && (
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black text-white text-sm px-3 py-1 rounded shadow-md z-50 animate-fade-in">
              Are you sure? Tap again to logout.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
