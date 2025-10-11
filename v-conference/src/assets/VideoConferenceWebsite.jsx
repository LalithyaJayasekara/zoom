import React from "react";
import { Video, ChevronRight, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function VideoConferenceWebsite() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navigation Bar */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo Section */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/videoconference")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3730a3] via-[#2563eb] to-[#9333ea] flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#3730a3] via-[#2563eb] to-[#9333ea] bg-clip-text text-transparent">
              EduVerse
            </span>
          </div>

          {/* Buttons Section */}
          <div className="hidden md:flex items-center gap-6">
            {/* 🔙 Back to Dashboard */}
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 px-5 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>

            {/* 🚀 Get Started */}
            <button
              onClick={() => navigate("/meeting")}
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#3730a3] via-[#2563eb] to-[#9333ea] text-white font-medium hover:shadow-lg hover:scale-105 transition-all"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-40 px-6 text-center max-w-4xl mx-auto flex-grow">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
          Video Meetings
          <span className="block bg-gradient-to-r from-[#3730a3] via-[#2563eb] to-[#9333ea] bg-clip-text text-transparent">
            Made Simple
          </span>
        </h1>

        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Connect with your team from anywhere in the world. Crystal clear video,
          powerful features, and unmatched reliability.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate("/meeting")}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#3730a3] via-[#2563eb] to-[#9333ea] text-white font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2"
          >
            Start Free Meeting
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6 mt-auto">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3730a3] via-[#2563eb] to-[#9333ea] flex items-center justify-center">
              <Video className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">EduVerse</span>
          </div>
          <p className="mb-4">© 2025 EduVerse. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-white transition">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms
            </a>
            <a href="#" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}