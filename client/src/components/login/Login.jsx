import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

function Login({ handleLogin }) {
    const onSuccess = (credentialResponse) => {
        const decodedUser = jwtDecode(credentialResponse.credential);
        handleLogin(decodedUser); // Pass user data to App.js
    };

    const onFailure = () => {
        console.log("Login Failed!");
    };

    return <GoogleLogin onSuccess={onSuccess} onError={onFailure} />;
}

export default Login;
