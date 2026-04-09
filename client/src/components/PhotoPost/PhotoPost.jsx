import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faThumbsUp,
    faComment,
    faShare,
    faDownload,
    faBookmark,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "../PhotoPost/PhotoPost.css";

const PhotoPost = ({ image, caption, author, timestamp, userProfile }) => {
    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="photo-post">
            {/* Header */}
            <div className="photo-post-header">
                {/* User Profile */}
                <div
                    className="user-profile"
                    onClick={() =>
                        navigate(`/user-profile/${author || "unknown"}`)
                    }
                >
                    <img
                        src={
                            userProfile?.dp || "https://via.placeholder.com/50"
                        }
                        alt={`${author || "User"}'s profile`}
                        className="profile-image-small"
                    />
                </div>
                <div className="photo-post-author">
                    {author || "Unknown Author"}
                </div>
                {timestamp && (
                    <div className="photo-post-timestamp">
                        {new Date(timestamp).toLocaleString()}
                    </div>
                )}
            </div>

            {/* Post Image */}
            <img
                src={image || "https://via.placeholder.com/600"}
                alt="Post Image"
                className="photo-post-image"
            />

            {/* Actions */}
            <div className="photo-post-actions">
                <button
                    onClick={() => setLiked((prev) => !prev)}
                    className={`action-btn ${liked ? "liked" : ""}`}
                >
                    <FontAwesomeIcon icon={faThumbsUp} />
                </button>
                <button className="action-btn">
                    <FontAwesomeIcon icon={faComment} />
                </button>
                <button className="action-btn">
                    <FontAwesomeIcon icon={faShare} />
                </button>
                <button className="action-btn">
                    <FontAwesomeIcon icon={faDownload} />
                </button>
                <button
                    onClick={() => setSaved((prev) => !prev)}
                    className={`action-btn ${saved ? "saved" : ""}`}
                >
                    <FontAwesomeIcon icon={faBookmark} />
                </button>
            </div>

            {/* Caption */}
            <div className="photo-post-caption">
                {caption || "No caption provided"}
            </div>
        </div>
    );
};

export default PhotoPost;
