import React, { useState } from "react";
import { BookOpen, FileText, Upload, Search } from "lucide-react";

const LibraryPage = () => {
    const [activeTab, setActiveTab] = useState("books");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedFileName, setSelectedFileName] = useState("");


    const handleTabClick = (tab) => setActiveTab(tab);

    const books = [
        {
            title: "Data Structures",
            author: "Prof. Sharma",
            cover: "https://images.unsplash.com/photo-1553729459-efe14ef6055d",
        },
        {
            title: "Operating Systems",
            author: "Dr. Rao",
            cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
        },
    ];

    const notes = [
        {
            title: "DBMS Notes",
            uploader: "Ravi Kumar",
            cover: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
        },
        {
            title: "CN Cheat Sheet",
            uploader: "Sneha Patel",
            cover: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d",
        },
    ];

    return (
        <div className="bg-gray-900 text-gray-200 min-h-screen p-6">
            <div className="mb-6">
                <h1 className="text-2xl md:text-4xl font-bold mb-6 text-center tracking-tight">
                    <span className="text-purple-500">📚 CampusMitra</span> <span className="text-gray-300">Library</span>
                </h1>

                <div className="flex items-center gap-2 bg-gray-800 p-2 rounded-xl shadow-inner">
                    <Search className="text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search books, notes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent outline-none w-full placeholder-gray-500"
                    />
                </div>
            </div>

            {/* Tab Buttons */}
            <div className="flex gap-4 mb-6">
                <button
                    onClick={() => handleTabClick("books")}
                    className={`flex items-center gap-2 px-5 py-2 rounded-xl min-w-[100px] justify-center ${activeTab === "books"
                        ? "bg-purple-600 text-white"
                        : "bg-gray-800 text-gray-300"
                        }`}
                >
                    <BookOpen size={18} /> Books
                </button>
                <button
                    onClick={() => handleTabClick("notes")}
                    className={`flex items-center gap-2 px-5 py-2 rounded-xl min-w-[100px] justify-center ${activeTab === "notes"
                        ? "bg-purple-600 text-white"
                        : "bg-gray-800 text-gray-300"
                        }`}
                >
                    <FileText size={18} /> Notes
                </button>
                <button
                    onClick={() => handleTabClick("upload")}
                    className={`flex items-center gap-2 px-5 py-2 rounded-xl min-w-[100px] justify-center ${activeTab === "upload"
                        ? "bg-purple-600 text-white"
                        : "bg-gray-800 text-gray-300"
                        }`}
                >
                    <Upload size={18} /> Upload
                </button>
            </div>

            {/* Books Tab */}
            {activeTab === "books" && (
                <div className="flex flex-row gap-4">
                    {books.map((book, index) => (
                        <div
                            key={index}
                            className="bg-gray-800 p-4 rounded-2xl shadow hover:shadow-lg flex items-center w-full"
                        >
                            <img
                                src={book.cover}
                                alt={book.title}
                                className="w-20 h-20 rounded-xl object-cover bg-gray-700 shrink-0 mr-4"
                            />
                            <div className="flex-1 min-w-0">
                                <h4 className="text-base font-semibold text-white break-words">
                                    {book.title}
                                </h4>
                                <p className="text-sm text-gray-400 break-words">{book.author}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}


            {/* Notes Tab */}
            {activeTab === "notes" && (
                <div className="flex flex-row gap-4">
                    {notes.map((note, index) => (
                        <div
                            key={index}
                            className="bg-gray-800 p-4 rounded-2xl shadow hover:shadow-lg flex items-center w-full"
                        >
                            <div className="flex items-center gap-4">
                                <img
                                    src={note.cover}
                                    alt={note.title}
                                    className="w-16 h-16 rounded-lg object-cover bg-gray-700"
                                />
                                <div>
                                    <h4 className="text-base font-semibold">{note.title}</h4>
                                    <p className="text-sm text-gray-400">
                                        Uploaded by {note.uploader}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Upload Tab */}
            {activeTab === "upload" && (
                <div className="bg-gray-800 p-8 rounded-2xl shadow-xl max-w-xl mx-auto">
                    <h3 className="text-xl font-bold text-purple-400 mb-6 text-center">
                        🚀 Upload Your Notes
                    </h3>

                    <div className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder="Enter note title..."
                            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                        />

                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-purple-500 rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600 transition">
                            <span className="text-purple-300 mb-2 text-sm font-medium">
                                Click to upload or drag file here
                            </span>
                            <Upload className="text-purple-400" size={28} />
                            <input
                                type="file"
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        setSelectedFileName(file.name);
                                    } else {
                                        setSelectedFileName("");
                                    }
                                }}
                            />
                        </label>

                        {selectedFileName && (
                            <p className="text-sm text-green-400 text-center">
                                📄 Selected: {selectedFileName}
                            </p>
                        )}

                        <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-xl transition w-full">
                            Upload Now
                        </button>
                    </div>
                </div>
            )}


        </div>
    );
};

export default LibraryPage;
