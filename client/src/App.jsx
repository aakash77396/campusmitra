// import React from 'react'
// import { useState, useEffect } from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom"
// import { GoogleOAuthProvider } from '@react-oauth/google';
// import { UserProvider, UserContext } from './UserContext';
// import { useContext } from "react";
// import { Outlet } from 'react-router-dom';

// import ProfilePic from './components/UserProfile/ProfilePic'
// import InternetStatus from './components/InternetStatus/InternetStatus';

// import Home from './components/home/Home'
// import MenuBar from './components/menuBar/MenuBar'
// import Notifications from './components/notifications/Notifications'
// import Navbar from './components/navbar/Navbar'
// import './App.css'
// import Snap from './components/snaps/Snap'
// import Footer from './components/footer/Footer'
// import KaraokeParty from './components/karaokeParty/KaraokeParty'
// import SelectOptions from './components/SelectOptions/SelectOptions'
// import UserGalleryIMG from './components/UserGallery/UserGalleryIMG'
// import UserGalleryVideo from './components/UserGallery/UserGalleryVideos'
// import Live from './components/UserGallery/Live'
// import PhotoPost from './components/PhotoPost/PhotoPost'
// import UserProfile from './components/UserProfile/UserProfile'
// import Login from './components/login/Login'
// import Logout from './components/login/LogOut';
// import Profile from './components/UserProfile/Profile'
// import LoginPage from './components/LoginPage/LoginPage';
// // vishal codes
// import img1 from "/assets/img/img1.jpg?url";
// import img2 from "/assets/img/img2.jpg?url";
// import img3 from "/assets/img/img3.jpg?url";
// import img4 from "/assets/img/img4.jpg?url";
// import img5 from "/assets/img/img5.jpg?url";
// import img6 from "/assets/img/img6.jpg?url";
// import img7 from "/assets/img/img7.jpg?url";
// import img8 from "/assets/img/img8.jpg?url";
// import img9 from "/assets/img/img9.jpg?url";
// import img10 from "/assets/img/img10.jpg?url";
// import cc from "/assets/img/cc.png?url";
// import { ToastContainer } from "react-toastify";

// import LandingPageNavbar from "./pages/LandingPage/Navbar"
// import LandingPage from './pages/LandingPage/LandingPage';
// import Signup from "./pages/Auth/Signup/Signup"
// import AuthLogin from "./pages/Auth/Login/Login"

// const clientID = "339376379692-o2tr0e7vshbpelk4qhee9sp2rce680b3.apps.googleusercontent.com"; // Replace with your actual Google Client ID

// const App = () => {

//   const [user, setUser] = useState(null);
//   const [currentUser, setCurrentUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const handleLogin = async (userData) => {
//     try {
//       setUser(userData); // Update state only

//       const response = await fetch("http://localhost:5001/api/users", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           sub: userData.sub,
//           name: userData.name,
//           email: userData.email,
//           email_verified: userData.email_verified,
//           picture: userData.picture,
//         })
//       });

//       const data = await response.json();
//       console.log("Server Response:", data);

//       if (data.user) {
//         setUser(data.user); // Set user from server response instead of local storage
//       }
//     } catch (error) {
//       console.error("Error sending user data:", error);
//     }
//   };

//   const handleLogout = () => {
//     setUser(null);
//     localStorage.removeItem("user"); // Remove user data from localStorage
//   };

//   if (loading) {
//     console.log("loading");
//   }

//   return (
//     <>

// <ToastContainer />
//     <InternetStatus/>
//       <GoogleOAuthProvider clientId={clientID}>
//         <UserProvider> {/* Wrap your app with UserProvider */}
//           {user ? (
//             <Router >
//               <Routes>
//                 <Route element={<Layout user={user} />}>

