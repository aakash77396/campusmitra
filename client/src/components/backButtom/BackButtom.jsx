import React from "react";

function BackButtom() {
    //Update Random User ID Every Few Seconds
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch("http://localhost:5001/api/users");
                const data = await response.json();

                if (data.users && data.users.length > 0) {
                    setAllUsers(data.users);
                    selectRandomUser(data.users); // Select first random user
                }
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };

        fetchUsers();
    }, []);

    // Function to pick a random user
    const selectRandomUser = (users) => {
        const userIds = users.map((user) => user.sub);
        if (userIds.length > 0) {
            const randomUserId =
                userIds[Math.floor(Math.random() * userIds.length)];
            setSelectedUserId(randomUserId);
            // console.log("New Random User ID:", randomUserId);
        }
    };

    // Pick a new random user every 1 seconds
    useEffect(() => {
        if (allUsers.length > 0) {
            const interval = setInterval(() => {
                selectRandomUser(allUsers);
            }, 1000); // Change user every 1 seconds

            return () => clearInterval(interval); // Cleanup interval on unmount
        }
    }, [allUsers]);
    return (
        <div className="flex justify-around bg-slate-900 ">
            <div className="flex p-2 max-w-fit">
                <Link className="my-auto" to="/menuBar">
                    <IoMdMenu className="mx-3 justify-center my-auto" />
                </Link>
            </div>
        </div>
    );
}

export default BackButtom;
