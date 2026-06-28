import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"], theme: { extend: { colors: { blade: { bg: "#0d1017", orange: "#ff9800" } } } }, plugins: [] };
export default config;
