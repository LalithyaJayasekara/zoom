import React from "react";
import { useNavigate } from "react-router-dom";
import { Video, Cpu, Gamepad, BookOpen, User } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();

  const features = [
    {
      name: "Video Conference",
      icon: <Video className="w-8 h-8" />,
      route: "/videoconference",
      description: "Host and join video meetings seamlessly",
    },
    {
      name: "AI Summarization",
      icon: <Cpu className="w-8 h-8" />,
      route: "/ai-summarization",
      description: "Summarize lectures and notes instantly",
    },
    {
      name: "Games",
      icon: <Gamepad className="w-8 h-8" />,
      route: "/games",
      description: "Engage with educational games and quizzes",
    },
    {
      name: "LMS",
      icon: <BookOpen className="w-8 h-8" />,
      route: "/lms",
      description: "Access courses, materials, and assignments",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900 p-8 relative">
      {/* Header */}
      <header className="flex items-center justify-between mb-12">
        <h1
          className="text-2xl font-bold bg-gradient-to-r from-[#3730a3] via-[#2563eb] to-[#9333ea] bg-clip-text text-transparent cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          EduVerse
        </h1>
        <div className="flex items-center gap-4 text-gray-700">
          <User className="w-6 h-6" />
          <span>John</span>
        </div>
      </header>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 flex-grow mb-20">
        {features.map((feature, i) => (
          <div
            key={i}
            onClick={() => navigate(feature.route)}
            className="bg-gradient-to-br from-[#3730a3] via-[#2563eb] to-[#9333ea] p-6 rounded-3xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-transform duration-300 flex flex-col gap-4 text-white"
          >
            <div className="w-14 h-14 flex items-center justify-center bg-white/20 rounded-xl mb-2">
              {feature.icon}
            </div>
            <h2 className="text-2xl font-bold">{feature.name}</h2>
            <p className="text-white/80">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-auto w-full bg-gray-900 text-gray-400 py-12 px-6">
        <div className="w-full text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3730a3] via-[#2563eb] to-[#9333ea] flex items-center justify-center cursor-pointer">
              <Video className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white cursor-pointer">EduVerse</span>
          </div>
          <p className="mb-4">© 2025 EduVerse. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-white transition cursor-pointer">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition cursor-pointer">
              Terms
            </a>
            <a href="#" className="hover:text-white transition cursor-pointer">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
