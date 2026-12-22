import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { LibraryProvider } from "./context/LibraryContext";
import { router } from "./router";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LibraryProvider><RouterProvider router={router} /></LibraryProvider>
  </StrictMode>,
);
