import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "./index.tsx";
import "@/lib/dark-mode.ts";
import { HelmetProvider } from "react-helmet-async";
import "@/lib/locales";

const router = createBrowserRouter([
  {
    path: "/resume",
    element: <Main />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  </React.StrictMode>,
);
