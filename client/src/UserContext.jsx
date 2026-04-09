import { User } from "@auth0/auth0-react";
import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [allUsers, setAllUser] = useState(null);
    const [AllUserIds, setAllUserIds] = useState(null);
    const [randomUserIds, setRandomUserIds] = useState([]);
    const [SelectedUserId, setSelectedUserId] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true); // Handle async loading
    const [error, setError] = useState(null); // To capture any error during fetch

    const [aakash, setaakash] = useState(null);

    // Fetch All users data from the backend on app load

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch(
                    "http://ec2-54-227-209-52.compute-1.amazonaws.com:5001/api/users"
                );
                const data = await response.json();
                setAllUser(data.users); // Store the fetched users in state

                if (data.users && data.users.length > 0) {
                    const userIds = data.users.map((user) => user.sub); // Extract all user IDs
                    setAllUserIds(userIds); // Store in state
                    const randomUserId =
                        userIds[Math.floor(Math.random() * userIds.length)];
                    setSelectedUserId(randomUserId); // Store selected user ID in state
                }
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };

        fetchUsers();
    }, []);

    // Login Function
    // const login = async (userData) => {
    //     try {
    //         const response = await fetch(
    //             "http://ec2-54-227-209-52.compute-1.amazonaws.com:5001/api/auth/login",
    //             {
    //                 method: "POST",
    //                 headers: { "Content-Type": "application/json" },
    //                 credentials: "include", // Ensures cookies (session) are stored
    //                 body: JSON.stringify(userData),
    //             }
    //         );

    //         const data = await response.json();
    //         if (data.user) {
    //             setUser(data.user);
    //         }
    //     } catch (error) {
    //         console.error("Login error:", error);
    //     }
    // };

    // Logout Function
    // const logout = async () => {
    //     try {
    //         await fetch(
    //             "http://ec2-54-227-209-52.compute-1.amazonaws.com:5001/api/auth/logout",
    //             {
    //                 method: "POST",
    //                 credentials: "include",
    //             }
    //         );
    //         setUser(null);
    //     } catch (error) {
    //         console.error("Logout error:", error);
    //     }
    // };

    return (
        <UserContext.Provider
            value={{ user, aakash, currentUser, login, logout, loading, error }}
        >
            {children}
        </UserContext.Provider>
    );
};
