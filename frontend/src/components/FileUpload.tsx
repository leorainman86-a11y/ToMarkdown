"use client";

import { useState, useRef } from "react";
import { Upload, FileType, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

export default function FileUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
      setError(null);
      setResult(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setError(null);
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Mocking the conversion process for the preview
      await new Promise((resolve) => setTimeout(resolve, 3000));
      setResult("# " + file.name + "\n\nThis is the converted markdown content using Marker AI.\n\n- Powered by Datalab\n- State of the art conversion\n\n```json\n{\n  \"status\": \"success\"\n}\n```");
    } catch (err) {
      setError("Failed to convert the file. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`glass-panel rounded-2xl p-8 text-center transition-all duration-300 ${
          isDragging ? "border-primary-orange bg-white/10" : ""
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".pdf,.docx,.pptx,.html,.epub"
        />

        {!file ? (
          <div className="flex flex-col items-center space-y-4">
            <div className="p-4 bg-white/5 rounded-full">
              <Upload className="w-12 h-12 text-gray-300" />
            </div>
            <h3 className="text-xl font-semibold">Drop your document here</h3>
            <p className="text-gray-400 text-sm">
              Supports PDF, DOCX, PPTX, HTML, EPUB
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="mt-4 px-6 py-2 bg-gradient-to-r from-primary-purple to-primary-orange rounded-full font-medium hover-glow transition-all"
            >
              Browse Files
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-6">
            <div className="flex items-center space-x-4 p-4 bg-white/10 rounded-xl w-full">
              <FileType className="w-8 h-8 text-primary-orange" />
              <div className="flex-1 text-left overflow-hidden">
                <p className="font-medium truncate">{file.name}</p>
                <p className="text-xs text-gray-400">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              {!isUploading && !result && (
                <button
                  onClick={() => setFile(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              )}
            </div>

            {!result && !error && (
              <button
                onClick={handleUpload}
                disabled={isUploading}
                className="w-full py-3 bg-gradient-to-r from-primary-purple to-primary-orange rounded-xl font-semibold flex justify-center items-center space-x-2 hover-glow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Converting with AI...</span>
                  </>
                ) : (
                  <span>Convert to Markdown</span>
                )}
              </button>
            )}

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center space-x-2 text-red-400 bg-red-400/10 p-3 rounded-lg w-full"
                >
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm">{error}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 glass-panel rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold flex items-center">
                <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                Conversion Complete
              </h3>
              <button
                onClick={() => {
                  setFile(null);
                  setResult(null);
                }}
                className="text-sm px-4 py-1.5 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              >
                Convert Another
              </button>
            </div>
            <div className="bg-black/40 rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap">
                {result}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
