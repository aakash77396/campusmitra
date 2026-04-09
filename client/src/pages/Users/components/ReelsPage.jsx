import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BsHeart,
  BsHeartFill,
  BsChatDots,
  BsSend,
  BsShare,
  BsVolumeMute,
  BsVolumeUp,
  BsStars
} from 'react-icons/bs';

const reelsData = [
  {
    id: '1',
    url: 'https://res.cloudinary.com/dxf9qwh9a/video/upload/v1745045525/social_media_videos/fkp5hvsj1vfrub7yrjek.mp4',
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
    url: 'https://res.cloudinary.com/dxf9qwh9a/video/upload/v1745045425/social_media_videos/vdfp4v5ezvxwsatxwwua.mp4',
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
    url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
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
    url: 'https://res.cloudinary.com/dxf9qwh9a/video/upload/v1741165004/social_media_videos/gssf1apfcuzmzr7hyvsb.mp4',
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
    url: 'https://res.cloudinary.com/dxf9qwh9a/video/upload/v1745045425/social_media_videos/vdfp4v5ezvxwsatxwwua.mp4',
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
    url: 'https://res.cloudinary.com/dxf9qwh9a/video/upload/v1741164428/social_media_videos/f5e69yze2qstz05pwpbg.mp4',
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
    id: '7',
    url: 'https://res.cloudinary.com/dxf9qwh9a/video/upload/v1741107736/social_media_videos/h9fdsxanflhg98l1fyh5.mp4',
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
    id: '8',
    url: 'https://res.cloudinary.com/dxf9qwh9a/video/upload/v1745045425/social_media_videos/vdfp4v5ezvxwsatxwwua.mp4',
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

];


export default function ReelsPage() {
  const [currentReelIndex, setCurrentReelIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [muted, setMuted] = useState(false);
  const [followingMap, setFollowingMap] = useState({});
  const videoRefs = useRef([]);

  const handleScroll = (e) => {
    const offset = e.target.scrollTop;
    const screenHeight = window.innerHeight;
    const newIndex = Math.round(offset / screenHeight);
    if (newIndex !== currentReelIndex && newIndex < reelsData.length) {
      setCurrentReelIndex(newIndex);
      setLiked(false);
    }
  };

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (video) {
        video.muted = i !== currentReelIndex ? true : muted;
      }
    });
  }, [currentReelIndex, muted]);

  const handleDoubleClick = () => {
    setLiked(true);
  };

  const handleVideoClick = (e) => {
    if (e.target.tagName === 'VIDEO') {
      const newMuted = !muted;
      setMuted(newMuted);
      if (videoRefs.current[currentReelIndex]) {
        videoRefs.current[currentReelIndex].muted = newMuted;
      }
    }
  };

  const toggleMute = () => {
    const newMuted = !muted;
    setMuted(newMuted);
    if (videoRefs.current[currentReelIndex]) {
      videoRefs.current[currentReelIndex].muted = newMuted;
    }
  };

  const currentReel = reelsData[currentReelIndex] || null;

  return (
    <div
      onScroll={handleScroll}
      className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-black "
    >
      {reelsData.map((reel, index) => (
        <div
          key={reel.id}
          className="h-[100vh] w-full snap-start relative flex items-center justify-center "
          onDoubleClick={handleDoubleClick}
          onClick={handleVideoClick}
        >
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={reel.url}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted={index !== currentReelIndex ? true : muted}
          />

          {/* Overlay Controls */}
          <div className="absolute right-4 bottom-36 text-white z-10 flex flex-col items-center space-y-4">
            <button onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}>
              {liked ? <BsHeartFill className="text-red-500 text-2xl" /> : <BsHeart className="text-2xl" />}
            </button>
            <button onClick={(e) => { e.stopPropagation(); setShowComments(true); }}>
              <BsChatDots className="text-2xl" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (navigator.share) {
                  navigator.share({
                    title: 'Check out this reel!',
                    url: reel.url,
                  }).catch((err) => console.error('Share failed:', err));
                } else {
                  navigator.clipboard.writeText(reel.url);
                  alert('Link copied to clipboard!');
                }
              }}
            >
              <BsShare className="text-2xl" />
            </button>

            <button onClick={(e) => e.stopPropagation()}>
              <BsStars className="text-2xl" title="Boost" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); toggleMute(); }}>
              {muted ? <BsVolumeMute className="text-xl text-purple-600" /> : <BsVolumeUp className="text-xl" />}
            </button>
          </div>

          {/* User Info */}
          <div className="absolute bottom-40 left-4 flex items-center text-gray-100 z-10">
            <img
              src={reel.user.profilePic}
              className="w-12 h-12 rounded-full object-cover mr-3 ring-2 ring-purple-600 shadow-lg"
              alt="profile"
            />
            <div>
              <div className="font-semibold text-white flex items-center space-x-2">
                <span className="text-lg">@{reel.user.username}</span>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  animate={{
                    backgroundColor: followingMap[reel.id] ? '#9c4dcc' : '#8b5cf6', // Purple variations
                    color: followingMap[reel.id] ? '#fff' : '#fff', // White text for both
                  }}
                  transition={{ duration: 0.3 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setFollowingMap((prev) => ({
                      ...prev,
                      [reel.id]: !prev[reel.id],
                    }));
                  }}
                  className={`ml-2 px-5 py-1.5 text-sm rounded-full font-medium border transition-all duration-300 ease-in-out shadow-md ${followingMap[reel.id]
                      ? 'border-purple-700 bg-purple-700 text-white hover:bg-purple-800 hover:border-purple-800 hover:shadow-2xl hover:shadow-purple-500/50 active:bg-purple-600'
                      : 'border-purple-600 bg-purple-600 text-white hover:bg-purple-700 hover:border-purple-700 hover:shadow-lg hover:shadow-purple-400/50 active:bg-purple-500'
                    }`}
                >
                  {followingMap[reel.id] ? 'Following' : 'Follow'}
                </motion.button>
              </div>
              <div className="text-sm text-gray-400 mt-1 max-w-[80vw] whitespace-normal break-words">
                {reel.user.bio}
              </div>
            </div>
          </div>



          {/* Double Tap Animation */}
          <AnimatePresence>
            {liked && (
              <motion.div
                key="like-heart"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex justify-center items-center"
              >
                <BsHeartFill className="text-white text-6xl opacity-80" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}

      {/* Comments Panel */}
      <AnimatePresence>
        {showComments && currentReel?.comments && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 left-0 w-full h-1/2 bg-gray-900 rounded-t-2xl p-4 z-50 overflow-y-auto"
          >
            <div className="text-white text-lg font-bold mb-4">Comments</div>
            {currentReel.comments.map((comment) => (
              <div key={comment.id} className="text-white mb-2">
                <span className="font-semibold text-purple-500">{comment.user}: </span>
                {comment.text}
              </div>
            ))}
            <div className="mt-4 flex items-center">
              <input
                type="text"
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 rounded-full bg-gray-700 text-white focus:outline-none"
              />
              <button className="ml-2 text-purple-400 text-xl">
                <BsSend />
              </button>
            </div>
            <button
              onClick={() => setShowComments(false)}
              className="absolute top-2 right-4 text-white"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
