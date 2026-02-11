/** @type {import('tailwindcss').Config} */
module.exports = {
    // NOTE: Update this to include the paths to all of your component files.
    content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
    darkMode: 'class',
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#6b21a8',
                    dark: '#0b2447',
                },
                secondary: {
                    light: '#7c3aed',
                    dark: '#6d28d9',
                },
                background: {
                    light: '#f8fafc',
                    dark: '#071033',
                },
                glass: {
                    light: 'rgba(255, 255, 255, 0.65)',
                    dark: 'rgba(12, 18, 28, 0.6)',
                }
            },
        },
    },
    plugins: [],
}
