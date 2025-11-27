// "use client";

// import React, { useState } from "react";
// import {
//   Github,
//   Settings,
//   Folder,
//   Plus,
//   Search,
//   Filter,
//   Grid,
//   List,
//   Zap,
//   MessageSquare,
//   Eye,
//   Share2,
// } from "lucide-react";
// import Sidebar from "@/components/Sidebar";
// import CreateDiagramModal from "@/components/CreateDiagramModal";
// import DiagramCard from "@/components/DiagramCard";
// import { Diagram } from "@/types/diagram";
// import { mockDiagrams } from "@/lib/mockData";

// export default function EdenDashboard() {
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [viewMode, setViewMode] = useState("grid");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedDiagram, setSelectedDiagram] = useState<Diagram | null>(null);
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [diagrams, setDiagrams] = useState(mockDiagrams);

//   const handleCreateDiagram = (newDiagram: any) => {
//     setDiagrams((prev) => [newDiagram, ...prev]);
//   };

//   const filteredDiagrams = diagrams.filter(
//     (diagram) =>
//       diagram.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       diagram.description.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex">
//       {/* Sidebar: fixed on large screens */}
//       <div className="hidden lg:block fixed inset-y-0 left-0 z-40">
//         <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
//       </div>
//       {/* For mobile/tablet, sidebar stays static */}
//       <div className="block lg:hidden">
//         <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
//       </div>

//       {/* Main content: margin-left for fixed sidebar on large screens */}
//       <div className="flex-1 flex flex-col lg:ml-64 h-screen">
//         {/* Header */}
//         <header className="border-b border-gray-700 p-6 flex-shrink-0">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl font-bold text-white">
//                 {activeTab === "dashboard" && "Dashboard"}
//                 {activeTab === "diagrams" && "My Diagrams"}
//                 {activeTab === "goals" && "Goals"}
//                 {activeTab === "dailyTips" && "Daily Tips"}
//                 {activeTab === "habits" && "Habits"}
//                 {activeTab === "todos" && "Todos"}
//                 {activeTab === "settings" && "Settings"}
//               </h1>
//               <p className="text-gray-400 mt-1">
//                 {activeTab === "dashboard" &&
//                   "Welcome back! Create and manage your system diagrams."}
//                 {activeTab === "diagrams" &&
//                   "Manage all your created diagrams in one place."}
//                 {activeTab === "templates" &&
//                   "Browse pre-built templates to get started quickly."}
//                 {activeTab === "settings" && "Customize your Eden experience."}
//               </p>
//             </div>
//             <button
//               onClick={() => setShowCreateModal(true)}
//               className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
//             >
//               <Plus className="w-5 h-5" />
//               <span>New Diagram</span>
//             </button>
//           </div>
//         </header>

//         {/* Main Content: scrollable */}
//         <main className="flex-1 p-6 overflow-y-auto">
//           {activeTab === "dashboard" && (
//             <div className="space-y-8">
//               {/* Quick Stats */}
//               <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//                 <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="text-gray-400 text-sm">Total Diagrams</p>
//                       <p className="text-2xl font-bold text-white">
//                         {diagrams.length}
//                       </p>
//                     </div>
//                     <Folder className="w-8 h-8 text-purple-400" />
//                   </div>
//                 </div>
//                 <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="text-gray-400 text-sm">This Month</p>
//                       <p className="text-2xl font-bold text-white">12</p>
//                     </div>
//                     <Zap className="w-8 h-8 text-blue-400" />
//                   </div>
//                 </div>
//                 <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="text-gray-400 text-sm">Total Views</p>
//                       <p className="text-2xl font-bold text-white">1,247</p>
//                     </div>
//                     <Eye className="w-8 h-8 text-green-400" />
//                   </div>
//                 </div>
//                 <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p className="text-gray-400 text-sm">Shared</p>
//                       <p className="text-2xl font-bold text-white">8</p>
//                     </div>
//                     <Share2 className="w-8 h-8 text-orange-400" />
//                   </div>
//                 </div>
//               </div>

