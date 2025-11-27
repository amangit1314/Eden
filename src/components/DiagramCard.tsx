// import { Clock, Download, Eye, MoreVertical, Share2 } from "lucide-react";

// export default function DiagramCard({ diagram, onSelect, isSelected }: any) {
//   <div
//     className={`relative group cursor-pointer rounded-xl border-2 transition-all duration-300 ${
//       isSelected
//         ? "border-purple-500 bg-purple-500/10"
//         : "border-gray-700/50 bg-gray-800/30 hover:border-gray-600 hover:bg-gray-800/50"
//     }`}
//     onClick={() => onSelect(diagram)}
//   >
//     <div className="p-4">
//       <div className="flex items-start justify-between mb-3">
//         <div className="flex-1">
//           <h3 className="font-semibold text-white mb-1 truncate">
//             {diagram.name}
//           </h3>
//           <p className="text-sm text-gray-400 mb-2">{diagram.description}</p>
//           <div className="flex items-center space-x-3 text-xs text-gray-500">
//             <span className="flex items-center space-x-1">
//               <Clock className="w-3 h-3" />
//               <span>{diagram.lastModified}</span>
//             </span>
//             <span className="flex items-center space-x-1">
//               <Eye className="w-3 h-3" />
//               <span>{diagram.views}</span>
//             </span>
//           </div>
//         </div>
//         <div className="relative">
//           <button className="p-1 hover:bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition-opacity">
//             <MoreVertical className="w-4 h-4 text-gray-400" />
//           </button>
//         </div>
//       </div>

//       {/* Mini preview */}
//       <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-700/30">
//         <div className="grid grid-cols-2 gap-2">
//           <div className="h-4 bg-blue-500/30 rounded border border-blue-500/50"></div>
//           <div className="h-4 bg-purple-500/30 rounded border border-purple-500/50"></div>
//           <div className="h-4 bg-green-500/30 rounded border border-green-500/50 col-span-2"></div>
//         </div>
//       </div>

//       <div className="flex items-center justify-between mt-3">
//         <span
//           className={`px-2 py-1 rounded-full text-xs font-medium ${
//             diagram.type === "prompt"
//               ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
//               : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
//           }`}
//         >
//           {diagram.type === "prompt" ? "AI Generated" : "GitHub Analysis"}
//         </span>
//         <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
//           <button className="p-1 hover:bg-gray-700 rounded">
//             <Share2 className="w-4 h-4 text-gray-400" />
//           </button>
//           <button className="p-1 hover:bg-gray-700 rounded">
//             <Download className="w-4 h-4 text-gray-400" />
//           </button>
//         </div>
//       </div>
//     </div>
//   </div>;
// }
// Correct export: return JSX.Element
import React from "react";

type Diagram = {
  id: number;
  name: string;
  description: string;
  type: string;
  lastModified: string;
  views: number;
};

interface DiagramCardProps {
  diagram: Diagram;
  onSelect: (diagram: Diagram) => void;
  isSelected: boolean;
}

const DiagramCard: React.FC<DiagramCardProps> = ({ diagram, onSelect, isSelected }) => {
  return (
    <div
      className={`rounded-xl border p-4 cursor-pointer ${
        isSelected ? "border-purple-500 bg-gray-800/60" : "border-gray-700 bg-gray-800/40"
      }`}
      onClick={() => onSelect(diagram)}
    >
      <h4 className="font-bold text-lg mb-1">{diagram.name}</h4>
      <p className="text-gray-400 text-sm mb-2">{diagram.description}</p>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>{diagram.lastModified}</span>
        <span>{diagram.views} views</span>
      </div>
    </div>
  );
};

export default DiagramCard;