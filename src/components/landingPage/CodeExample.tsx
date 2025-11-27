import { useState } from "react";
import AnimatedText from "./AnimatedText";

const CodeExample = () => {
  const [activeTab, setActiveTab] = useState("prompt");

  return (
    <div className="bg-gray-900/50 rounded-2xl border border-gray-700/50 backdrop-blur-sm overflow-hidden">
      <div className="flex border-b border-gray-700/50">
        <button
          onClick={() => setActiveTab("prompt")}
          className={`px-6 py-3 text-sm font-medium transition-colors ${
            activeTab === "prompt"
              ? "bg-purple-600/20 text-purple-300 border-b-2 border-purple-500"
              : "text-gray-400 hover:text-white"
          }`}
        >
          Prompt Input
        </button>
        <button
          onClick={() => setActiveTab("github")}
          className={`px-6 py-3 text-sm font-medium transition-colors ${
            activeTab === "github"
              ? "bg-purple-600/20 text-purple-300 border-b-2 border-purple-500"
              : "text-gray-400 hover:text-white"
          }`}
        >
          GitHub Repo
        </button>
      </div>
      <div className="p-6">
        {activeTab === "prompt" ? (
          <div className="space-y-4">
            <div className="text-green-400 text-sm">
              $ eden generate --prompt
            </div>
            <div className="text-gray-300 bg-gray-800/50 p-4 rounded-lg border border-gray-700/30">
              <AnimatedText text="Design an AI-based learning platform like Coursewave with user auth, video streaming, progress tracking, and payment processing" />
            </div>
            <div className="text-blue-400 text-sm">
              ✨ Generating system architecture...
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-green-400 text-sm">$ eden analyze --repo</div>
            <div className="text-gray-300 bg-gray-800/50 p-4 rounded-lg border border-gray-700/30">
              <AnimatedText
                text="https://github.com/your-org/awesome-saas-app"
                delay={100}
              />
            </div>
            <div className="text-blue-400 text-sm">
              🔍 Parsing codebase and generating architecture...
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeExample;
