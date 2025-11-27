import { useEffect, useState } from "react";

const DiagramPreview = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`relative transition-all duration-1000 transform ${
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}
    >
      <div className="bg-linear-to-br from-gray-900/80 to-gray-800/80 rounded-2xl border border-gray-700/50 backdrop-blur-sm p-8">
        <div className="grid grid-cols-3 gap-6">
          {/* Frontend */}
          <div className="bg-blue-500/20 border border-blue-500/50 rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-blue-500 rounded mx-auto mb-2"></div>
            <div className="text-blue-300 text-sm font-medium">Frontend</div>
            <div className="text-xs text-gray-400 mt-1">React/Next.js</div>
          </div>

          {/* API Gateway */}
          <div className="bg-purple-500/20 border border-purple-500/50 rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-purple-500 rounded mx-auto mb-2"></div>
            <div className="text-purple-300 text-sm font-medium">
              API Gateway
            </div>
            <div className="text-xs text-gray-400 mt-1">GraphQL/REST</div>
          </div>

          {/* Auth Service */}
          <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-green-500 rounded mx-auto mb-2"></div>
            <div className="text-green-300 text-sm font-medium">
              Auth Service
            </div>
            <div className="text-xs text-gray-400 mt-1">JWT/OAuth</div>
          </div>

          {/* Database */}
          <div className="bg-orange-500/20 border border-orange-500/50 rounded-lg p-4 text-center col-span-2">
            <div className="w-8 h-8 bg-orange-500 rounded mx-auto mb-2"></div>
            <div className="text-orange-300 text-sm font-medium">
              Database Cluster
            </div>
            <div className="text-xs text-gray-400 mt-1">PostgreSQL + Redis</div>
          </div>

          {/* Queue */}
          <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-red-500 rounded mx-auto mb-2"></div>
            <div className="text-red-300 text-sm font-medium">Queue</div>
            <div className="text-xs text-gray-400 mt-1">Redis/RabbitMQ</div>
          </div>
        </div>

        {/* Connection lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: -1 }}
        >
          <defs>
            <linearGradient
              id="connectionGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path
            d="M 100 80 Q 200 60 300 80"
            stroke="url(#connectionGradient)"
            strokeWidth="2"
            fill="none"
            className="animate-pulse"
          />
          <path
            d="M 200 120 L 200 160"
            stroke="url(#connectionGradient)"
            strokeWidth="2"
            fill="none"
            className="animate-pulse"
          />
        </svg>
      </div>
    </div>
  );
};

export default DiagramPreview;