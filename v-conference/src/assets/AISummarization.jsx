import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Youtube, Upload, FileText, Loader2, Copy, Download } from "lucide-react";

export default function AISummarization() {
  const navigate = useNavigate();
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

  const handleFileChange = (e) => {
    setVideoFile(e.target.files[0]);
  };

  const handleSummarize = async () => {
    if (!youtubeUrl && !videoFile) {
      alert("Please enter a YouTube URL or upload a video file.");
      return;
    }

  setLoading(true);
  setSummary("");
  setTranscript("");
  setError(null);
  setStatusMessage('Preparing upload...');
    try {
      // If a file was uploaded, send it to the backend video summarization endpoint
      if (videoFile) {
        const form = new FormData();
        form.append('video', videoFile);

        setStatusMessage('Uploading video and extracting audio...');
        const resp = await fetch((process.env.REACT_APP_API_URL || '') + '/api/summarize-video', {
          method: 'POST',
          body: form,
        });

        if (!resp.ok) {
          const text = await resp.text();
          throw new Error(text || 'Upload failed');
        }

        const data = await resp.json();
        // backend returns { transcript, summary }
        setTranscript(data.transcript || '');
        setSummary(data.summary || 'No summary returned.');
        setStatusMessage('Done');
        // scroll to output
        setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 200);
      } else if (youtubeUrl) {
        // Backend cannot fetch YouTube content automatically in current setup.
        // As a pragmatic fallback, send the URL text to /api/summarize and ask for guidance.
        const resp = await fetch((process.env.REACT_APP_API_URL || '') + '/api/summarize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: `Please provide guidance or a short summary for the YouTube link: ${youtubeUrl}` }),
        });

        if (!resp.ok) throw new Error('Summarize request failed');
        const data = await resp.json();
        setSummary(data.summary || 'No summary returned.');
        setStatusMessage('Done');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || String(err));
      setStatusMessage('Failed');
    } finally {
      setLoading(false);
    }
  };

  const copyTranscript = async () => {
    if (!transcript) return;
    try {
      await navigator.clipboard.writeText(transcript);
      alert('Transcript copied to clipboard');
    } catch (err) {
      alert('Failed to copy transcript: ' + err.message);
    }
  };

  const downloadTranscript = () => {
    if (!transcript) return;
    const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (videoFile && videoFile.name ? videoFile.name.replace(/\.[^/.]+$/, '') : 'transcript') + '.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft className="w-5 h-5 text-[#3730a3]" />
            <span className="font-semibold text-lg text-[#3730a3]">Back</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-[#3730a3] via-[#2563eb] to-[#9333ea] bg-clip-text text-transparent">
            AI Video Summarizer
          </h1>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-16 px-6 flex flex-col items-center text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-6 leading-tight">
          Transform Your Videos Into <br />
          <span className="bg-gradient-to-r from-[#3730a3] via-[#2563eb] to-[#9333ea] bg-clip-text text-transparent">
            Concise Summaries
          </span>
        </h2>
        <p className="text-gray-600 mb-12">
          Paste a YouTube video link or upload your own MP4 file to generate a
          smart AI-powered summary.
        </p>

        {/* Input Section */}
        <div className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-8 shadow-sm flex flex-col gap-6">
          {/* YouTube URL */}
          <div className="flex flex-col gap-2 text-left">
            <label className="font-semibold text-gray-700 flex items-center gap-2">
              <Youtube className="text-[#ff0000]" /> YouTube URL
            </label>
            <input
              type="text"
              placeholder="Enter YouTube video link..."
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            />
          </div>

          {/* OR Divider */}
          <div className="flex items-center justify-center my-2">
            <span className="text-gray-400 font-medium text-sm bg-white px-4">OR</span>
          </div>

          {/* File Upload */}
          <div className="flex flex-col gap-2 text-left">
            <label className="font-semibold text-gray-700 flex items-center gap-2">
              <Upload className="text-[#9333ea]" /> Upload MP4 Video
            </label>
            <input
              type="file"
              accept="video/mp4"
              onChange={handleFileChange}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#9333ea]"
            />
            {videoFile && (
              <p className="text-sm text-gray-500 mt-1">
                Selected file: <strong>{videoFile.name}</strong>
              </p>
            )}
          </div>

          {/* Summarize Button */}
          <button
            onClick={handleSummarize}
            disabled={loading}
            className="w-full py-4 mt-4 text-lg font-semibold text-white rounded-xl bg-gradient-to-r from-[#3730a3] via-[#2563eb] to-[#9333ea] hover:shadow-lg hover:scale-[1.02] transition-transform disabled:opacity-70"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin w-5 h-5" /> Summarizing...
              </div>
            ) : (
              "Generate Summary"
            )}
          </button>
        </div>

        {/* Output Section */}
        {summary && (
          <div className="mt-10 w-full bg-white border border-gray-200 rounded-2xl p-8 shadow-lg text-left">
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2 text-[#3730a3]">
              <FileText className="w-5 h-5" /> Summary
            </h3>
            <p className="text-gray-700 leading-relaxed">{summary}</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-auto text-center">
        <p>© 2025 EduVerse. All rights reserved.</p>
      </footer>
    </div>
  );
}