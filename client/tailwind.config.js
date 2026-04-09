/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    colors: {
        navB: "#1c1c1c",
        blue: "#1fb6ff",
        pink: "#ff49db",
        orange: "#ff7849",
        green: "#13ce66",
        "gray-dark": "#273444",
        gray: "#8492a6",
        "gray-light": "#d3dce6",
    },
    theme: {
        fontFamily: {
            nunito: ["Nunito", "sans-serif"],
            likeFont: ["Roboto", "sans-serif"],
            sans: ["ui-sans-serif", "system-ui"],
            serif: ["ui-serif", "Georgia"],
            mono: ["ui-monospace", "SFMono-Regular"],
            display: ["Oswald"],
            body: ['"Open Sans"'],
        },
        extend: {
            backgroundImage: {
                "custom-bg":
                    "url('https://img.freepik.com/free-vector/gradient-instagram-post-frame_52683-146732.jpg?t=st=1737131831~exp=1737135431~hmac=928e6cf6252f7c62f46abbea6f63f4137316ffdf8a682146084e5dbb82dd683a&w=1380')",
            },
        },
    },
    plugins: [],
    
};