//               {/* Quick Actions */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div
//                   onClick={() => setShowCreateModal(true)}
//                   className="group cursor-pointer bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-xl p-6 hover:border-purple-400 transition-all duration-300"
//                 >
//                   <div className="flex items-center space-x-4">
//                     <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
//                       <MessageSquare className="w-6 h-6 text-purple-400" />
//                     </div>
//                     <div>
//                       <h3 className="text-lg font-semibold text-white">
//                         Create from Prompt
//                       </h3>
//                       <p className="text-gray-400">
//                         Describe your system and let AI generate the diagram
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div
//                   onClick={() => setShowCreateModal(true)}
//                   className="group cursor-pointer bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl p-6 hover:border-blue-400 transition-all duration-300"
//                 >
//                   <div className="flex items-center space-x-4">
//                     <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
//                       <Github className="w-6 h-6 text-blue-400" />
//                     </div>
//                     <div>
//                       <h3 className="text-lg font-semibold text-white">
//                         Analyze GitHub Repo
//                       </h3>
//                       <p className="text-gray-400">
//                         Generate diagrams from existing codebases
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Recent Diagrams */}
//               <div>
//                 <h2 className="text-xl font-bold text-white mb-4">
//                   Recent Diagrams
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {diagrams.slice(0, 3).map((diagram) => (
//                     <DiagramCard
//                       key={diagram.id}
//                       diagram={diagram}
//                       onSelect={setSelectedDiagram}
//                       isSelected={selectedDiagram?.id === diagram.id}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeTab === "diagrams" && (
//             <div className="space-y-6">
//               {/* Search and Filters */}
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-4">
//                   <div className="relative">
//                     <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//                     <input
//                       type="text"
//                       placeholder="Search diagrams..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 text-white w-80"
//                     />
//                   </div>
//                   <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg hover:bg-gray-700 transition-colors">
//                     <Filter className="w-4 h-4" />
//                     <span>Filter</span>
//                   </button>
//                 </div>

//                 <div className="flex items-center space-x-2">
//                   <button
//                     onClick={() => setViewMode("grid")}
//                     className={`p-2 rounded-lg transition-colors ${
//                       viewMode === "grid"
//                         ? "bg-purple-600 text-white"
//                         : "bg-gray-800 text-gray-400 hover:text-white"
//                     }`}
//                   >
//                     <Grid className="w-4 h-4" />
//                   </button>
//                   <button
//                     onClick={() => setViewMode("list")}
//                     className={`p-2 rounded-lg transition-colors ${
//                       viewMode === "list"
//                         ? "bg-purple-600 text-white"
//                         : "bg-gray-800 text-gray-400 hover:text-white"
//                     }`}
//                   >
//                     <List className="w-4 h-4" />
//                   </button>
//                 </div>
//               </div>

//               {/* Diagrams Grid */}
//               <div
//                 className={`grid gap-6 ${
//                   viewMode === "grid"
//                     ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
//                     : "grid-cols-1"
//                 }`}
//               >
//                 {filteredDiagrams.map((diagram) => (
//                   <DiagramCard
//                     key={diagram.id}
//                     diagram={diagram}
//                     onSelect={setSelectedDiagram}
//                     isSelected={selectedDiagram?.id === diagram.id}
//                   />
//                 ))}
//               </div>
//             </div>
//           )}

//           {activeTab === "templates" && (
//             <div className="text-center py-20">
//               <Grid className="w-16 h-16 text-gray-600 mx-auto mb-4" />
//               <h3 className="text-xl font-semibold text-white mb-2">
//                 Templates Coming Soon
//               </h3>
//               <p className="text-gray-400">
//                 Pre-built templates will help you get started faster.
//               </p>
//             </div>
//           )}

//           {activeTab === "settings" && (
//             <div className="text-center py-20">
//               <Settings className="w-16 h-16 text-gray-600 mx-auto mb-4" />
//               <h3 className="text-xl font-semibold text-white mb-2">
//                 Settings Panel
//               </h3>
//               <p className="text-gray-400">Customize your Eden experience.</p>
//             </div>
//           )}
//         </main>
//       </div>

//       <CreateDiagramModal
//         isOpen={showCreateModal}
//         onClose={() => setShowCreateModal(false)}
//         onCreateDiagram={handleCreateDiagram}
//       />
//     </div>
//   );
// }

"use client";

import React, { useState } from "react";
import {
  Github,
  Settings,
  Folder,
  Plus,
  Search,
  Filter,
  Grid,
  List,
  Zap,
  MessageSquare,
  Eye,
  Share2,
  Target,
  CheckCircle,
  Circle,
  Calendar,
  Clock,
  Lightbulb,
  Repeat,
  Trash2,
  Edit,
  Star,
  TrendingUp,
  Award,
  Flame,
  Rocket,
  Check,
  Crown,
  X,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import CreateDiagramModal from "@/components/CreateDiagramModal";
import DiagramCard from "@/components/DiagramCard";
import { Diagram } from "@/types/diagram";
import { mockDiagrams } from "@/lib/mockData";

export default function EdenDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDiagram, setSelectedDiagram] = useState<Diagram | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [diagrams, setDiagrams] = useState(mockDiagrams);

  // Goals state
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: "Complete System Architecture Course",
      description: "Finish the distributed systems course by end of month",
      category: "Learning",
      priority: "high",
      progress: 75,
      targetDate: "2025-06-30",
      status: "in-progress",
      createdAt: "2025-06-01",
    },
    {
      id: 2,
      title: "Build Personal Portfolio",
      description: "Create a modern portfolio website showcasing projects",
      category: "Career",
      priority: "medium",
      progress: 40,
      targetDate: "2025-07-15",
      status: "in-progress",
      createdAt: "2025-06-05",
    },
    {
      id: 3,
      title: "Read 12 Technical Books",
      description: "Read one technical book per month this year",
      category: "Learning",
      priority: "low",
      progress: 50,
      targetDate: "2025-12-31",
      status: "in-progress",
      createdAt: "2025-01-01",
    },
  ]);

  // Daily Tips state
  const [dailyTips] = useState([
    {
      id: 1,
      title: "Microservices Communication",
      content:
        "Use asynchronous messaging between services to improve resilience and scalability. Consider using message queues like RabbitMQ or Apache Kafka.",
      category: "Architecture",
      difficulty: "intermediate",
      readTime: "3 min",
      tags: ["microservices", "messaging", "scalability"],
      date: "2025-06-23",
    },
    {
      id: 2,
      title: "Database Indexing Best Practices",
      content:
        "Create composite indexes for queries that filter on multiple columns. Remember that indexes speed up reads but can slow down writes.",
      category: "Database",
      difficulty: "beginner",
      readTime: "2 min",
      tags: ["database", "performance", "indexing"],
      date: "2025-06-22",
    },
    {
      id: 3,
      title: "Container Security",
      content:
        "Always use non-root users in your Docker containers and regularly update base images to patch security vulnerabilities.",
      category: "DevOps",
      difficulty: "intermediate",
      readTime: "4 min",
      tags: ["docker", "security", "containers"],
      date: "2025-06-21",
    },
  ]);

  // Todos state
  const [todos, setTodos] = useState([
    {
      id: 1,
      title: "Review pull request #123",
      description: "Review the authentication module changes",
      priority: "high",
      completed: false,
      dueDate: "2025-06-24",
      category: "Work",
      createdAt: "2025-06-23",
    },
    {
      id: 2,
      title: "Update API documentation",
      description: "Document the new endpoints for user management",
      priority: "medium",
      completed: false,
      dueDate: "2025-06-25",
      category: "Work",
      createdAt: "2025-06-22",
    },
    {
      id: 3,
      title: "Setup monitoring dashboard",
      description: "Configure Grafana dashboard for application metrics",
      priority: "low",
      completed: true,
      dueDate: "2025-06-23",
      category: "DevOps",
      createdAt: "2025-06-20",
    },
    {
      id: 4,
      title: "Learn React Server Components",
      description: "Go through the official documentation and examples",
      priority: "medium",
      completed: false,
      dueDate: "2025-06-28",
      category: "Learning",
      createdAt: "2025-06-21",
    },
  ]);

  // Habits state
  const [habits, setHabits] = useState([
    {
      id: 1,
      name: "Daily Code Review",
      description: "Review at least one pull request daily",
      frequency: "daily",
      streak: 15,
      bestStreak: 28,
      completedToday: true,
      category: "Professional",
      color: "blue",
      createdAt: "2025-06-01",
      completions: [
        "2025-06-23",
        "2025-06-22",
        "2025-06-21",
        "2025-06-20",
        "2025-06-19",
      ],
    },
    {
      id: 2,
      name: "Learn Something New",
      description: "Spend 30 minutes learning a new technology",
      frequency: "daily",
      streak: 8,
      bestStreak: 12,
      completedToday: false,
      category: "Learning",
      color: "purple",
      createdAt: "2025-06-10",
      completions: ["2025-06-22", "2025-06-21", "2025-06-20", "2025-06-19"],
    },
    {
      id: 3,
      name: "Weekly Tech Blog",
      description: "Write and publish a technical blog post",
      frequency: "weekly",
      streak: 4,
      bestStreak: 6,
      completedToday: false,
      category: "Content",
      color: "green",
      createdAt: "2025-05-01",
      completions: ["2025-06-16", "2025-06-09", "2025-06-02", "2025-05-26"],
    },
  ]);

  const handleCreateDiagram = (newDiagram: any) => {
    setDiagrams((prev) => [newDiagram, ...prev]);
  };

  const handleToggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleToggleHabit = (id: number) => {
    const today = new Date().toISOString().split("T")[0];
    setHabits(
      habits.map((habit) => {
        if (habit.id === id) {
          const wasCompleted = habit.completedToday;
          const newCompletions = wasCompleted
            ? habit.completions.filter((date) => date !== today)
            : [...habit.completions, today];

          const newStreak = wasCompleted
            ? Math.max(0, habit.streak - 1)
            : habit.streak + 1;

          return {
            ...habit,
            completedToday: !wasCompleted,
            completions: newCompletions,
            streak: newStreak,
            bestStreak: Math.max(habit.bestStreak, newStreak),
          };
        }
        return habit;
      })
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-400 bg-red-500/20";
      case "medium":
        return "text-yellow-400 bg-yellow-500/20";
      case "low":
        return "text-green-400 bg-green-500/20";
      default:
        return "text-gray-400 bg-gray-500/20";
    }
  };

  const getHabitColor = (color: string) => {
    const colors = {
      blue: "from-blue-500/20 to-blue-600/20 border-blue-500/30",
      purple: "from-purple-500/20 to-purple-600/20 border-purple-500/30",
      green: "from-green-500/20 to-green-600/20 border-green-500/30",
      red: "from-red-500/20 to-red-600/20 border-red-500/30",
      orange: "from-orange-500/20 to-orange-600/20 border-orange-500/30",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const filteredDiagrams = diagrams.filter(
    (diagram) =>
      diagram.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      diagram.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex">
      {/* Sidebar: fixed on large screens */}
      <div className="hidden lg:block fixed inset-y-0 left-0 z-40">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      {/* For mobile/tablet, sidebar stays static */}
      <div className="block lg:hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Main content: margin-left for fixed sidebar on large screens */}
      <div className="flex-1 flex flex-col lg:ml-64 h-screen">
        {/* Header */}
        <header className="border-b border-gray-700 px-4 md:px-6 py-4 flex-shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white">
                {activeTab === "dashboard" && "Dashboard"}
                {activeTab === "diagrams" && "My Diagrams"}
                {activeTab === "goals" && "Goals"}
                {activeTab === "dailyTips" && "Daily Tips"}
                {activeTab === "habits" && "Habits"}
                {activeTab === "todos" && "Todos"}
                {activeTab === "pricing" && "Pricing"}
                {activeTab === "settings" && "Settings"}
              </h1>
              <p className="text-gray-400 text-sm md:text-base">
                {activeTab === "dashboard" &&
                  "Welcome back! Create and manage your system diagrams."}
                {activeTab === "diagrams" &&
                  "Manage all your created diagrams in one place."}
                {activeTab === "goals" &&
                  "Track your progress and achieve your objectives."}
                {activeTab === "dailyTips" &&
                  "Daily insights to improve your technical skills."}
                {activeTab === "habits" &&
                  "Build consistent routines for personal growth."}
                {activeTab === "todos" &&
                  "Organize your tasks and stay productive."}
                {activeTab === "pricing" &&
                  "Manage your subscription and billing."}
                {activeTab === "templates" &&
                  "Browse pre-built templates to get started quickly."}
                {activeTab === "settings" && "Customize your Eden experience."}
              </p>
            </div>

            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 md:px-6 md:py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 w-full sm:w-auto"
            >
              <Plus className="w-5 h-5" />
              <span className="truncate">
                {activeTab === "goals" && "New Goal"}
                {activeTab === "todos" && "New Todo"}
                {activeTab === "habits" && "New Habit"}
                {(activeTab === "dashboard" || activeTab === "diagrams") &&
                  "New Diagram"}
                {activeTab === "dailyTips" && "Suggest Tip"}
                {activeTab === "settings" && "Add Setting"}
              </span>
            </button>
          </div>
        </header>

        {/* Main Content: scrollable */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Total Diagrams</p>
                      <p className="text-2xl font-bold text-white">
                        {diagrams.length}
                      </p>
                    </div>
                    <Folder className="w-8 h-8 text-purple-400" />
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Active Goals</p>
                      <p className="text-2xl font-bold text-white">
                        {goals.filter((g) => g.status === "in-progress").length}
                      </p>
                    </div>
                    <Target className="w-8 h-8 text-blue-400" />
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Pending Todos</p>
                      <p className="text-2xl font-bold text-white">
                        {todos.filter((t) => !t.completed).length}
                      </p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Habit Streak</p>
                      <p className="text-2xl font-bold text-white">
                        {Math.max(...habits.map((h) => h.streak))}
                      </p>
                    </div>
                    <Flame className="w-8 h-8 text-orange-400" />
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div
                  onClick={() => setShowCreateModal(true)}
                  className="group cursor-pointer bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-xl p-6 hover:border-purple-400 transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MessageSquare className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        Create from Prompt
                      </h3>
                      <p className="text-gray-400">
                        Describe your system and let AI generate the diagram
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => setShowCreateModal(true)}
                  className="group cursor-pointer bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl p-6 hover:border-blue-400 transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Github className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        Analyze GitHub Repo
                      </h3>
                      <p className="text-gray-400">
                        Generate diagrams from existing codebases
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Diagrams */}
              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  Recent Diagrams
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {diagrams.slice(0, 3).map((diagram) => (
                    <DiagramCard
                      key={diagram.id}
                      diagram={diagram}
                      onSelect={setSelectedDiagram}
                      isSelected={selectedDiagram?.id === diagram.id}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "diagrams" && (
            <div className="space-y-6">
              {/* Search and Filters */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search diagrams..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 text-white w-80"
                    />
                  </div>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg hover:bg-gray-700 transition-colors">
                    <Filter className="w-4 h-4" />
                    <span>Filter</span>
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "grid"
                        ? "bg-purple-600 text-white"
                        : "bg-gray-800 text-gray-400 hover:text-white"
                    }`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "list"
                        ? "bg-purple-600 text-white"
                        : "bg-gray-800 text-gray-400 hover:text-white"
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Diagrams Grid */}
              <div
                className={`grid gap-6 ${
                  viewMode === "grid"
                    ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-1"
                }`}
              >
                {filteredDiagrams.map((diagram) => (
                  <DiagramCard
                    key={diagram.id}
                    diagram={diagram}
                    onSelect={setSelectedDiagram}
                    isSelected={selectedDiagram?.id === diagram.id}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === "goals" && (
            <div className="space-y-6">
              {/* Goals Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <Target className="w-8 h-8 text-blue-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {goals.length}
                      </p>
                      <p className="text-gray-400 text-sm">Total Goals</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-8 h-8 text-green-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {goals.filter((g) => g.status === "in-progress").length}
                      </p>
                      <p className="text-gray-400 text-sm">In Progress</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <Award className="w-8 h-8 text-yellow-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {Math.round(
                          goals.reduce((acc, goal) => acc + goal.progress, 0) /
                            goals.length
                        )}
                        %
                      </p>
                      <p className="text-gray-400 text-sm">Avg Progress</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Goals List */}
              <div className="space-y-4">
                {goals.map((goal) => (
                  <div
                    key={goal.id}
                    className="bg-gray-800/50 border border-gray-700 rounded-xl p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-white">
                            {goal.title}
                          </h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                              goal.priority
                            )}`}
                          >
                            {goal.priority}
                          </span>
                        </div>
                        <p className="text-gray-400 mb-3">{goal.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>Due: {goal.targetDate}</span>
                          </span>
                          <span className="bg-gray-700 px-2 py-1 rounded">
                            {goal.category}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-white mb-1">
                          {goal.progress}%
                        </div>
                        <div className="w-20 h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300"
                            style={{ width: `${goal.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "dailyTips" && (
            <div className="space-y-6">
              {/* Tips Filter */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search tips..."
                    className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 text-white w-80"
                  />
                </div>
                <select className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 text-white">
                  <option>All Categories</option>
                  <option>Architecture</option>
                  <option>Database</option>
                  <option>DevOps</option>
                  <option>Frontend</option>
                  <option>Backend</option>
                </select>
              </div>

              {/* Tips Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {dailyTips.map((tip) => (
                  <div
                    key={tip.id}
                    className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Lightbulb className="w-6 h-6 text-yellow-400" />
                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            {tip.title}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm text-gray-400 mt-1">
                            <span className="bg-gray-700 px-2 py-1 rounded">
                              {tip.category}
                            </span>
                            <span className="bg-gray-700 px-2 py-1 rounded">
                              {tip.difficulty}
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{tip.readTime}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <Star className="w-5 h-5 text-gray-400 hover:text-yellow-400 cursor-pointer transition-colors" />
                    </div>
                    <p className="text-gray-300 mb-4">{tip.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {tip.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-400">{tip.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "todos" && (
            <div className="space-y-6">
              {/* Todos Summary */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <Circle className="w-8 h-8 text-blue-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {todos.length}
                      </p>
                      <p className="text-gray-400 text-sm">Total Tasks</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-8 h-8 text-yellow-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {todos.filter((t) => !t.completed).length}
                      </p>
                      <p className="text-gray-400 text-sm">Pending</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {todos.filter((t) => t.completed).length}
                      </p>
                      <p className="text-gray-400 text-sm">Completed</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <Zap className="w-8 h-8 text-red-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {
                          todos.filter(
                            (t) => !t.completed && t.priority === "high"
                          ).length
                        }
                      </p>
                      <p className="text-gray-400 text-sm">High Priority</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Todos List */}
              <div className="space-y-4">
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    className={`bg-gray-800/50 border border-gray-700 rounded-xl p-6 ${
                      todo.completed ? "opacity-60" : ""
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <button
                        onClick={() => handleToggleTodo(todo.id)}
                        className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                          todo.completed
                            ? "bg-green-500 border-green-500"
                            : "border-gray-400 hover:border-green-400"
                        }`}
                      >
                        {todo.completed && (
                          <CheckCircle className="w-3 h-3 text-white" />
                        )}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3
                            className={`text-lg font-semibold ${
                              todo.completed
                                ? "text-gray-400 line-through"
                                : "text-white"
                            }`}
                          >
                            {todo.title}
                          </h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                              todo.priority
                            )}`}
                          >
                            {todo.priority}
                          </span>
                          <span className="bg-gray-700 px-2 py-1 rounded text-xs text-gray-300">
                            {todo.category}
                          </span>
                        </div>
                        <p
                          className={`mb-3 ${
                            todo.completed ? "text-gray-500" : "text-gray-400"
                          }`}
                        >
                          {todo.description}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>Due: {todo.dueDate}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>Created: {todo.createdAt}</span>
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-blue-400 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTodo(todo.id)}
                          className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "habits" && (
            <div className="space-y-6">
              {/* Habits Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <Repeat className="w-8 h-8 text-purple-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {habits.length}
                      </p>
                      <p className="text-gray-400 text-sm">Total Habits</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <Flame className="w-8 h-8 text-orange-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {Math.max(...habits.map((h) => h.streak))}
                      </p>
                      <p className="text-gray-400 text-sm">Best Streak</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {habits.filter((h) => h.completedToday).length}
                      </p>
                      <p className="text-gray-400 text-sm">Done Today</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-8 h-8 text-blue-400" />
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {Math.round(
                          habits.reduce((acc, habit) => acc + habit.streak, 0) /
                            habits.length
                        )}
                      </p>
                      <p className="text-gray-400 text-sm">Avg Streak</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Habits Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {habits.map((habit) => (
                  <div
                    key={habit.id}
                    className={`bg-gradient-to-br ${getHabitColor(
                      habit.color
                    )} border rounded-xl p-6`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-white">
                            {habit.name}
                          </h3>
                          <span className="bg-gray-700 px-2 py-1 rounded text-xs text-gray-300">
                            {habit.frequency}
                          </span>
                        </div>
                        <p className="text-gray-300 mb-3">
                          {habit.description}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="bg-gray-700 px-2 py-1 rounded">
                            {habit.category}
                          </span>
                          <span>Since {habit.createdAt}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggleHabit(habit.id)}
                        className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                          habit.completedToday
                            ? "bg-green-500 border-green-500 text-white"
                            : "border-gray-400 hover:border-green-400 text-gray-400 hover:text-green-400"
                        }`}
                      >
                        <CheckCircle className="w-6 h-6" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white mb-1">
                          {habit.streak}
                        </div>
                        <div className="text-sm text-gray-400">
                          Current Streak
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-white mb-1">
                          {habit.bestStreak}
                        </div>
                        <div className="text-sm text-gray-400">Best Streak</div>
                      </div>
                    </div>

                    {/* Completion Calendar */}
                    <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: 35 }, (_, i) => {
                        const date = new Date();
                        date.setDate(date.getDate() - (34 - i));
                        const dateStr = date.toISOString().split("T")[0];
                        const isCompleted = habit.completions.includes(dateStr);
                        const isToday =
                          dateStr === new Date().toISOString().split("T")[0];

                        return (
                          <div
                            key={i}
                            className={`w-4 h-4 rounded-sm ${
                              isCompleted
                                ? "bg-green-500"
                                : isToday
                                ? "bg-gray-600 border border-gray-400"
                                : "bg-gray-700"
                            }`}
                            title={dateStr}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "pricing" && (
            <div className="space-y-8">
              {/* Pricing Header */}
              <div className="text-center">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Choose Your Plan
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  Scale your system design workflow with powerful features and
                  unlimited possibilities
                </p>
              </div>

              {/* Billing Toggle */}
              <div className="flex items-center justify-center space-x-4">
                <span className="text-gray-400">Monthly</span>
                <div className="relative">
                  <input type="checkbox" className="sr-only" />
                  <div className="w-12 h-6 bg-gray-700 rounded-full cursor-pointer">
                    <div className="w-5 h-5 bg-white rounded-full shadow transform transition-transform translate-x-0.5 mt-0.5"></div>
                  </div>
                </div>
                <span className="text-white">Yearly</span>
                <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs font-medium">
                  Save 20%
                </span>
              </div>

              {/* Pricing Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {/* Free Plan */}
                <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 relative">
                  <div className="text-center mb-8">
                    <div className="w-12 h-12 bg-gray-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-6 h-6 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Free</h3>
                    <div className="text-3xl font-bold text-white mb-1">$0</div>
                    <p className="text-gray-400">per month</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Up to 5 diagrams</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Basic templates</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Export as PNG</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <X className="w-5 h-5 text-red-400" />
                      <span className="text-gray-500">
                        AI-powered generation
                      </span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <X className="w-5 h-5 text-red-400" />
                      <span className="text-gray-500">Team collaboration</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <X className="w-5 h-5 text-red-400" />
                      <span className="text-gray-500">Priority support</span>
                    </li>
                  </ul>

                  <button className="w-full py-3 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors">
                    Get Started
                  </button>
                </div>

                {/* Pro Plan */}
                <div className="bg-gradient-to-b from-purple-600/20 to-blue-600/20 border-2 border-purple-500/50 rounded-2xl p-8 relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>

                  <div className="text-center mb-8">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Crown className="w-6 h-6 text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
                    <div className="text-3xl font-bold text-white mb-1">
                      $19
                    </div>
                    <p className="text-gray-400">per month</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Unlimited diagrams</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">
                        All premium templates
                      </span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">
                        AI-powered generation
                      </span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">
                        Export in all formats
                      </span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">GitHub integration</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Priority support</span>
                    </li>
                  </ul>

                  <button className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-purple-500/25">
                    Start Pro Trial
                  </button>
                </div>

                {/* Enterprise Plan */}
                <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 relative">
                  <div className="text-center mb-8">
                    <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Rocket className="w-6 h-6 text-orange-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Enterprise
                    </h3>
                    <div className="text-3xl font-bold text-white mb-1">
                      $99
                    </div>
                    <p className="text-gray-400">per month</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Everything in Pro</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Team collaboration</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Advanced analytics</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Custom integrations</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">
                        SSO & Admin controls
                      </span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">
                        24/7 dedicated support
                      </span>
                    </li>
                  </ul>

                  <button className="w-full py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors">
                    Contact Sales
                  </button>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold text-white text-center mb-8">
                  Frequently Asked Questions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">
                      Can I change plans anytime?
                    </h4>
                    <p className="text-gray-400">
                      Yes, you can upgrade or downgrade your plan at any time.
                      Changes take effect immediately.
                    </p>
                  </div>
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">
                      Is there a free trial?
                    </h4>
                    <p className="text-gray-400">
                      Yes, we offer a 14-day free trial for the Pro plan. No
                      credit card required.
                    </p>
                  </div>
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">
                      What payment methods do you accept?
                    </h4>
                    <p className="text-gray-400">
                      We accept all major credit cards, PayPal, and wire
                      transfers for enterprise customers.
                    </p>
                  </div>
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">
                      Do you offer discounts for students?
                    </h4>
                    <p className="text-gray-400">
                      Yes, we offer 50% off for students and educators with
                      valid academic email addresses.
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="text-center">
                <p className="text-gray-400 mb-4">
                  Trusted by 10,000+ developers worldwide
                </p>
                <div className="flex items-center justify-center space-x-8 opacity-50">
                  <div className="text-2xl font-bold text-gray-500">
                    Microsoft
                  </div>
                  <div className="text-2xl font-bold text-gray-500">Google</div>
                  <div className="text-2xl font-bold text-gray-500">
                    Netflix
                  </div>
                  <div className="text-2xl font-bold text-gray-500">
                    Spotify
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "templates" && (
            <div className="text-center py-20">
              <Grid className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                Templates Coming Soon
              </h3>
              <p className="text-gray-400">
                Pre-built templates will help you get started faster.
              </p>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="text-center py-20">
              <Settings className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                Settings Panel
              </h3>
              <p className="text-gray-400">Customize your Eden experience.</p>
            </div>
          )}
        </main>
      </div>

      <CreateDiagramModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateDiagram={handleCreateDiagram}
      />
    </div>
  );
}
