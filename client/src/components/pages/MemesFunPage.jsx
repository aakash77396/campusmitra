import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import Button from "../ui/button";

const initialMemes = [
  {
    id: 1,
    image:
      "https://i.pinimg.com/236x/99/3e/9e/993e9e04c70d185ba702a4ef5edadae7.jpg",
    title: "Hostel Life in One Pic 😂",
    likes: 23,
  },
  {
    id: 2,
    image:
      "https://i.pinimg.com/736x/19/17/05/191705b77dcbff14d8a26cd4ff793d29.jpg",
    title: "When my result out then my mom 🥲",
    likes: 47,
  },
  {
    id: 3,
    image:
      "https://static01.nyt.com/images/2022/01/31/crosswords/31meme-wordplay/31meme-wordplay-mediumSquareAt3X.png",
    title: "The struggle of a college student 🤦‍♂️",
    likes: 12,
  },
  {
    id: 4,
    image:
      "https://i0.wp.com/copyhackers.com/wp-content/uploads/2020/06/90167758_10163286879800083_3052680505649528832_n.jpg?resize=444%2C466&ssl=1",
    title: "When the WiFi goes down 😭",
    likes: 34,
  },
  // Additional 10-15 meme objects can be added here as needed
];

export default function MemesFunPage() {
  const [memes, setMemes] = useState(initialMemes);
  const [newMeme, setNewMeme] = useState({ title: "", image: "" });
  const [selectedMeme, setSelectedMeme] = useState(null);

  const handleLike = (id) => {
    setMemes(
      memes.map((meme) =>
        meme.id === id ? { ...meme, likes: meme.likes + 1 } : meme
      )
    );
  };

  const handleShare = (meme) => {
    const memeLink = window.location.href;
    if (navigator.share) {
      navigator
        .share({
          title: meme.title,
          text: `Check out this meme: ${meme.title}`,
          url: memeLink,
        })
        .then(() => console.log("Meme shared successfully"))
        .catch((error) => console.log("Error sharing:", error));
    } else {
      navigator.clipboard.writeText(memeLink).then(() => {
        alert("Link copied to clipboard! Share with others.");
      });
    }
  };

  const handleUpload = () => {
    if (!newMeme.title || !newMeme.image) return;
    const newEntry = {
      ...newMeme,
      id: memes.length + 1,
      likes: 0,
    };
    setMemes([newEntry, ...memes]);
    setNewMeme({ title: "", image: "" });
  };

  const loadMoreMemes = () => {
    const moreMemes = [
      {
        id: memes.length + 1,
        image:
          "https://preview.redd.it/v8gyxbwdtp161.png?auto=webp&s=e10dab89a9de0bd944f6a5e26e941e91e7072a45",
        title: "That moment when the assignment is due tomorrow 😩",
        likes: 10,
      },
      {
        id: memes.length + 2,
        image:
          "https://nocamels.com/wp-content/uploads/2015/01/babyfistmeme.jpg",
        title: "Why does every lecture feel like this? 😴",
        likes: 18,
      },
      // Add more memes here for loading more
    ];

    setMemes([...memes, ...moreMemes]);
  };

  const handleSelectMeme = (meme) => {
    setSelectedMeme(meme);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6 md:p-12">
      <h1 className="text-4xl font-bold text-center text-purple-400 mb-10">
        🎉 Memes & Fun
      </h1>

      {/* Upload Section */}
      <div className="max-w-xl mx-auto mb-12 bg-gray-800 p-6 rounded-xl shadow space-y-4">
        <h2 className="text-xl font-semibold text-purple-300">Upload Your Meme</h2>
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 rounded bg-gray-700 text-white"
          value={newMeme.title}
          onChange={(e) => setNewMeme({ ...newMeme, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL"
          className="w-full p-2 rounded bg-gray-700 text-white"
          value={newMeme.image}
          onChange={(e) => setNewMeme({ ...newMeme, image: e.target.value })}
        />
        <Button
          onClick={handleUpload}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white"
        >
          Upload Meme
        </Button>
      </div>

      {/* Meme Display Section */}
      <div className="flex flex-wrap gap-6 justify-center">
        {memes.map((meme) => (
          <Card
            key={meme.id}
            className={`bg-gray-800 rounded-2xl overflow-hidden shadow-md w-full sm:w-[100%] transform transition-transform duration-300 hover:scale-105 ${
              selectedMeme?.id === meme.id ? "border-4 border-purple-500" : ""
            }`}
            onClick={() => handleSelectMeme(meme)}
          >
            <CardContent className="p-4">
              <img
                src={meme.image}
                alt={meme.title}
                className="w-full h-[50%] object-cover rounded mb-3 "
              />

              <h3 className="text-lg font-semibold mb-2 text-purple-300">
                {meme.title}
              </h3>
              <div className="flex space-x-4">
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLike(meme.id);
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-1 rounded"
                >
                  ❤️ {meme.likes} Likes
                </Button>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare(meme);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded"
                >
                  🔗 Share
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center mt-6">
        <Button
          onClick={loadMoreMemes}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          Load More Memes
        </Button>
      </div>
    </div>
  );
}
