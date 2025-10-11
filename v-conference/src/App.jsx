import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// 🔹 Pages
import LoginPage from "./assets/LoginPage";
import Dashboard from "./assets/Dashboard";
import VideoConferenceWebsite from "./assets/VideoConferenceWebsite";
import MeetingPage from "./assets/MeetingPage";
import AISummarization from "./assets/AISummarization";

// 🔹 Global Components
import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <Router>
      <div className="relative">
        <Routes>
          {/* Default redirect to login */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Authentication */}
          <Route path="/login" element={<LoginPage />} />

          {/* Main Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* AI Summarization */}
          <Route path="/ai-summarization" element={<AISummarization />} />

          {/* Video Conference */}
          <Route path="/videoconference" element={<VideoConferenceWebsite />} />
          <Route path="/meeting" element={<MeetingPage />} />
        </Routes>

        {/* 🌟 Persistent Chatbot visible on all pages */}
        <Chatbot />
      </div>
    </Router>
  );
}
