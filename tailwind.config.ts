import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                "dark-bg": "#FF510099",
                "card-bg": "#1A1A1A",
                "brand-orange": "#FF5100",
                "brand-gray": "#E5E5E5",
            },
        },
    },
    plugins: [],
};
export default config;