//                   <Route path='/' element={<Home />} />
//                   <Route path='/menubar' element={<MenuBar />} />
//                   <Route path='/notifications' element={<Notifications />} />
//                   <Route path='/navbar' element={<Navbar />} />
//                   <Route path='/snap' element={<Snap />} />
//                   <Route path='/footer' element={<Footer />} />
//                   <Route path='/karaoke' element={<KaraokeParty />} />
//                   <Route path='/select' element={<SelectOptions />} />
//                   <Route path='/post' element={<UserGalleryIMG user={user} />} />
//                   <Route path='/reels' element={<UserGalleryVideo />} />
//                   <Route path='/live' element={<Live />} />
//                   <Route path='/photopost' element={<PhotoPost />} />
//                   <Route path='/login' element={<AuthLogin />} />
//                   <Route path='/profile' element={<Profile />} />
//                   <Route path='/userprofile' element={<UserProfile />} />
//                   <Route path='/edit' element={<ProfilePic />} />
//                 </Route>
//               </Routes>

//             </Router>

//           ) : (
//             <>
//             <Router>
//               <LandingPageNavbar handleLogin={handleLogin}/>
//               <Routes>
//                 <Route path='/' element={<LandingPage />} />
//                 <Route path='/login' element={<AuthLogin />} />
//                 <Route path='/signup' element={<Signup />} />
//               </Routes>

//               </Router>
//               {/* <div className='text-center mx-auto max-w-md block text-2xl p-2 mb-10'>
//                 <Login className="text-center mx-auto max-w-md block text-2xl p-2 " handleLogin={handleLogin} />
//               </div> */}

//             </>
//           )}
//         </UserProvider>
//       </GoogleOAuthProvider>
//     </>
//   )
// }

// const Layout = ({ user }) => {
//   return (
//     <div>
//       {/* <Profile /> */}
//       {/* <h1>Welcome, {user?.name}</h1> */}
//       <Outlet context={user} />
//     </div>
//   );
// };

// export default App;
// export { Layout };

import React from "react";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthGuard from "./routes/AuthGuard";
import { useSelector } from "react-redux";

// pages
import LandingPageNavbar from "./pages/LandingPage/Navbar";
import LandingPage from "./pages/LandingPage/LandingPage";
import Signup from "./pages/Auth/Signup/Signup";
import AuthLogin from "./pages/Auth/Login/Login";
import Unauthorized from "./pages/Auth/Unauthorized/Unauthorized";

// users and admin
import AppLayout from "./pages/Users/components/AppLayout";
import Post from "./pages/Users/Post/Post";
import Profile from "./pages/Users/Profile/Profile";
import NotFound from "./pages/Users/components/NotFound";
import ReelsPage from "./pages/Users/components/ReelsPage";
// admin
import DashboardLayout from "./pages/Admin/Components/DashboardLayout";
import Dashboard from "./pages/Admin/Dashboard/Dashboard";
import All_users from "./pages/Admin/All_users/All_users";
import Friends from "./pages/Users/Friends/Friends";
import Create from "./pages/Users/create/create";
import UserProfile from "./pages/Users/Profile/UserProfile";
import EditProfile from "./pages/Users/Profile/EditProfile";

// all colleges list
import CollegeList from "./pages/CollegeList/CollegeList";

// all colleges latest events/notices board
import CollegesNoticeHub from "./components/CollegesNoticeHub/CollegesNoticeHub";

//RRSDCE BEGUSARAI
import RRSDCE from "./components/collegePage/RRSDCE";
import CSEBranchPage from "./components/branchPage/CSEBranchPage";
import EEEBranchPage from './components/branchPage/EEEBranchPage';
import DSBranchPage from "./components/branchPage/DSBranchPage";
import CIVILBranchPage from "./components/branchPage/CIVILBranchPage";
import MECHBranchPage from "./components/branchPage/MECHBranchPage.JSX";
import CHEBranchPage from "./components/branchPage/CHEBranchPage";

// menu
import RightSideMenu from "./components/menuBar/RightSideMenu";

