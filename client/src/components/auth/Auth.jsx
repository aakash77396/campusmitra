import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

function Auth() {
    const { user, loginWithRedirect, isAuthenticated, logout, isLoading } =
        useAuth0();

    console.log("current user", user);
    if (isLoading) {
        return (
            <div className="h-[100vh] flex justify-center align-middle">
                <img
                    className=" mx-auto my-auto text-center"
                    src="https://www.wdc.govt.nz/files/sharedassets/public/v/2/image-collection/animals/puppy-square.jpg?dimension=pageimage&w=480"
                    alt="Loading"
                />
            </div>
        );
    }
    return (
        <>
            {isAuthenticated ? (
                <button onClick={(e) => logout()}>logout</button>
            ) : (
                <button onClick={(e) => loginWithRedirect()}>
                    Login with campus connect
                </button>
            )}
        </>
    );
}

export default Auth;
