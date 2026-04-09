import React from "react";
import AppLayout from "../components/AppLayout";
import Stories from "../components/Stories";
import PostsFeed from "../components/PostsFeed";

const Post = () => {
    return (
        <div>
            <Stories />
            <PostsFeed />
        </div>
    );
};

export default Post;
