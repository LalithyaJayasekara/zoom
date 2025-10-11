import { useState, useEffect, useRef } from "react";
import { Send, Bot, User, Mic, MicOff, Volume2, ArrowLeft, MessageSquare, X } from "lucide-react";

export default function Chatbot({ onBack }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm your chatbot assistant. How can I help you today?", sender: "bot" },
  ]);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef(null);
  const synthRef = useRef(typeof window !== "undefined" ? window.speechSynthesis : null);

  useEffect(() => {
    if (typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-US";

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
    }

    return () => {
      recognitionRef.current?.stop();
      synthRef.current?.cancel();
    };
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in your browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const speak = (text) => {
    if (!synthRef.current || !("speechSynthesis" in window)) return;

    synthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthRef.current.speak(utterance);
  };

  const stopSpeaking = () => {
    synthRef.current?.cancel();
    setIsSpeaking(false);
  };

  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) return "Hello! How are you doing today?";
    if (msg.includes("how are you")) return "I'm doing great, thank you for asking! How can I assist you?";
    if (msg.includes("help")) return "I'm here to help! You can ask me questions or just chat with me.";
    if (msg.includes("bye")) return "Goodbye! Have a wonderful day!";
    if (msg.includes("name")) return "I'm a simple chatbot. You can call me ChatBot!";
    return "That's interesting! Tell me more.";
  };

  const handleSend = () => {
    if (input.trim() === "") return;

    const userMessage = { id: Date.now(), text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setTimeout(() => {
      const botReply = getBotResponse(userMessage.text);
      const botMessage = { id: Date.now() + 1, text: botReply, sender: "bot" };
      setMessages((prev) => [...prev, botMessage]);
      speak(botMessage.text);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <>
      {/* Floating chat button */}
      <button
        onClick={() => setOpen((s) => !s)}
        aria-label="Open chat"
        className="fixed right-6 bottom-10 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-[#9333ea] via-[#2563eb] to-[#3730a3] shadow-lg flex items-center justify-center text-white cursor-pointer"
      >
        {open ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* Chat panel */}
      <div
        className={`fixed right-6 bottom-24 z-50 transition-all duration-300 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-4"
        }`}
      >
        <div className="w-[360px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[450px] sm:h-[500px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setOpen(false);
                    onBack && onBack();
                  }}
                  className="p-2 rounded-full hover:bg-white/20 transition-all"
                  title="Back to home"
                >
                  <ArrowLeft size={20} />
                </button>
                <div>
                  <h1 className="text-2xl font-bold">ChatBot</h1>
                  <p className="text-blue-100 text-sm mt-1">Always here to chat with you</p>
                </div>
              </div>
              <button
                onClick={isSpeaking ? stopSpeaking : undefined}
                className={`p-3 rounded-full ${
                  isSpeaking ? "bg-white/20 animate-pulse" : "bg-white/10"
                } transition-all`}
              >
                <Volume2 size={24} className={isSpeaking ? "text-white" : "text-white/60"} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.sender === "bot" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <Bot size={18} className="text-white" />
                  </div>
                )}
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-gray-200 text-gray-800 rounded-bl-none"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
                {message.sender === "user" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                    <User size={18} className="text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-3 bg-gray-50">
            <div className="flex gap-2">
              <button
                onClick={toggleListening}
                className={`p-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  isListening
                    ? "bg-red-500 hover:bg-red-600 focus:ring-red-500 animate-pulse"
                    : "bg-purple-600 hover:bg-purple-700 focus:ring-purple-500"
                } text-white`}
                title={isListening ? "Stop listening" : "Start voice input"}
              >
                {isListening ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={isListening ? "Listening..." : "Type your message..."}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              {isListening ? "🎤 Listening... Speak now" : "Click the microphone to use voice input"}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}