//Menu pages
import TrendingLeadershipPage from "./components/pages/Trending";
import LibraryPage from "./components/pages/LibraryPage";
import VerifiedPage from "./components/pages/VerifiedPage";
import InternshipsAndJobsPage from "./components/pages/InternshipJob";
import CampusMarketplacePage from "./components/pages/CampusMarketPlace";
import FeedbackSupportPage from "./components/pages/FeedbackSupport";
import PollSurveyPage from "./components/pages/PollSurvey";
import MemesFunPage from "./components/pages/MemesFunPage";
import EventsWorkshopsPage from "./components/pages/EventWorkshop";
import StudyGroupsDiscussionsPage from "./components/pages/StudyGroupsDiscussionsPage";
import DailyRoutine from "./components/pages/DailyRoutine";

const App = () => {
    const { user, token } = useSelector((state) => state.auth);

    return (
        <Router>
            {user === null && token === null ? (
                <>
                    <LandingPageNavbar />
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/login" element={<AuthLogin />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route
                            path="/unauthorized"
                            element={<Unauthorized />}
                        />
                    </Routes>
                </>
            ) : (
                ""
            )}

            {user?.role == "user" && token ? (
                <AppLayout>
                    <Routes>
                        <Route
                            element={
                                <AuthGuard allowedRoles={["user", "admin"]} />
                            }
                        >
                            <Route path="/" element={<Post />} />
                            <Route path="/post" element={<Post />} />
                            <Route path="/create" element={<Create />} />
                            <Route path="/friends" element={<Friends />} />
                            <Route path="/profile" element={<Profile />} />
                            <Route path="/edit-profile" element={<EditProfile />} />
                            <Route path="/profile/:id" element={<UserProfile />} />
                            <Route path="*" element={<NotFound />} />
                            <Route path="/college-dashboard" element={<CollegeList />} />
                            <Route path="/reels" element={<ReelsPage />} />

                            {/* {all colleges notices board } */}
                            <Route path="/college-NoticeHub" element={<CollegesNoticeHub />} />

                            {/* Define specific routes for known colleges */}
                            <Route path="/college/rrsdcebegusarai" element={<RRSDCE />} />
                            <Route path="/college/rrsdcebegusarai/cse" element={<CSEBranchPage />} />
                            <Route path="/college/rrsdcebegusarai/eee" element={<EEEBranchPage />} />
                            <Route path="/college/rrsdcebegusarai/mech" element={<MECHBranchPage />} />
                            <Route path="/college/rrsdcebegusarai/ds" element={<DSBranchPage />} />
                            <Route path="/college/rrsdcebegusarai/che" element={<CHEBranchPage />} />
                            <Route path="/college/rrsdcebegusarai/civil" element={<CIVILBranchPage />} />
                            <Route path="/menu" element={<RightSideMenu />} />
                            <Route path="/trending" element={<TrendingLeadershipPage />} />
                            <Route path="/library" element={<LibraryPage />} />
                            <Route path="/verified" element={<VerifiedPage />} />
                            <Route path="/internship" element={<InternshipsAndJobsPage />} />
                            <Route path="/marketplace" element={<CampusMarketplacePage />} />
                            <Route path="/feedback" element={<FeedbackSupportPage />} />
                            <Route path="/polls" element={<PollSurveyPage />} />
                            <Route path="/memes" element={<MemesFunPage />} />
                            <Route path="/events" element={<EventsWorkshopsPage />} />
                            <Route path="/groups" element={<StudyGroupsDiscussionsPage />} />
                            <Route path="/focuspad" element={<DailyRoutine />} />

                        </Route>
                    </Routes>
                </AppLayout>
            ) : (
                ""
            )}

            {/* Admin-Only Route */}
            {user?.role == "admin" && token ? (
                <DashboardLayout>
                    <Routes>
                        <Route element={<AuthGuard allowedRoles={["admin"]} />}>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/all_users" element={<All_users />} />
                        </Route>
                    </Routes>
                </DashboardLayout>
            ) : (
                ""
            )}
        </Router>
    );
};
export default App;
