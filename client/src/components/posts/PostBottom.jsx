import React from "react";

function PostBottom() {
    return (
        <div
            key={`${item.user.userId}-${item.post._id}-${item.imgIndex}`}
            className="max-w-md mx-auto p-4 bg-white rounded-xl shadow-lg"
            ref={index === displayQueue.length - 1 ? lastPostRef : null}
        >
            {/* Post Header */}
            <PostHeader user={item.user} post={item.post} />

            {/* Post Image */}
            {item.post.base64Image?.length > 0 && (
                <img
                    className="w-full rounded-md shadow-md border border-gray-200"
                    src={`${serverUrl}${item.post.base64Image[item.imgIndex]}`}
                    alt="Post"
                />
            )}
        </div>
    );
}

export default PostBottom;
