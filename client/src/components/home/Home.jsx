import React from "react";
import Navbar from "../navbar/Navbar";
import Snap from "../snaps/Snap";
import Footer from "../footer/Footer";
import { Link } from "react-router-dom";
import PhotoPost from "../PhotoPost/PhotoPost";
import Post from "../posts/Post";

function Home() {
    return (
        <div>
            <Navbar />
            <Snap />
            <Post />
            <Footer />
        </div>
    );
}

export default Home;
