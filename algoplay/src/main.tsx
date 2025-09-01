import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import App from "./App"; // Keep App.tsx
import Home from "./pages/Home";
import Visualizer from "./pages/Visualizer";
import Practice from "./pages/Practice";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App.tsx will act as Layout
    children: [
      { index: true, element: <Home /> },
      { path: "visualizer", element: <Visualizer /> },
      { path: "practice", element: <Practice /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);