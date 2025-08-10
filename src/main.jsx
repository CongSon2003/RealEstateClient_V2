
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import routers from "./routes.jsx";
// Wrap your application with GoogleOAuthProvider
import { GoogleOAuthProvider } from "@react-oauth/google";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter(routers);

createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
    <RouterProvider router={router} />
  </GoogleOAuthProvider>
);
// git a
