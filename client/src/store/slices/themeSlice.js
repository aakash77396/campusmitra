import { createSlice } from "@reduxjs/toolkit";

// Load theme from localStorage or use "light" as default
const storedTheme = localStorage.getItem("theme") || "dark";

const themeSlice = createSlice({
    name: "theme",
    initialState: { theme: storedTheme },
    reducers: {
        toggleTheme: (state) => {
            state.theme = state.theme === "light" ? "dark" : "light";
            localStorage.setItem("theme", state.theme); // Persist theme

            // Apply theme class to HTML element
            if (state.theme === "dark") {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
        },
    },
});

// Ensure theme is applied on page load
if (storedTheme === "dark") {
    document.documentElement.classList.add("dark");
}

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
