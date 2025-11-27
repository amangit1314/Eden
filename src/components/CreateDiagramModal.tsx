import { Github, Loader, MessageSquare, Sparkles } from "lucide-react";
import { useState } from "react";

export default function CreateDiagramModal({
  isOpen,
  onClose,
  onCreateDiagram,
}: any) {
  const [activeTab, setActiveTab] = useState("prompt");
  const [promptText, setPromptText] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [diagramName, setDiagramName] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const newDiagram = {
      id: Date.now(),
      name:
        diagramName ||
        (activeTab === "prompt" ? "AI Generated Diagram" : "GitHub Analysis"),
      description:
        activeTab === "prompt" ? promptText.slice(0, 100) + "..." : githubUrl,
      type: activeTab,
      lastModified: "Just now",
      views: 0,
    };

    onCreateDiagram(newDiagram);
    setIsGenerating(false);
    onClose();

    // Reset form
    setPromptText("");
    setGithubUrl("");
    setDiagramName("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-gray-700 flex-shrink-0">
          <h2 className="text-2xl font-bold text-white mb-2">
            Create New Diagram
          </h2>
          <p className="text-gray-400">
            Generate a system architecture diagram from a prompt or GitHub
            repository
          </p>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Diagram Name (Optional)
              </label>
              <input
                type="text"
                value={diagramName}
                onChange={(e) => setDiagramName(e.target.value)}
                placeholder="My Awesome Architecture"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 text-white"
              />
            </div>

            <div className="flex border-b border-gray-700 mb-6">
              <button
                onClick={() => setActiveTab("prompt")}
                className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                  activeTab === "prompt"
                    ? "text-purple-300 border-b-2 border-purple-500"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <MessageSquare className="w-4 h-4" />
                  <span>Describe Your System</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab("github")}
                className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                  activeTab === "github"
                    ? "text-purple-300 border-b-2 border-purple-500"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <Github className="w-4 h-4" />
                  <span>Analyze Repository</span>
                </div>
              </button>
            </div>

            {activeTab === "prompt" ? (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-300">
                  System Description
                </label>
                <textarea
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  placeholder="Describe your system architecture... For example: 'Design a scalable e-commerce platform with user authentication, product catalog, shopping cart, payment processing, order management, and inventory tracking. Include microservices, database, caching, and message queues.'"
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 text-white resize-none"
                />
                <div className="text-xs text-gray-500">
                  Be specific about components, technologies, and data flow for
                  better results.
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-300">
                  GitHub Repository URL
                </label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/username/repository"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 text-white"
                />
                <div className="text-xs text-gray-500">
                  Make sure the repository is public or you have access
                  permissions.
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between p-6 border-t border-gray-700 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2 text-gray-400 hover:text-white transition-colors"
            disabled={isGenerating}
          >
            Cancel
          </button>
          <button
            onClick={handleGenerate}
            disabled={
              isGenerating ||
              (activeTab === "prompt" ? !promptText.trim() : !githubUrl.trim())
            }
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-2 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Diagram</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
