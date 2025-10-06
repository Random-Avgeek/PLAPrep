import { Clock, Database, BookOpen } from 'lucide-react';
import { algorithms } from '../data/algorithms';
import { useState } from 'react';

interface CodeViewerProps {
  algorithmId: string;
}

export default function CodeViewer({ algorithmId }: CodeViewerProps) {
  const algorithm = algorithms.find(a => a.id === algorithmId);
  const [selectedApproach, setSelectedApproach] = useState(0);

  if (!algorithm) {
    return <div>Algorithm not found</div>;
  }

  const approach = algorithm.code[selectedApproach];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{algorithm.name}</h1>
            <p className="text-slate-600">{algorithm.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm border border-blue-200">
              {algorithm.category}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-200">
          <div className="flex items-center space-x-3">
            <Clock className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-xs text-slate-500">Time Complexity</p>
              <p className="font-mono font-semibold text-slate-900">{algorithm.complexity.time}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Database className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-xs text-slate-500">Space Complexity</p>
              <p className="font-mono font-semibold text-slate-900">{algorithm.complexity.space}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Approach Selector */}
      {algorithm.code.length > 1 && (
        <div className="bg-white rounded-xl shadow-sm p-4 border border-slate-200">
          <p className="text-sm font-medium text-slate-700 mb-3">Select Approach:</p>
          <div className="flex flex-wrap gap-2">
            {algorithm.code.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedApproach(index)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedApproach === index
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Approach {index + 1}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Approach Info */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-start space-x-3">
          <BookOpen className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-slate-900 mb-2">{approach.approach}</h3>
            <p className="text-slate-700 leading-relaxed">{approach.explanation}</p>
          </div>
        </div>
      </div>

      {/* Code Block */}
      <div className="bg-slate-900 rounded-xl shadow-lg overflow-hidden border border-slate-700">
        <div className="bg-slate-800 px-6 py-3 border-b border-slate-700 flex items-center justify-between">
          <span className="text-slate-300 font-medium">Java Implementation</span>
          <span className="text-xs text-slate-400 font-mono">.java</span>
        </div>
        <div className="p-6 overflow-x-auto">
          <pre className="text-sm">
            <code className="text-slate-100 font-mono leading-relaxed whitespace-pre">
              {approach.code}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
