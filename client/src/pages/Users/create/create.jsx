import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BsImage,
  BsCamera,
  BsFileEarmarkText,
  BsX,
  BsPlus,
  BsCloudUpload,
  BsCheck2Circle,
  BsEmojiSmile,
  BsPeople,
  BsGeoAlt,
  BsArrowLeft
} from "react-icons/bs";
import axios from "axios";
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom";
const serverUrl = import.meta.env.VITE_BACKEND_URL;
// console.log(serverUrl); // Debug


export default function Create() {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(null);
  const [uploadedMedia, setUploadedMedia] = useState(null);
  const [caption, setCaption] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { user, token } = useSelector((state) => state.auth);
  const userName = user.name;

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setUploadedMedia(null);
    setCaption("");
    setIsSuccess(false);
  };

  const handleMediaUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedMedia({
        url,
        type: file.type.includes("video") ? "video" : "image",
        name: file.name,
        file: file // Store the actual file object
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!uploadedMedia) return;

    setIsSubmitting(true);

    try {
      // Create form data to send files
      const formData = new FormData();

      // Get the actual file from the input (you'll need to modify your handleMediaUpload function to store the file)
      //   const fileInput = document.querySelector('input[type="file"]');
      //   const file = fileInput.files[0];

      //   // Append file to form data with the key 'media' (as expected by your API)
      //   formData.append('media', file);
      formData.append('media', uploadedMedia.file);
      // Append other data
      formData.append('userId', user._id); // You need to get the authenticated user ID
      formData.append('caption', caption);
      formData.append('name',String(userName));
      formData.append('location', ''); // Add location field if you're using it
      formData.append('visibility', 'public'); // Default visibility

      // Send request to your API
      const response = await axios.post( `${serverUrl}/api/posts`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
          "x-api-source": "campusmitra-client"
        }
      });

      console.log('Post created:', response.data);
      setIsSubmitting(false);
      setIsSuccess(true);

      // Reset form after showing success message
      setTimeout(() => {
        setSelectedOption(null);
        setUploadedMedia(null);
        setCaption("");
        setIsSuccess(false);
      }, 1000);

    } catch (error) {
      console.error('Error creating post:', error);
      setIsSubmitting(false);
      // Handle error (you might want to add error state and show error message)
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 pb-20 px-4">
      <AnimatePresence mode="wait">
        {selectedOption === null ? (
          <motion.div
            key="options"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-[600px] mx-auto pt-8"
          >
            <h2 className="text-2xl font-bold text-white text-center mb-6">Create</h2>

            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOptionSelect("image")}
                className="bg-gray-800 rounded-xl p-6 flex items-center cursor-pointer border border-gray-700 hover:border-purple-500 transition-all"
              >
                <div className="bg-purple-500/20 p-4 rounded-xl">
                  <BsImage className="text-purple-500 text-2xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-white font-semibold text-lg">Post an Image</h3>
                  <p className="text-gray-400">Share a moment with your friends</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOptionSelect("video")}
                className="bg-gray-800 rounded-xl p-6 flex items-center cursor-pointer border border-gray-700 hover:border-purple-500 transition-all"
              >
                <div className="bg-purple-500/20 p-4 rounded-xl">
                  <BsCamera className="text-purple-500 text-2xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-white font-semibold text-lg">Post a Video</h3>
                  <p className="text-gray-400">Share your experiences in action</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gray-800 rounded-xl p-6 flex items-center cursor-pointer border border-gray-700 hover:border-purple-500 transition-all"
              >
                <div className="bg-purple-500/20 p-4 rounded-xl">
                  <BsFileEarmarkText className="text-purple-500 text-2xl" />
                </div>
                <div className="ml-4">
                  <h3 className="text-white font-semibold text-lg">Write a Post</h3>
                  <p className="text-gray-400">Express yourself with words</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-[600px] mx-auto pt-4"
          >
            <div className="flex items-center mb-6">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleOptionSelect(null)}
                className="p-2 text-gray-400 hover:text-white bg-gray-800 rounded-full"
              >
                <BsArrowLeft className="text-lg" />
              </motion.button>
              <h2 className="text-xl font-bold text-white ml-4">
                {selectedOption === "image" ? "Post an Image" : "Post a Video"}
              </h2>
            </div>

            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="bg-gray-800 rounded-xl p-8 flex flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-purple-500 rounded-full p-4 mb-4"
                  >
                    <BsCheck2Circle className="text-white text-3xl" />
                  </motion.div>
                  <h3 className="text-white text-xl font-semibold mb-2">Successfully Posted!</h3>
                  <p className="text-gray-400">Your content is now visible to your friends</p>

                </motion.div>
              ) : (
                <motion.form
                  key="uploadForm"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                    {!uploadedMedia ? (
                      <motion.label
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-600 rounded-xl p-6 cursor-pointer hover:border-purple-500 transition-all"
                      >
                        <BsCloudUpload className="text-purple-500 text-4xl mb-4" />
                        <span className="text-white font-medium mb-2">
                          Drag and drop or click to upload
                        </span>
                        <span className="text-gray-400 text-sm">
                          {selectedOption === "image"
                            ? "JPG, PNG or GIF up to 10MB"
                            : "MP4 or MOV up to 50MB"}
                        </span>
                        <input
                          type="file"
                          accept={selectedOption === "image" ? "image/*" : "video/*"}
                          onChange={handleMediaUpload}
                          className="hidden"
                        />
                      </motion.label>
                    ) : (
                      <div className="relative">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          type="button"
                          onClick={() => setUploadedMedia(null)}
                          className="absolute top-2 right-2 bg-gray-900/80 p-2 rounded-full text-white z-10"
                        >
                          <BsX className="text-lg" />
                        </motion.button>
                        <div className="flex items-center justify-center bg-gray-700 rounded-xl overflow-hidden h-64">
                          {uploadedMedia.type === "image" ? (
                            <img
                              src={uploadedMedia.url}
                              alt="Preview"
                              className="max-h-full object-contain"
                            />
                          ) : (
                            <video
                              src={uploadedMedia.url}
                              controls
                              className="max-h-full w-full"
                            />
                          )}
                        </div>
                        <div className="mt-2 text-gray-400 text-sm flex items-center">
                          <BsCheck2Circle className="text-green-500 mr-2" />
                          {uploadedMedia.name}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                    <textarea
                      placeholder="Write a caption..."
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none resize-none"
                      rows={3}
                    />
                    <div className="flex justify-between items-center pt-3 border-t border-gray-700 mt-3">
                      <div className="flex space-x-4">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          type="button"
                          className="text-gray-400 hover:text-white"
                        >
                          <BsEmojiSmile className="text-lg" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          type="button"
                          className="text-gray-400 hover:text-white"
                        >
                          <BsPeople className="text-lg" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          type="button"
                          className="text-gray-400 hover:text-white"
                        >
                          <BsGeoAlt className="text-lg" />
                        </motion.button>
                      </div>
                      <span className="text-gray-400 text-sm">{caption.length}/500</span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={!uploadedMedia || isSubmitting}
                    type="submit"
                    className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center ${!uploadedMedia || isSubmitting
                      ? "bg-purple-500/50 text-white/70 cursor-not-allowed"
                      : "bg-purple-500 text-white"
                      }`}
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="h-5 w-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <BsPlus className="text-xl mr-2" />
                        {selectedOption === "image" ? "Post Image" : "Post Video"}
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}