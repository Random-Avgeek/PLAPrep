import { useState } from 'react';
import { Code2, BookOpen, FileQuestion, Menu, X, ChevronRight } from 'lucide-react';
import AlgorithmList from './components/AlgorithmList';
import QuestionPaper from './components/QuestionPaper';
import CodeViewer from './components/CodeViewer';

function App() {
  const [activeSection, setActiveSection] = useState<'algorithms' | 'questions' | 'about'>('algorithms');
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Code2 className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Algorithm Library</h1>
                <p className="text-sm text-slate-600">Data Structures & Algorithms Reference</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              <button
                onClick={() => { setActiveSection('algorithms'); setSelectedAlgorithm(null); }}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeSection === 'algorithms'
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Code2 className="w-5 h-5 inline mr-2" />
                Algorithms
              </button>
              <button
                onClick={() => { setActiveSection('questions'); setSelectedAlgorithm(null); }}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeSection === 'questions'
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <FileQuestion className="w-5 h-5 inline mr-2" />
                Questions
              </button>
              <button
                onClick={() => { setActiveSection('about'); setSelectedAlgorithm(null); }}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeSection === 'about'
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <BookOpen className="w-5 h-5 inline mr-2" />
                About
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {menuOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              <button
                onClick={() => { setActiveSection('algorithms'); setSelectedAlgorithm(null); setMenuOpen(false); }}
                className={`w-full text-left px-4 py-2 rounded-lg ${
                  activeSection === 'algorithms' ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-100'
                }`}
              >
                Algorithms
              </button>
              <button
                onClick={() => { setActiveSection('questions'); setSelectedAlgorithm(null); setMenuOpen(false); }}
                className={`w-full text-left px-4 py-2 rounded-lg ${
                  activeSection === 'questions' ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-100'
                }`}
              >
                Questions
              </button>
              <button
                onClick={() => { setActiveSection('about'); setSelectedAlgorithm(null); setMenuOpen(false); }}
                className={`w-full text-left px-4 py-2 rounded-lg ${
                  activeSection === 'about' ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-100'
                }`}
              >
                About
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeSection === 'algorithms' && !selectedAlgorithm && (
          <AlgorithmList onSelectAlgorithm={setSelectedAlgorithm} />
        )}

        {activeSection === 'algorithms' && selectedAlgorithm && (
          <div>
            <button
              onClick={() => setSelectedAlgorithm(null)}
              className="mb-4 flex items-center text-blue-600 hover:text-blue-700"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
              Back to algorithms
            </button>
            <CodeViewer algorithmId={selectedAlgorithm} />
          </div>
        )}

        {activeSection === 'questions' && <QuestionPaper />}

        {activeSection === 'about' && (
          <div className="bg-white rounded-xl shadow-sm p-8 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">About This Library</h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                This comprehensive algorithm library contains 31 fundamental algorithms and data structure implementations
                in Java, covering topics essential for competitive programming and technical interviews. This is provided by Ethnus Trainers at VIT Bhopal University for the course PLA1004
              </p>

              <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Coverage Areas</h3>
              <ul className="space-y-2 text-slate-700">
                <li><strong>Number Theory:</strong> Sieve algorithms, Euler's Phi, GCD/LCM, Chinese Remainder Theorem</li>
                <li><strong>Bit Manipulation:</strong> Binary operations, nibble swapping, bit flipping</li>
                <li><strong>Array Algorithms:</strong> Rotation, leaders, maximum subarray problems</li>
                <li><strong>String Algorithms:</strong> Pattern matching, palindromes, permutations</li>
                <li><strong>Sorting & Searching:</strong> Quick Sort, Selection Sort, Binary Search variations</li>
                <li><strong>Backtracking:</strong> N-Queens, Rat in Maze, Sudoku solver patterns</li>
                <li><strong>Mathematical:</strong> Karatsuba multiplication, Josephus problem, Booth's algorithm</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Features</h3>
              <ul className="space-y-2 text-slate-700">
                <li>Multiple approaches for each problem (brute force, optimized, space-efficient)</li>
                <li>Complete Java implementations with detailed explanations</li>
                <li>Time and space complexity analysis</li>
                <li>Practice questions and model question paper</li>
                <li>Interactive code viewer with syntax highlighting</li>
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
