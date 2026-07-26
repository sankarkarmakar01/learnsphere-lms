import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import QuizHolder from "./context/QuizHolder.jsx";
import AppWrapper from "./context/AppWrapper.jsx";

window.BACKEND_URL = import.meta.env.VITE_API_URL || window.BACKEND_URL;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <QuizHolder>
          <AppWrapper>
            <App />
          </AppWrapper>
        </QuizHolder>
      </AuthProvider>
      <ToastContainer />
    </BrowserRouter>
  </StrictMode>
);
