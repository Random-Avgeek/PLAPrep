import { Search, Code } from 'lucide-react';
import { useState } from 'react';
import { algorithms } from '../data/algorithms';

interface AlgorithmListProps {
  onSelectAlgorithm: (id: string) => void;
}

export default function AlgorithmList({ onSelectAlgorithm }: AlgorithmListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...new Set(algorithms.map(a => a.category))];

  const filteredAlgorithms = algorithms.filter(algo => {
    const matchesSearch = algo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         algo.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || algo.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Number Theory': 'bg-purple-100 text-purple-700 border-purple-200',
      'Sieve Algorithms': 'bg-indigo-100 text-indigo-700 border-indigo-200',
      'Bit Manipulation': 'bg-cyan-100 text-cyan-700 border-cyan-200',
      'Array Algorithms': 'bg-green-100 text-green-700 border-green-200',
      'String Algorithms': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'Sorting': 'bg-orange-100 text-orange-700 border-orange-200',
      'Mathematical': 'bg-pink-100 text-pink-700 border-pink-200',
      'Backtracking': 'bg-red-100 text-red-700 border-red-200',
      'Dynamic Programming': 'bg-teal-100 text-teal-700 border-teal-200',
    };
    return colors[category] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-pink-100 mb-2">Algorithm Library</h2>
        <p className="text-slate-600">Browse through {algorithms.length} carefully curated algorithm implementations</p>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search algorithms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
              }`}
            >
              {category === 'all' ? 'All Categories' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Algorithm Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlgorithms.map((algo) => (
          <div
            key={algo.id}
            onClick={() => onSelectAlgorithm(algo.id)}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-3">
              <Code className="w-6 h-6 text-blue-600 flex-shrink-0" />
              <span className={`text-xs px-2 py-1 rounded-full border ${getCategoryColor(algo.category)}`}>
                {algo.category}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
              {algo.name}
            </h3>

            <p className="text-sm text-slate-600 mb-4 line-clamp-2">
              {algo.description}
            </p>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Time: {algo.complexity.time}</span>
              <span>Space: {algo.complexity.space}</span>
            </div>

            {algo.approaches > 1 && (
              <div className="mt-3 pt-3 border-t border-slate-100">
                <span className="text-xs text-blue-600 font-medium">
                  {algo.approaches} approaches available
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredAlgorithms.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-500">No algorithms found matching your search.</p>
        </div>
      )}
    </div>
  );
}
