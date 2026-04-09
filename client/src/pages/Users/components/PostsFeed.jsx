// import { BsHeart, BsChatDots, BsShare } from "react-icons/bs";
// import { motion } from "framer-motion";

// export default function PostsFeed() {
//     const posts = Array(10)
//         .fill()
//         .map((_, i) => ({
//             id: i,
//             author: `User ${i + 1}`,
//             content: "Sample post content...",
//             timeAgo: "2h ago",
//         }));

//     return (
//         <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="space-y-6 px-4"
//         >
//             {posts.map((post) => (
//                 <motion.div
//                     key={post.id}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     className="bg-gray-800/50 backdrop-blur-md rounded-xl overflow-hidden"
//                 >
//                     <div className="p-4 border-b border-gray-700">
//                         <div className="flex items-center space-x-3">
//                             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
//                             <div>
//                                 <h3 className="text-white font-medium">
//                                     {post.author}
//                                 </h3>
//                                 <span className="text-gray-400 text-sm">
//                                     {post.timeAgo}
//                                 </span>
//                             </div>
//                         </div>
//                     </div>
//                     <div className="aspect-square bg-gray-700" />{" "}
//                     {/* Placeholder for post image */}
//                     <div className="p-4 space-y-3">
//                         <div className="flex justify-between items-center">
//                             <div className="flex space-x-4">
//                                 <motion.button
//                                     whileHover={{ scale: 1.2 }}
//                                     className="text-white hover:text-purple-400"
//                                 >
//                                     <BsHeart className="text-xl" />
//                                 </motion.button>
//                                 <motion.button
//                                     whileHover={{ scale: 1.2 }}
//                                     className="text-white hover:text-purple-400"
//                                 >
//                                     <BsChatDots className="text-xl" />
//                                 </motion.button>
//                                 <motion.button
//                                     whileHover={{ scale: 1.2 }}
//                                     className="text-white hover:text-purple-400"
//                                 >
//                                     <BsShare className="text-xl" />
//                                 </motion.button>
//                             </div>
//                         </div>
//                         <p className="text-gray-300">{post.content}</p>
//                     </div>
//                 </motion.div>
//             ))}
//         </motion.div>
//     );
// }
import React, { useState, useEffect, useRef } from "react";
import {
  BsHeart, BsHeartFill, BsChatDots, BsShare,
  BsThreeDots, BsTrash, BsPencil, BsX, BsSend
} from "react-icons/bs";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useSelector } from "react-redux"

