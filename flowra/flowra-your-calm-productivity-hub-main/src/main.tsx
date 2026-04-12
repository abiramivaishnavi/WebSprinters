import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { getTheme } from "./lib/storage";

// Apply theme before render to prevent flash
document.documentElement.classList.toggle('dark', getTheme() === 'dark');

createRoot(document.getElementById("root")!).render(<App />);
