// LIBRARY IMPORTS
import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource/ibm-plex-mono/400.css";

// COMPONENT IMPORTS
import App from "./App";

// CSS IMPORTS
import "./index.css";

// Creating React Webpage using "index.html" root element
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
