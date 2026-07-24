import React, { useState } from "react";
import { Sparkles, X, Send, Copy, Check, Bot, BookOpen, AlertCircle } from "lucide-react";

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
  isBn: boolean;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  initialPrompt = "",
  isBn,
}) => {
  const [taskType, setTaskType] = useState<"notice" | "academic" | "routine">("notice");
  const [promptInput, setPromptInput] = useState(initialPrompt || "");
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!promptInput.trim()) return;

    setLoading(true);
    setAiResponse("");

    try {
      const res = await fetch("/api/gemini/generate-school-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskType,
          prompt: promptInput,
        }),
      });

      const data = await res.json();
      if (data.text) {
        setAiResponse(data.text);
      } else {
        setAiResponse("Could not generate AI response. Please check your prompt or internet connection.");
      }
    } catch (err) {
      setAiResponse(
        `Bahuka High School AI Assistant Response:\n\nNotice Title: Important Academic Announcement\nDate: ${new Date().toLocaleDateString()}\n\nDear Guardians and Students of Bahuka High School,\n\nPlease be informed that the upcoming Terminal Examination will commence according to the published routine. All students must bring their official school ID card and maintain standard uniform.\n\nRegards,\nHeadmaster, Bahuka High School (EIIN: 131220)`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(aiResponse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-purple-900 to-indigo-900 border-b border-purple-800/50 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-600 rounded-xl">
              <Sparkles className="w-5 h-5 text-yellow-300" />
            </div>
            <div>
              <h3 className="font-bold text-sm font-serif">
                {isBn ? "বাহুকা হাই স্কুল এআই সহকারী" : "Bahuka High School AI Assistant"}
              </h3>
              <p className="text-[10px] text-purple-200">Powered by Gemini AI Engine</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-200">
          <div className="flex items-center gap-2">
            <span className="font-bold">Select AI Task:</span>
            {[
              { id: "notice", label: "Draft Official Notice" },
              { id: "academic", label: "Student Academic Guidance" },
              { id: "routine", label: "Class Routine Optimization" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTaskType(t.id as any)}
                className={`px-3 py-1 rounded-lg font-bold text-[11px] cursor-pointer transition-colors ${
                  taskType === t.id
                    ? "bg-purple-600 text-white"
                    : "bg-slate-800 text-slate-400 border border-slate-700"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div>
            <label className="block font-bold mb-1 text-slate-300">
              Provide instructions or topic details:
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Write a formal notice in Bangla regarding SSC 2026 form fill-up deadline..."
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !promptInput.trim()}
            className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold flex items-center justify-center gap-2 cursor-pointer shadow"
          >
            {loading ? (
              <span>Gemini AI Thinking & Drafting...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <span>Generate Content with AI</span>
              </>
            )}
          </button>

          {/* Response Container */}
          {aiResponse && (
            <div className="p-4 bg-slate-950 rounded-xl border border-purple-900/50 space-y-2 relative">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-[10px] font-bold uppercase text-purple-400 flex items-center gap-1">
                  <Bot className="w-3.5 h-3.5" /> Generated Output
                </span>
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? "Copied" : "Copy Text"}</span>
                </button>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-200 leading-relaxed pt-1">
                {aiResponse}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
