// React page with menu tab that expands to show Privacy and Social Media options
import React, { useState } from 'react';
import { Shield, Share2, Youtube, Instagram, Twitter, Facebook, X } from 'lucide-react';

export default function MorePages() {
  const [showOptions, setShowOptions] = useState(false);
  const [selectedPage, setSelectedPage] = useState(null);

  const toggleMenu = () => setShowOptions(!showOptions);

  const renderContent = () => {
    switch (selectedPage) {
      case 'privacy':
        return <div className="mt-6 text-gray-400">🔒 This is the privacy page. Your data is safe with us!</div>;
      case 'social':
        return (
          <div className="mt-6 text-gray-400">
            <div className="flex justify-end mb-2">
              <button
                className="flex items-center text-sm gap-1 text-gray-400 hover:text-red-500 transition"
                onClick={() => setSelectedPage(null)}
              >
                <X className="w-4 h-4" /> Hide
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-red-500 transition">
                <Youtube /> YouTube
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-pink-500 transition">
                <Instagram /> Instagram
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sky-400 transition">
                <Twitter /> Twitter
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-500 transition">
                <Facebook /> Facebook
              </a>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg p-4 shadow-md">
          <div
            className="flex justify-between items-center cursor-pointer hover:bg-gray-700 p-2 rounded transition"
            onClick={toggleMenu}
          >
            <span className="font-semibold text-purple-500">🔽 More Options</span>
            <span className="text-sm text-gray-400">{showOptions ? 'Hide' : 'Show'}</span>
          </div>
          {showOptions && (
            <div className="mt-4 space-y-2">
              <button
                className="w-full text-left flex items-center gap-2 text-gray-300 hover:text-purple-400 transition"
                onClick={() => setSelectedPage('privacy')}
              >
                <Shield className="w-5 h-5" /> Privacy Policy
              </button>
              <button
                className="w-full text-left flex items-center gap-2 text-gray-300 hover:text-purple-400 transition"
                onClick={() => setSelectedPage('social')}
              >
                <Share2 className="w-5 h-5" /> Social Media
              </button>
            </div>
          )}
        </div>

        {renderContent()}
      </div>
    </div>
  );
}
