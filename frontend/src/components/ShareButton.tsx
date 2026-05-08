"use client";

import { Share2 } from "lucide-react";

export default function ShareButton() {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Marker - AI Document Intelligence",
          text: "Convert your PDF and Word documents into Markdown instantly with AI!",
          url: window.location.href,
        });
      } catch (err) {
        console.log("Error sharing", err);
      }
    } else {
      // Fallback for desktop/unsupported browsers
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center space-x-2 text-sm font-medium px-4 py-2 rounded-full glass-panel hover:bg-white/10 transition-colors"
    >
      <Share2 className="w-4 h-4 text-primary-orange" />
      <span>Share App</span>
    </button>
  );
}
