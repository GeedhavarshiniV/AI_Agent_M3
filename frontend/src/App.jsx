import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";

// Placeholder for Member 2's page
const ContentPage = ({ theme, toggleTheme }) => (
  <div className={`min-h-screen flex items-center justify-center ${theme === "dark" ? "bg-[#0a0a0f] text-white" : "bg-[#f5f3ff] text-slate-800"}`}>
    <div className="text-center">
      <div className="text-4xl mb-4">🚧</div>
      <h2 className="text-xl font-bold mb-2">Content Generation Page</h2>
      <p className="text-slate-400 text-sm">Member 2 is building this page</p>
    </div>
  </div>
);

export default function App() {
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/home" element={<Home theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/generate/:type" element={<ContentPage theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}