export default function PostsFeed({ userId }) {

  const { user, token } = useSelector((state) => state.auth);
  // const userId = user._id;
  const reelsData = [
    {
      id: '1',
      url: 'https://videos.pexels.com/video-files/31588906/13461258_2560_1440_60fps.mp4',
      likes: 123,
      comments: [
        { id: 'c1', user: 'UserA', text: 'Nice video!' },
        { id: 'c2', user: 'UserB', text: 'Awesome 🔥' }
      ],
      user: {
        username: 'john_doe',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Traveler | Foodie | Dreamer'
      }
    },
    {
      id: '2',
      url: 'https://www.w3schools.com/html/movie.mp4',
      likes: 245,
      comments: [
        { id: 'c3', user: 'Alice', text: 'Such vibes ✨' },
        { id: 'c4', user: 'Bob', text: 'Fire!' }
      ],
      user: {
        username: 'alice99',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Sunset lover 🌅'
      }
    },
    {
      id: '3',
      url: 'https://www.w3schools.com/html/movie.mp4',
      likes: 312,
      comments: [
        { id: 'c5', user: 'Charlie', text: 'Cool edit 🔥' },
        { id: 'c6', user: 'Diana', text: 'I’m saving this!' }
      ],
      user: {
        username: 'charlie_live',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Digital nomad 🌍'
      }
    },
    {
      id: '4',
      url: 'https://www.w3schools.com/html/movie.mp4',
      likes: 450,
      comments: [
        { id: 'c7', user: 'Eve', text: 'Slayyyy 💅' },
        { id: 'c8', user: 'Frank', text: 'Good one!' }
      ],
      user: {
        username: 'eve_shines',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Beauty & lifestyle 💄'
      }
    },
    {
      id: '5',
      url: 'https://www.w3schools.com/html/movie.mp4',
      likes: 187,
      comments: [
        { id: 'c9', user: 'Grace', text: 'Perfect loop!' },
        { id: 'c10', user: 'Heidi', text: 'Mesmerizing 🌀' }
      ],
      user: {
        username: 'grace_snap',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Photographer & dreamer 📷'
      }
    },
    {
      id: '6',
      url: 'https://www.w3schools.com/html/movie.mp4',
      likes: 299,
      comments: [
        { id: 'c11', user: 'Ivan', text: 'So relaxing 😌' },
        { id: 'c12', user: 'Judy', text: 'Playlist vibes' }
      ],
      user: {
        username: 'ivan_chill',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Chill content & aesthetics 🎧'
      }
    },
    {
      id: '7',
      url: 'https://www.w3schools.com/html/movie.mp4',
      likes: 534,
      comments: [
        { id: 'c13', user: 'Karl', text: 'That transition 🔥' },
        { id: 'c14', user: 'Laura', text: 'Sick edit 💯' }
      ],
      user: {
        username: 'karl_fx',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Visual artist | FX maker'
      }
    },
    {
      id: '8',
      url: 'https://www.w3schools.com/html/movie.mp4',
      likes: 150,
      comments: [
        { id: 'c15', user: 'Mallory', text: 'Cutest thing ever 🥺' },
        { id: 'c16', user: 'Niaj', text: 'Awww 🐾' }
      ],
      user: {
        username: 'mallory_cats',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Cat mom 🐱 | Cozy life'
      }
    },
    {
      id: '9',
      url: 'https://www.w3schools.com/html/movie.mp4',
      likes: 382,
      comments: [
        { id: 'c17', user: 'Olivia', text: 'Felt that 💔' },
        { id: 'c18', user: 'Paul', text: 'Deep stuff.' }
      ],
      user: {
        username: 'olivia_diary',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Writer | Emotions & poetry ✍️'
      }
    },
    {
      id: '10',
      url: 'https://www.w3schools.com/html/movie.mp4',
      likes: 604,
      comments: [
        { id: 'c19', user: 'Quinn', text: 'Can’t stop watching 🔁' },
        { id: 'c20', user: 'Ruth', text: 'So catchy!' }
      ],
      user: {
        username: 'quinn_loopz',
        profilePic: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        bio: 'Music videos & loops 🎬'
      }
    }
  ];

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeComment, setActiveComment] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [activeMenu, setActiveMenu] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);
  const observer = useRef();
  const commentInputRef = useRef();
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
  const Backend_url = import.meta.env.VITE_BACKEND_URL;

  // Get current user ID from localStorage or context
  useEffect(() => {
    // This should be replaced with your auth context or token method
    setCurrentUserId(user._id || null);
  }, []);

  // Fetch posts (feed or user posts)
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const endpoint = userId
          ? `${BACKEND_URL}/api/posts/user/${userId}?page=${currentPage}&limit=100`
          : `${BACKEND_URL}/api/posts/feed?page=${currentPage}&limit=100`;

        const response = await axios.get(endpoint, {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-api-source": "campusmitra-client" // 🔐 required now
          }
        });

        if (currentPage === 1) {
          setPosts(response.data.posts);
        } else {
          setPosts(prev => [...prev, ...response.data.posts]);
        }

        setHasMore(response.data.currentPage < response.data.totalPages);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setLoading(false);
      }
    };

    fetchPosts();
  }, [userId, currentPage]);


  // Setup intersection observer for infinite scroll
  const lastPostRef = useRef();

  useEffect(() => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setCurrentPage(prev => prev + 1);
      }
    });

    if (lastPostRef.current) {
      observer.current.observe(lastPostRef.current);
    }

    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, [loading, hasMore]);

  // Handle like/unlike post
  const handleLike = async (postId, isLiked, index) => {
    try {
      const updatedPosts = [...posts];

      // Optimistic update
      if (isLiked) {
        updatedPosts[index].likes = updatedPosts[index].likes.filter(id => id !== currentUserId);
      } else {
        updatedPosts[index].likes.push(currentUserId);
      }

      setPosts(updatedPosts);
      console.log("toekn", token);
      // API call
      await axios.post(`${BACKEND_URL}/api/posts/${postId}/like`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          "x-api-source": "campusmitra-client"
        }
      });

    } catch (error) {
      console.error("Error liking/unliking post:", error);
      console.log("toekn", token);

      // Revert on error
      const response = await axios.get(`${BACKEND_URL}/api/posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          "x-api-source": "campusmitra-client"
        }
      });
      const updatedPosts = [...posts];
      updatedPosts[index] = response.data;
      setPosts(updatedPosts);
    }
  };

  // Double tap to like
  const handleDoubleTap = (postId, isLiked, index) => {
    if (!isLiked) {
      handleLike(postId, isLiked, index);
    }
  };

  // Handle adding comment
  const handleAddComment = async (postId, index) => {
    if (!commentText.trim()) return;

    try {
      const response = await axios.post(`${BACKEND_URL}/api/posts/${postId}/comment`, {
        text: commentText,
        name: user.name
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          "x-api-source": "campusmitra-client"
        }
      });

      const updatedPosts = [...posts];
      updatedPosts[index].comments.push(response.data.comment);
      setPosts(updatedPosts);
      setCommentText("");
      setActiveComment(null);
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  // Handle deleting comment
  const handleDeleteComment = async (postId, commentId, postIndex) => {
    try {
      await axios.delete(`${BACKEND_URL}/api/posts/${postId}/comment/${commentId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          "x-api-source": "campusmitra-client"
        }
      });

      const updatedPosts = [...posts];
      updatedPosts[postIndex].comments = updatedPosts[postIndex].comments.filter(
        comment => comment._id !== commentId
      );
      setPosts(updatedPosts);
    } catch (error) {
      console.error("Error deleting comment:", error);
    }
  };

  // Handle deleting post
  const handleDeletePost = async (postId) => {
    try {
      await axios.delete(`${BACKEND_URL}/api/posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          "x-api-source": "campusmitra-client"
        }
      });
      setPosts(posts.filter(post => post._id !== postId));
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  // Focus comment input when activeComment changes
  useEffect(() => {
    if (activeComment !== null && commentInputRef.current) {
      commentInputRef.current.focus();
    }
  }, [activeComment]);


  // updated profile bio and profilePic
  const [bio, setBio] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [profileImages, setProfileImages] = useState({});


  // ✅ Fetch user bio and profilePic
  useEffect(() => {
    const fetchProfile = async (userId) => {
      if (profileImages[userId]) return; // Already cached

      try {
        const response = await fetch(`${Backend_url}/api/profile/update/${userId}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${user.token}`,
            "x-api-source": "campusmitra-client"
          },
        });

        const data = await response.json();
        if (response.ok) {
          setProfileImages((prev) => ({
            ...prev,
            [userId]: data.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          }));
        }
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    posts.forEach((post) => {
      if (post.userId) fetchProfile(post.userId._id || post.userId);
    });
  }, [Backend_url, posts, user.token]);


  const funnyMessages = [
    "Processing... like your boss reading your leave request 😭",
    "Loading... Just like your crush’s reply! 😂",
    "Wait... teacher ko pata nahi chalega ki notes ka copy-paste ho raha hai na? 😜",
    "Fetching… exam ke 2 ghante pehle syllabus revise kar rahe ho? 🧠",
    "Loading... like your BF typing ‘I’ll call you in 2 mins’ ⏳",
    "Wait a sec... CGPA adjust kar rahe hai behind the scenes 😬",
    "Fetching... GF ka mood check ho raha hai, thoda time lagega 😬",
    "Processing... attendance dekh ke shock lag gaya 😵",
    "Loading... teacher ka ‘you have to study hard’ wala lecture sun rahe hain 📚",
    "Almost there... BF ko ‘main busy hoon’ bolke CampusMitra pr best khoj rahe ho na? 😏",
    "Verifying... aapka ex abhi bhi single hai ya nahi 😶",
    "Processing... Hope it’s faster than your internet! 🚀",
    "Hold on... attendance ka calculation ho raha hai, ek baar aur cross-check karte hain 📈",
    "Loading faster than a GF spotting ‘last seen 2 mins ago’ 💥",
    "Loading... jaise semester break ka plan sabse pehle decide ho gaya ho, baaki sab baad mein 🏖",
    "Loading... teacher ko yeh samjhane ka try ho raha hai ki 'excuse me, Bio missed class ka video milega?' 📹",

  ];

  // Select a random message ONCE per page load
  const randomMessage = React.useMemo(() => {
    return funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
  }, []);

  if (loading && posts.length === 0) {
    return (
      <div className=" justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500 text-center mx-auto"></div>
        <p className="text-lg text-center text-purple-500 mt-5">{randomMessage}</p>;
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 px-4 scroll-smooth "
    >
      {posts.map((post, index) => {
        // console.log(post);
        const isLastPost = index === posts.length - 1;
        const isLiked = post.likes?.includes(currentUserId);
        const isOwnPost = post.userId?._id === currentUserId || post.userId === currentUserId;

        return (
          <motion.div
            key={post._id}
            ref={isLastPost ? lastPostRef : null}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800/50 backdrop-blur-md rounded-xl overflow-auto -z-10 scroll-smooth"
          >
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden">

                  <img
                    src={profileImages[post.userId?._id || post.userId] || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-white font-medium">
                    {post?.name || "Campus Mitra"}
                  </h3>
                  <span className="text-gray-400 text-sm">
                    {new Date(post.createdAt).toLocaleDateString()} · {post.location || ""}
                  </span>
                </div>
              </div>

              {isOwnPost && (
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => setActiveMenu(activeMenu === post._id ? null : post._id)}
                    className="text-white hover:text-purple-400"
                  >
                    <BsThreeDots className="text-xl" />
                  </motion.button>

                  <AnimatePresence>
                    {activeMenu === post._id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-gray-800 ring-1 ring-black ring-opacity-5 z-10"
                      >
                        <div className="py-1">
                          <button
                            onClick={() => {
                              // Handle edit post - this would open a modal
                              setActiveMenu(null);
                            }}
                            className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white w-full text-left"
                          >
                            <BsPencil className="mr-2" />
                            Edit Post
                          </button>
                          <button
                            onClick={() => {
                              handleDeletePost(post._id);
                              setActiveMenu(null);
                            }}
                            className="flex items-center px-4 py-2 text-sm text-red-400 hover:bg-gray-700 hover:text-red-300 w-full text-left"
                          >
                            <BsTrash className="mr-2" />
                            Delete Post
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Post Media */}
            <div
              className="relative w-full flex justify-center items-center bg-black"
              onDoubleClick={() => handleDoubleTap(post._id, isLiked, index)}
            >
              {post.media && post.media.length > 0 ? (
                post.media[0].type === 'video' ? (
                  <video
                    src={post.media[0].url}
                    className="max-w-full max-h-full mx-auto"
                    controls
                  />
                ) : (
                  <img
                    src={post.media[0].url}
                    alt={post.caption || "Post image"}
                    className="max-w-full max-h-full mx-auto"
                  />
                )
              ) : (
                <div className="bg-gray-700 p-10 text-white text-center">No media available</div>
              )}

              {/* Double tap heart animation */}
              <AnimatePresence>
                {isLiked && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <BsHeartFill className="text-5xl text-white/80" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>



            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex space-x-4">
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    className={`text-xl ${isLiked ? 'text-red-500' : 'text-white hover:text-purple-400'}`}
                    onClick={() => handleLike(post._id, isLiked, index)}
                  >
                    {isLiked ? <BsHeartFill /> : <BsHeart />}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    className="text-white hover:text-purple-400"
                    onClick={() => setActiveComment(activeComment === post._id ? null : post._id)}
                  >
                    <BsChatDots className="text-xl" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    className="text-white hover:text-purple-400"
                  >
                    <BsShare
                      className="text-xl"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (navigator.share) {
                          navigator
                            .share({
                              title: 'Check out this reel!',
                              url: post.media[0].url,
                            })
                            .catch((err) => console.error('Share failed:', err));
                        } else {
                          navigator.clipboard.writeText(reel.url);
                          alert('Link copied to clipboard!');
                        }
                      }}
                    />
                  </motion.button>

                </div>
                <div className="text-gray-300 text-sm">
                  {post.likes?.length || 0} likes · {post.comments?.length || 0} comments
                </div>
              </div>

              {post.caption && (
                <p className="text-gray-300">{post.caption}</p>
              )}

              {/* Comments section */}
              {post.comments && post.comments.length > 0 && (
                <div className="mt-2 space-y-2">
                  <h4 className="text-gray-300 font-medium">Comments</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600">
                    {post.comments.map((comment) => (
                      <div key={comment._id} className="flex items-start space-x-2">
                        <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                          <img
                            src={comment.userId?.profilePicture || "https://res.cloudinary.com/dtliniqaw/image/upload/v1745033401/campusmitra/yvud0w582erq4zrcinwj.jpg"}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = "https://res.cloudinary.com/dtliniqaw/image/upload/v1745033401/campusmitra/yvud0w582erq4zrcinwj.jpg";
                            }}
                            alt={comment.userId?.username || "Campus Mitra"}
                            className="w-full h-full object-cover"
                          />

                        </div>
                        <div className="flex-1 bg-gray-700/50 rounded-lg p-2">
                          <div className="flex justify-between items-start">
                            <span className="font-medium text-white">
                              {comment.userId?.username || comment.userId?.displayName || "Campus Mitra"}
                            </span>
                            {(comment.userId?._id === currentUserId || post.userId?._id === currentUserId) && (
                              <button
                                onClick={() => handleDeleteComment(post._id, comment._id, index)}
                                className="text-gray-400 hover:text-red-400"
                              >
                                <BsX />
                              </button>
                            )}
                          </div>
                          <p className="text-gray-300 text-sm mt-1">{comment.text}</p>
                          <div className="text-xs text-gray-400 mt-1">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add comment form */}
              <AnimatePresence>
                {activeComment === post._id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-2 overflow-hidden"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                        <img src="https://res.cloudinary.com/dtliniqaw/image/upload/v1745033401/campusmitra/yvud0w582erq4zrcinwj.jpg" className="w-full h-full rounded" />
                      </div>
                      <input
                        ref={commentInputRef}
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Add a comment..."
                        className="flex-1 bg-gray-700/50 text-white rounded-full px-4 py-2 focus:outline-none focus:ring-1 focus:ring-purple-500"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleAddComment(post._id, index);
                          }
                        }}
                      />
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={() => handleAddComment(post._id, index)}
                        disabled={!commentText.trim()}
                        className={`text-white p-2 rounded-full ${commentText.trim() ? 'bg-purple-500 hover:bg-purple-600' : 'bg-gray-600'
                          }`}
                      >
                        <BsSend />
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}

      {loading && posts.length > 0 && (
        <div className="flex justify-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      )}

      {!loading && !hasMore && posts.length > 0 && (
        <div className="text-center py-4 text-gray-400">
          No more posts to load
        </div>
      )}

      {!loading && posts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-3xl mb-2">😢</div>
          <h3 className="text-xl font-medium text-white mb-1">No posts found</h3>
          <p className="text-gray-400">Start by creating your first post!</p>
        </div>
      )}
    </motion.div>
  );
}