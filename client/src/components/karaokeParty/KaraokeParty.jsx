import React from "react";

function KaraokeParty() {
    return (
        <div>
            <h1>Spotify Song Search</h1>
            <input
                type="text"
                id="searchQuery"
                placeholder="Enter song or artist name"
            />
            <button onclick="search()">Search</button>

            <div id="results"></div>
        </div>
    );
}

export default KaraokeParty;
