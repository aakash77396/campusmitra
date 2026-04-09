import React from 'react'

function Button() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };
    return (
        <div>
            <button onClick={() => setIsOpen(true)} className="fixed top-4 right-4 z-50">
                <Menu size={24} />
            </button>
             {/* <motion.button
                        onClick={handleLogout}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-red-500 p-2"
                    >
                        <BiLogOut className="text-xl rotate-180" />
                    </motion.button> */}



        </div>
    )
}

export default Button
