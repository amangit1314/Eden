"use client";

import React, { useState, useEffect } from "react";
import {
  Github,
  ArrowLeft,
  Loader,
  CheckCircle,
  AlertCircle,
  Code,
  FileText,
  Folder,
  GitBranch,
  Star,
  Users,
  Download,
  Eye,
  Zap,
  RefreshCw,
  Play,
  Pause,
  Square,
  ChevronRight,
  ChevronDown,
  Database,
  Server,
  Globe,
  Shield,
  MessageSquare,
  Cpu,
  HardDrive,
} from "lucide-react";

const FileTreeItem = ({ item, level = 0, onToggle, isExpanded }: any) => {
  const [showChildren, setShowChildren] = useState(isExpanded);

  const handleToggle = () => {
    setShowChildren(!showChildren);
    if (onToggle) onToggle(item.path);
  };

  const getFileIcon = (filename: string) => {
    const ext = filename.split(".").pop()?.toLowerCase();
    const icons: Record<string, string> = {
      js: "🟨",
      jsx: "🟨",
      ts: "🔷",
      tsx: "🔷",
      py: "🐍",
      java: "☕",
      go: "🐹",
      rs: "🦀",
      html: "🌐",
      css: "🎨",
      scss: "🎨",
      json: "📄",
      md: "📝",
      yml: "⚙️",
      yaml: "⚙️",
      xml: "📄",
      sql: "🗃️",
      db: "🗃️",
      env: "🔒",
      config: "⚙️",
    };
    return ext && icons[ext] ? icons[ext] : "📄";
  };

  return (
    <div>
      <div
        className={`flex items-center space-x-2 py-1 px-2 hover:bg-gray-800/50 rounded cursor-pointer ${
          item.isImportant
            ? "bg-purple-500/10 border-l-2 border-purple-500"
            : ""
        }`}
        style={{ paddingLeft: `${level * 20 + 8}px` }}
        onClick={item.children ? handleToggle : undefined}
      >
        {item.children && (
          <button className="text-gray-400 hover:text-white">
            {showChildren ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        )}
        <span className="text-sm">
          {item.children ? (
            <Folder className="w-4 h-4 text-blue-400" />
          ) : (
            <span>{getFileIcon(item.name)}</span>
          )}
        </span>
        <span
          className={`text-sm ${
            item.isImportant ? "text-purple-300 font-medium" : "text-gray-300"
          }`}
        >
          {item.name}
        </span>
        {item.linesOfCode && (
          <span className="text-xs text-gray-500 ml-auto">
            {item.linesOfCode} lines
          </span>
        )}
      </div>
      {item.children && showChildren && (
        <div>
          {item.children.map((child: any, index: number) => (
            <FileTreeItem
              key={index}
              item={child}
              level={level + 1}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ArchitectureVisualization = ({ analysisData }: any) => {
  if (!analysisData.components) return null;

  return (
    <div className="bg-gray-900/50 rounded-lg border border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        Generated Architecture
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {analysisData.components.map((component: any, index: number) => (
          <div
            key={index}
            className={`p-4 rounded-lg border ${
              component.type === "frontend"
                ? "bg-blue-500/10 border-blue-500/30"
                : component.type === "backend"
                ? "bg-purple-500/10 border-purple-500/30"
                : component.type === "database"
                ? "bg-green-500/10 border-green-500/30"
                : component.type === "api"
                ? "bg-orange-500/10 border-orange-500/30"
                : "bg-gray-500/10 border-gray-500/30"
            }`}
          >
            <div className="flex items-center space-x-2 mb-2">
              {component.type === "frontend" && (
                <Globe className="w-5 h-5 text-blue-400" />
              )}
              {component.type === "backend" && (
                <Server className="w-5 h-5 text-purple-400" />
              )}
              {component.type === "database" && (
                <Database className="w-5 h-5 text-green-400" />
              )}
              {component.type === "api" && (
                <MessageSquare className="w-5 h-5 text-orange-400" />
              )}
              <h4 className="font-medium text-white">{component.name}</h4>
            </div>
            <p className="text-sm text-gray-400 mb-2">
              {component.description}
            </p>
            <div className="flex flex-wrap gap-1">
              {component.technologies?.map((tech: any, techIndex: number) => (
                <span
                  key={techIndex}
                  className="px-2 py-1 bg-gray-700 text-xs rounded text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AnalysisStep = ({ step, isActive, isCompleted, isError }: any) => (
  <div
    className={`flex items-center space-x-3 p-4 rounded-lg border transition-all duration-300 ${
      isActive
        ? "border-purple-500 bg-purple-500/10"
        : isCompleted
        ? "border-green-500 bg-green-500/10"
        : isError
        ? "border-red-500 bg-red-500/10"
        : "border-gray-700 bg-gray-800/30"
    }`}
  >
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center ${
        isActive
          ? "bg-purple-500"
          : isCompleted
          ? "bg-green-500"
          : isError
          ? "bg-red-500"
          : "bg-gray-600"
      }`}
    >
      {isActive && <Loader className="w-4 h-4 text-white animate-spin" />}
      {isCompleted && <CheckCircle className="w-4 h-4 text-white" />}
      {isError && <AlertCircle className="w-4 h-4 text-white" />}
      {!isActive && !isCompleted && !isError && (
        <span className="text-white text-sm font-bold">{step.id}</span>
      )}
    </div>
    <div className="flex-1">
      <h3 className="font-medium text-white">{step.title}</h3>
      <p className="text-sm text-gray-400">{step.description}</p>
      {step.details && (
        <div className="mt-2 text-xs text-gray-500">{step.details}</div>
      )}
    </div>
  </div>
);

const MetricsCard = ({ title, value, icon: Icon, color = "blue" }: any) => (
  <div className={`bg-gray-900/50 rounded-lg border border-gray-700 p-4`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
      <Icon className={`w-8 h-8 text-${color}-400`} />
    </div>
  </div>
);

export default function GitHubAnalyzer() {
  const [repoUrl, setRepoUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  type RepoData = {
    name: string;
    description: string;
    stars: number;
    forks: number;
    language: string;
    lastUpdated: string;
    owner: string;
  };
  const [repoData, setRepoData] = useState<RepoData | null>(null);
  type AnalysisData = {
    technologies: string[];
    metrics: {
      totalFiles: number;
      linesOfCode: number;
      complexity: string;
      maintainability: string;
    };
    components: Array<{
      name: string;
      type: string;
      description: string;
      technologies?: string[];
    }>;
  };

  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analysisSteps = [
    {
      id: 1,
      title: "Fetching Repository",
      description: "Cloning repository and reading metadata",
    },
    {
      id: 2,
      title: "Parsing Code Structure",
      description: "Analyzing file structure and dependencies",
    },
    {
      id: 3,
      title: "Identifying Technologies",
      description: "Detecting frameworks, libraries, and tools",
    },
    {
      id: 4,
      title: "Mapping Data Flow",
      description: "Understanding API routes and database connections",
    },
    {
      id: 5,
      title: "Generating Architecture",
      description: "Creating system diagram from analysis",
    },
  ];

  const mockFileTree = [
    {
      name: "src",
      children: [
        {
          name: "components",
          children: [
            { name: "Header.jsx", linesOfCode: 45, isImportant: true },
            { name: "Footer.jsx", linesOfCode: 32 },
            { name: "Layout.jsx", linesOfCode: 67, isImportant: true },
            { name: "Button.jsx", linesOfCode: 28 },
            { name: "Modal.jsx", linesOfCode: 134, isImportant: true },
          ],
        },
        {
          name: "pages",
          children: [
            { name: "index.js", linesOfCode: 124, isImportant: true },
            { name: "about.js", linesOfCode: 89 },
            {
              name: "api",
              children: [
                { name: "users.js", linesOfCode: 89, isImportant: true },
                { name: "products.js", linesOfCode: 156, isImportant: true },
                { name: "auth.js", linesOfCode: 203, isImportant: true },
              ],
            },
          ],
        },
        {
          name: "utils",
          children: [
            { name: "database.js", linesOfCode: 78, isImportant: true },
            { name: "helpers.js", linesOfCode: 45 },
            { name: "validators.js", linesOfCode: 67 },
          ],
        },
        {
          name: "styles",
          children: [
            { name: "globals.css", linesOfCode: 156 },
            { name: "components.css", linesOfCode: 234 },
          ],
        },
      ],
    },
    { name: "package.json", linesOfCode: 45, isImportant: true },
    { name: "README.md", linesOfCode: 89 },
    { name: ".env.example", linesOfCode: 12, isImportant: true },
    { name: "next.config.js", linesOfCode: 23, isImportant: true },
  ];

  const mockAnalysisData = {
    technologies: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    metrics: {
      totalFiles: 47,
      linesOfCode: 2847,
      complexity: "Medium",
      maintainability: "Good",
    },
    components: [
      {
        name: "Frontend Application",
        type: "frontend",
        description: "React-based web application with Next.js framework",
        technologies: ["React", "Next.js", "Tailwind CSS"],
      },
      {
        name: "API Server",
        type: "backend",
        description: "RESTful API server handling business logic",
        technologies: ["Node.js", "Express", "Middleware"],
      },
      {
        name: "Database Layer",
        type: "database",
        description: "MongoDB database with user and product collections",
        technologies: ["MongoDB", "Mongoose"],
      },
      {
        name: "Authentication Service",
        type: "api",
        description: "JWT-based authentication and authorization",
        technologies: ["JWT", "bcrypt", "Passport"],
      },
    ],
  };

  const mockRepoData = {
    name: "awesome-nextjs-app",
    description:
      "A modern full-stack Next.js application with authentication and real-time features",
    stars: 1247,
    forks: 89,
    language: "JavaScript",
    lastUpdated: "2024-06-20",
    owner: "developer123",
  };

  const startAnalysis = async () => {
    if (!repoUrl.trim()) {
      setError("Please enter a valid GitHub repository URL");
      return;
    }

    setError(null);
    setIsAnalyzing(true);
    setCurrentStep(0);
    setRepoData(null);
    setAnalysisData(null);

    // Simulate analysis steps
    for (let i = 0; i < analysisSteps.length; i++) {
      setCurrentStep(i);
      await new Promise((resolve) =>
        setTimeout(resolve, 1500 + Math.random() * 1000)
      );
    }

    // Set mock data after analysis
    setRepoData(mockRepoData);
    setAnalysisData(mockAnalysisData);
    setIsAnalyzing(false);
    setCurrentStep(-1);
  };

  const resetAnalysis = () => {
    setRepoUrl("");
    setRepoData(null);
    setAnalysisData(null);
    setError(null);
    setCurrentStep(-1);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 text-white">
        
     
     
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Github className="w-12 h-12 text-purple-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              GitHub Analyzer
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Automatically analyze GitHub repositories to understand their
            architecture, technologies, and generate system diagrams
          </p>
        </div>

        {/* Input Section */}
        {!repoData && (
          <div className="max-w-2xl mx-auto mb-12">
            <div className="bg-gray-900/50 rounded-lg border border-gray-700 p-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                GitHub Repository URL
              </label>
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/username/repository"
                  className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  disabled={isAnalyzing}
                />
                <button
                  onClick={startAnalysis}
                  disabled={isAnalyzing}
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Analyze</span>
                    </>
                  )}
                </button>
              </div>
              {error && (
                <p className="text-red-400 text-sm mt-2 flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </p>
              )}
            </div>
          </div>
        )}

        {/* Analysis Steps */}
        {isAnalyzing && (
          <div className="max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Analysis Progress
            </h2>
            <div className="space-y-4">
              {analysisSteps.map((step, index) => (
                <AnalysisStep
                  key={step.id}
                  step={step}
                  isActive={currentStep === index}
                  isCompleted={currentStep > index}
                  isError={false}
                />
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {repoData && analysisData && (
          <div className="space-y-8">
            {/* Repository Info */}
            <div className="bg-gray-900/50 rounded-lg border border-gray-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Github className="w-8 h-8 text-purple-400" />
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {repoData.name}
                    </h2>
                    <p className="text-gray-400">by {repoData.owner}</p>
                  </div>
                </div>
                <button
                  onClick={resetAnalysis}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm flex items-center space-x-2 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>New Analysis</span>
                </button>
              </div>
              <p className="text-gray-300 mb-4">{repoData.description}</p>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4" />
                  <span>{repoData.stars}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <GitBranch className="w-4 h-4" />
                  <span>{repoData.forks}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Code className="w-4 h-4" />
                  <span>{repoData.language}</span>
                </div>
                <div>Last updated: {repoData.lastUpdated}</div>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Total Files"
                value={analysisData.metrics.totalFiles}
                icon={FileText}
                color="blue"
              />
              <MetricsCard
                title="Lines of Code"
                value={analysisData.metrics.linesOfCode.toLocaleString()}
                icon={Code}
                color="green"
              />
              <MetricsCard
                title="Complexity"
                value={analysisData.metrics.complexity}
                icon={Cpu}
                color="yellow"
              />
              <MetricsCard
                title="Maintainability"
                value={analysisData.metrics.maintainability}
                icon={Shield}
                color="purple"
              />
            </div>

            {/* Technologies */}
            <div className="bg-gray-900/50 rounded-lg border border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Detected Technologies
              </h3>
              <div className="flex flex-wrap gap-3">
                {analysisData.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* File Structure */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-gray-900/50 rounded-lg border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  File Structure
                </h3>
                <div className="max-h-96 overflow-y-auto">
                  {mockFileTree.map((item, index) => (
                    <FileTreeItem
                      key={index}
                      item={item}
                      isExpanded={index === 0}
                    />
                  ))}
                </div>
              </div>

              {/* Architecture Diagram */}
              <div>
                <ArchitectureVisualization analysisData={analysisData} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
