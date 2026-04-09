import React, { useRef, useState } from "react";

const OpenCamera = () => {
    const videoRef = useRef(null);
    const [cameraActive, setCameraActive] = useState(false);

    const openCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true, // Enable video feed
                audio: false, // Disable audio (optional)
            });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.play();
                setCameraActive(true);
            }
        } catch (error) {
            console.error("Error accessing camera: ", error);
            alert(
                "Unable to access the camera. Please check your permissions."
            );
        }
    };

    const closeCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = videoRef.current.srcObject.getTracks();
            tracks.forEach((track) => track.stop());
            videoRef.current.srcObject = null;
            setCameraActive(false);
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            {!cameraActive ? (
                <button
                    onClick={openCamera}
                    style={{ padding: "10px 20px", fontSize: "16px" }}
                >
                    Open Camera
                </button>
            ) : (
                <button
                    onClick={closeCamera}
                    style={{ padding: "10px 20px", fontSize: "16px" }}
                >
                    Close Camera
                </button>
            )}

            <div style={{ marginTop: "20px" }}>
                <video
                    ref={videoRef}
                    style={{
                        width: "100%",
                        maxWidth: "500px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                    }}
                />
            </div>
        </div>
    );
};

export default OpenCamera;
