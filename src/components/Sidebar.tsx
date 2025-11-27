import {
  Brain,
  CheckSquare,
  DollarSign,
  Folder,
  Grid,
  Home,
  Menu,
  Repeat,
  Settings,
  Target,
  User,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Sidebar({ activeTab, setActiveTab }: any) {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "diagrams", label: "My Diagrams", icon: Folder },
    // { id: "templates", label: "Templates", icon: Grid },
    { id: "dailyTips", label: "Daily Tips", icon: Brain },
    { id: "goals", label: "Goals", icon: Target },
    { id: "habits", label: "Habits", icon: Repeat },
    { id: "todos", label: "Todos", icon: CheckSquare },
    { id: "pricing", label: "Pricing", icon: DollarSign },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Sidebar content as a component for reuse
  const SidebarContent = (
    <>
      {/* Top fixed header */}
      <div className="p-6 border-b border-gray-700 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Eden
          </span>
        </div>
      </div>

      {/* Scrollable nav */}
      <nav className="flex-1 max-h-[85vh] h-full overflow-y-auto p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => {
                  setActiveTab(item.id);
                  setOpen(false); // close sheet on mobile
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? "bg-purple-600/20 text-purple-300 border border-purple-500/30"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom fixed user info */}
      <div className="p-4 border-t border-gray-700 flex-shrink-0">
        <div className="flex items-center space-x-3 px-4 py-3">
          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-white">John Doe</div>
            <div className="text-xs text-gray-400">Free Plan</div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex w-64 bg-gray-900 border-r border-gray-700 h-screen flex-col">
        {SidebarContent}
      </div>

      {/* Mobile menu icon */}
      <button
        className="fixed top-4 left-4 z-40 md:hidden bg-gray-900 p-2 rounded-lg border border-gray-700"
        onClick={() => setOpen(true)}
        aria-label="Open sidebar"
      >
        <Menu className="w-6 h-6 text-white" />
      </button>

      {/* Mobile sidebar sheet */}
      {open && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setOpen(false)}
            aria-label="Close sidebar overlay"
          />
          {/* Sidebar sheet */}
          <div className="relative w-64 max-w-full bg-gray-900 border-r border-gray-700 h-full flex flex-col animate-slide-in-left">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 z-50 bg-gray-800 p-2 rounded-lg border border-gray-700"
              onClick={() => setOpen(false)}
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Simple slide-in animation */}
      <style jsx global>{`
        @keyframes slide-in-left {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.2s ease;
        }
      `}</style>
    </>
  );
}
