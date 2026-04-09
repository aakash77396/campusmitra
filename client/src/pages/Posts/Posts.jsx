import { useDispatch, useSelector } from "react-redux";
import { setUser, logout } from "../store/slices/authSlice";

const Profile = () => {
    const dispatch = useDispatch();
    const { user, token } = useSelector((state) => state.auth);

    const handleLogin = () => {
        dispatch(
            setUser({
                user: { name: "John Doe", email: "john@example.com" },
                token: "fake_token_123",
            })
        );
    };

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <div>
            <h2>Profile</h2>
            {user ? (
                <>
                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>
                    <p>Token: {token}</p>
                    <button onClick={handleLogout}>Logout</button>
                </>
            ) : (
                <button onClick={handleLogin}>Login</button>
            )}
        </div>
    );
};

export default Profile;
