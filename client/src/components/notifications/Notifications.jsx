import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

function Notifications() {
    return (
        <div className="max-w-md mx-auto">
            <ul className="list-none bg-slate-100 text-left p-2 min-h-screen max-w-md mx-auto">
                <div className="flex p-2 text-base">
                    <Link className="my-auto" to="/">
                        <FaArrowLeft className="my-auto" />
                    </Link>
                    <h2 className="mx-5 my-auto  text-slate-800 text-xl">
                        Notifications
                    </h2>
                </div>
                <li className="flex justify-around p-2">
                    <img
                        src="https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?cs=srgb&dl=pexels-pixabay-56866.jpg&fm=jpg"
                        alt=""
                        className="w-10 h-10 rounded-full border border-slate-600 justify-start my-auto"
                    />
                    <div className="flex flex-wrap my-auto ">
                        <h4 className="mx-2 font-nunito my-auto text-slate-900">
                            _quite_./_
                        </h4>
                        <p className="mx-2 font-likeFont text-base my-auto text-slate-700">
                            liked your post{" "}
                        </p>
                        <h6 className="mx-2 font-nunito my-auto text-slate-900">
                            {" "}
                            time
                        </h6>
                    </div>

                    <img
                        src="https://images.pexels.com/photos/341970/pexels-photo-341970.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                        alt=""
                        className="w-14 h-14 rounded-lg justify-end"
                    />
                </li>
                <li className="flex justify-around p-2">
                    <img
                        src="https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?cs=srgb&dl=pexels-pixabay-56866.jpg&fm=jpg"
                        alt=""
                        className="w-10 h-10 rounded-full border border-slate-600 justify-start my-auto"
                    />
                    <div className="flex flex-wrap my-auto ">
                        <h4 className="mx-2 font-nunito my-auto text-slate-900">
                            _quite_./_
                        </h4>
                        <p className="mx-2 font-likeFont text-base my-auto text-slate-700">
                            liked your post{" "}
                        </p>
                        <h6 className="mx-2 font-nunito my-auto text-slate-900">
                            {" "}
                            time
                        </h6>
                    </div>

                    <img
                        src="https://images.pexels.com/photos/341970/pexels-photo-341970.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                        alt=""
                        className="w-14 h-14 rounded-lg justify-end"
                    />
                </li>
            </ul>
        </div>
    );
}

export default Notifications;
