import { StrictMode } from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const root = document.getElementById("root");
const app = <StrictMode><App /></StrictMode>;

// The build writes the page into index.html (scripts/prerender.mjs). In dev the root is empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
