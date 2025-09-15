import React, { useState, useRef, useEffect } from "react";
import { MicrophoneIcon, SendIcon, PlusIcon } from "./Icons";

interface SearchBarProps {
  onFocus: () => void;
  onBlur: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onFocus, onBlur }) => {
  const [inputValue, setInputValue] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const recognitionRef = useRef<any>(null);
  const [listening, setListening] = useState(false);
  const endDelayRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Auto-resize textarea when typing
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"; // reset
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [inputValue]);

  // Initialize Speech Recognition
  const initRecognition = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser 😢");
      return null;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join("");
      setInputValue(transcript);
    };

    recognition.onend = () => {
      if (endDelayRef.current) clearTimeout(endDelayRef.current);
      endDelayRef.current = setTimeout(() => {
        setListening(false);
      }, 2000); // wait 2 seconds before ending
    };

    return recognition;
  };

  const handleVoiceInput = () => {
    if (!listening) {
      if (!recognitionRef.current) {
        recognitionRef.current = initRecognition();
      }
      recognitionRef.current?.start();
      setListening(true);
    } else {
      recognitionRef.current?.stop();
      setListening(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setUploadedFile(files[0]);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full max-w-2xl mt-12">
      <div className="relative flex items-center bg-white/10 backdrop-blur-sm rounded-full p-2 border border-white/20 shadow-lg">
        
        {/* File Upload Button */}
        <button
          className="p-2 text-gray-300 hover:text-white transition-colors"
          aria-label="Upload file"
          onClick={() => fileInputRef.current?.click()}
        >
          <PlusIcon className="w-6 h-6" />
        </button>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileUpload}
        />

        {/* Show uploaded file inside bar */}
        {uploadedFile && (
          <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 ml-2">
            {uploadedFile.type.startsWith("image/") ? (
              <img
                src={URL.createObjectURL(uploadedFile)}
                alt="preview"
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <span className="text-sm text-white truncate max-w-[100px]">
                {uploadedFile.name}
              </span>
            )}
            <button
              onClick={removeFile}
              className="text-red-400 hover:text-red-600 font-bold"
            >
              ✕
            </button>
          </div>
        )}

        {/* Multi-line Text Area */}
        <textarea
          ref={textareaRef}
          placeholder="Ask anything"
          className="flex-grow resize-none bg-transparent text-white placeholder-gray-400 text-lg px-2 focus:outline-none max-h-40 overflow-y-auto"
          aria-label="Search input"
          onFocus={onFocus}
          onBlur={onBlur}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          rows={1} // starts with single line
        />

        {/* Mic Button */}
        <button
          className={`p-2 transition-all duration-300 transform ${
            listening
              ? "scale-125 text-red-500 animate-pulse"
              : "scale-100 text-gray-300 hover:text-white"
          }`}
          aria-label="Use voice input"
          onClick={handleVoiceInput}
        >
          <MicrophoneIcon className="w-6 h-6" />
        </button>

        {/* Send Button */}
        <button
          className="p-2.5 bg-white rounded-full text-purple-500 hover:bg-gray-200 transition-colors duration-300"
          aria-label="Send"
          onClick={() =>
            console.log("Send:", inputValue, "File:", uploadedFile)
          }
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
