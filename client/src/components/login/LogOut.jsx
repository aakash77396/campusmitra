import React from "react";

function Logout({ handleLogout }) {
    const handleClick = () => {
        handleLogout(); // Call logout from App.js
    };

    return (
        <button className="text-center mx-auto max-w-md" onClick={handleClick}>
            Log Out
        </button>
    );
}

export default Logout;
