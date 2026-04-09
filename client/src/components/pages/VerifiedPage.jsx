import React from "react";
import { CheckCircle, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const VerifiedPage = () => {
    const navigate = useNavigate();  // Initialize useNavigate

    // Handle navigation to the payment page
    const handleVerifyNow = () => {
        navigate("/payment");  // Redirect to the payment page
    };

    return (
        <div className="bg-gray-900 text-gray-200 min-h-screen p-6">

            {/* Header Section */}
            <div className="max-w-3xl mx-auto text-center mb-12 px-4">
                <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-8">


                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-purple-500 mb-2 animate__animated animate__fadeIn">
                            Account Verified
                        </h1>
                        <p className="text-base md:text-lg text-gray-400 animate__animated animate__fadeIn animate__delay-1s">
                            You're just one step away from unlocking <span className="text-white font-semibold">premium features</span>. Tap below to proceed.
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleVerifyNow}
                    className="bg-gradient-to-br from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 animate__animated animate__fadeIn animate__delay-2s"
                >
                    Unlock Premium Access
                </button>
            </div>


            {/* Benefits of Verified Status */}
            <div className="mt-10 text-center max-w-3xl mx-auto">
                <h3 className="text-3xl text-white font-semibold mb-8 animate__animated animate__fadeIn animate__delay-1s">
                    What You Get as a Verified Member
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Benefit 1: Premium Content */}
                    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all ease-in-out duration-200 animate__animated animate__fadeIn">
                        <CheckCircle size={30} className="text-purple-500 mx-auto mb-4" />
                        <h4 className="text-lg text-white font-semibold mb-2">Access Premium Content</h4>
                        <p className="text-gray-400">
                            Get access to exclusive articles, webinars, and resources only for verified members.
                        </p>
                    </div>
                    {/* Benefit 2: Priority Support */}
                    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all ease-in-out duration-200 animate__animated animate__fadeIn animate__delay-1s">
                        <CheckCircle size={30} className="text-purple-500 mx-auto mb-4" />
                        <h4 className="text-lg text-white font-semibold mb-2">Priority Support</h4>
                        <p className="text-gray-400">
                            Get faster response times for your support queries and issues.
                        </p>
                    </div>
                    {/* Benefit 3: Verified Badge */}
                    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all ease-in-out duration-200 animate__animated animate__fadeIn animate__delay-2s">
                        <CheckCircle size={30} className="text-purple-500 mx-auto mb-4" />
                        <h4 className="text-lg text-white font-semibold mb-2">Verified Badge</h4>
                        <p className="text-gray-400">
                            Show your verified status to others with a special badge on your profile.
                        </p>
                    </div>
                </div>

            </div>

            <div className="flex justify-center items-center gap-8 mt-10">
                {/* User Profile with Verified Badge */}
                <div className="relative animate__animated animate__fadeIn animate__delay-2s">
                    <img
                        src="https://res.cloudinary.com/dxf9qwh9a/image/upload/v1743075092/social_media_posts/chbxsblkyjymkxngdk1e.jpg"  // Profile image placeholder
                        alt="User Profile"
                        className="w-20 h-20 rounded-full object-cover bg-gray-700 transition-transform transform hover:scale-110"
                    />
                    <div className="absolute top-0 right-0 p-2 bg-green-500 rounded-full">
                        <ShieldCheck size={20} className="text-white" />
                    </div>
                </div>
                {/* User Information */}
                <div className="text-left text-gray-300 animate__animated animate__fadeIn animate__delay-2s">
                    <h3 className="text-xl font-semibold text-white">John Doe</h3>
                    <p className="text-sm">Verified Member</p>
                </div>
            </div>

        </div>

    );
};

export default VerifiedPage;
