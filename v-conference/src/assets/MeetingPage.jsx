import React, { useRef, useState, useEffect } from "react";
import { Mic, MicOff, Video, VideoOff, Monitor, X, Hand, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function MeetingPage() {
  const localVideoRef = useRef(null);
  const navigate = useNavigate();

  const [stream, setStream] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [screenStream, setScreenStream] = useState(null);
  const [handRaised, setHandRaised] = useState(false);

  const [participants] = useState([
    { id: 1, name: "Alice", muted: false, videoOff: false },
    { id: 2, name: "Bob", muted: true, videoOff: true },
    { id: 3, name: "Charlie", muted: false, videoOff: true },
  ]);

  useEffect(() => {
    async function getMedia() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        setStream(mediaStream);
        if (localVideoRef.current) localVideoRef.current.srcObject = mediaStream;
      } catch (err) {
        console.error("Error accessing media devices.", err);
      }
    }
    getMedia();
  }, []);

  const toggleMute = () => {
    if (!stream) return;
    stream.getAudioTracks().forEach((track) => (track.enabled = !track.enabled));
    setIsMuted(!isMuted);
  };

  const toggleVideo = () => {
    if (!stream) return;
    stream.getVideoTracks().forEach((track) => (track.enabled = !track.enabled));
    setIsVideoOff(!isVideoOff);
  };

  const startScreenShare = async () => {
    if (isScreenSharing) return stopScreenShare();
    try {
      const sStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      setScreenStream(sStream);
      if (localVideoRef.current) localVideoRef.current.srcObject = sStream;
      setIsScreenSharing(true);

      sStream.getVideoTracks()[0].onended = () => stopScreenShare();
    } catch (err) {
      console.error("Error sharing screen", err);
    }
  };

  const stopScreenShare = () => {
    if (screenStream) {
      screenStream.getTracks().forEach((track) => track.stop());
      setScreenStream(null);
    }
    if (localVideoRef.current) localVideoRef.current.srcObject = stream;
    setIsScreenSharing(false);
  };

  const toggleHand = () => setHandRaised(!handRaised);

  const leaveMeeting = () => {
    if (stream) stream.getTracks().forEach((track) => track.stop());
    if (screenStream) screenStream.getTracks().forEach((track) => track.stop());
    navigate("/videoconference"); // ✅ Go back to VideoConferenceWebsite
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col md:flex-row items-start justify-start p-4 gap-6">
      {/* Main Video Section */}
      <div className="flex-1 flex flex-col items-center w-full md:w-auto">
        <h1 className="text-3xl text-white mb-6 font-bold">Meeting Room</h1>
        <div className="w-full max-w-4xl bg-gray-800 rounded-xl overflow-hidden shadow-lg relative">
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-96 object-cover bg-black"
          />
          {handRaised && (
            <div className="absolute top-4 right-4 bg-yellow-500 p-2 rounded-full flex items-center gap-1">
              <Hand className="w-5 h-5 text-black" />
              <span className="text-black font-bold text-sm">Hand Raised</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex gap-4 mt-6 flex-wrap justify-center">
          <button
            onClick={toggleMute}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${
              isMuted ? "bg-red-600" : "bg-green-600"
            } text-white hover:scale-105 transition`}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            {isMuted ? "Unmute" : "Mute"}
          </button>

          <button
            onClick={toggleVideo}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${
              isVideoOff ? "bg-red-600" : "bg-blue-600"
            } text-white hover:scale-105 transition`}
          >
            {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
            {isVideoOff ? "Start Video" : "Stop Video"}
          </button>

          <button
            onClick={startScreenShare}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${
              isScreenSharing ? "bg-red-600" : "bg-yellow-600"
            } text-white hover:scale-105 transition`}
          >
            <Monitor className="w-5 h-5" />
            {isScreenSharing ? "Stop Screen Share" : "Share Screen"}
          </button>

          <button
            onClick={toggleHand}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${
              handRaised ? "bg-yellow-500" : "bg-gray-700"
            } text-white hover:scale-105 transition`}
          >
            <Hand className="w-5 h-5" />
            {handRaised ? "Lower Hand" : "Raise Hand"}
          </button>

          <button
            onClick={leaveMeeting}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-gray-700 text-white hover:bg-red-600 hover:scale-105 transition"
          >
            <X className="w-5 h-5" />
            Leave Meeting
          </button>
        </div>
      </div>

      {/* Participants List */}
      <div className="w-64 bg-gray-800 rounded-xl p-4 flex-shrink-0">
        <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <User className="w-5 h-5" /> Participants ({participants.length})
        </h2>
        <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto">
          {participants.map((p) => (
            <div key={p.id} className="flex items-center justify-between bg-gray-700 p-2 rounded-lg">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-white" />
                <span className="text-white">{p.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {p.muted ? <MicOff className="w-4 h-4 text-red-500" /> : <Mic className="w-4 h-4 text-green-500" />}
                {p.videoOff ? <VideoOff className="w-4 h-4 text-red-500" /> : <Video className="w-4 h-4 text-green-500" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}