import { FileQuestion, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function QuestionPaper() {
  const [activeSection, setActiveSection] = useState<'partA' | 'partB' | 'partC' | 'partD'>('partA');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
        <div className="flex items-center space-x-3 mb-4">
          <FileQuestion className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Model Question Paper</h1>
            <p className="text-slate-600">Algorithms & Data Structures (Set 2)</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveSection('partA')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeSection === 'partA'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Part A (25 marks)
          </button>
          <button
            onClick={() => setActiveSection('partB')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeSection === 'partB'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Part B (10 marks)
          </button>
          <button
            onClick={() => setActiveSection('partC')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeSection === 'partC'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Part C (35 marks)
          </button>
          <button
            onClick={() => setActiveSection('partD')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeSection === 'partD'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Part D (30 marks)
          </button>
        </div>
      </div>

      {/* Part A */}
      {activeSection === 'partA' && (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Part A</h2>
            <span className="text-sm text-slate-600">Answer any 5 questions | 5 marks each</span>
          </div>
          <div className="space-y-4">
            {[
              'Write pseudocode for Euclid\'s Algorithm to find GCD of two numbers.',
              'Explain Block Swap Algorithm for array rotation with a suitable example.',
              'Solve the Josephus Problem for n = 7, k = 3 and show survivor position.',
              'Explain with example how O(log n) complexity occurs in Binary Search.',
              'Write a program to swap two nibbles in a byte.',
              'Explain Euler\'s Phi Algorithm with an example for n = 10.',
              'What is the difference between Simple Sieve and Segmented Sieve?'
            ].map((question, index) => (
              <div key={index} className="border-l-4 border-blue-400 pl-4 py-2 hover:bg-slate-50 transition-colors">
                <div className="flex items-start space-x-3">
                  <span className="font-bold text-blue-600 flex-shrink-0">{index + 1}.</span>
                  <p className="text-slate-700">{question}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Part B */}
      {activeSection === 'partB' && (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Part B</h2>
            <span className="text-sm text-slate-600">Answer any 2 questions | 5 marks each</span>
          </div>
          <div className="space-y-4">
            {[
              'Implement Leaders in Array problem in Java for input [16, 17, 4, 3, 5, 2].',
              'Write Java code to compute Maximum Hourglass Sum in a 6×6 matrix.',
              'Write a function to simulate Alice Apple Tree puzzle.'
            ].map((question, index) => (
              <div key={index} className="border-l-4 border-green-400 pl-4 py-2 hover:bg-slate-50 transition-colors">
                <div className="flex items-start space-x-3">
                  <span className="font-bold text-green-600 flex-shrink-0">{index + 8}.</span>
                  <p className="text-slate-700">{question}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Part C */}
      {activeSection === 'partC' && (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Part C - Multiple Choice</h2>
            <span className="text-sm text-slate-600">All questions compulsory | 1 mark each</span>
          </div>
          <div className="space-y-3">
            {[
              { q: 'Which operator has the highest precedence in Java?', opts: ['a) +', 'b) *', 'c) ++', 'd) ='], answer: 'c' },
              { q: 'Which of these is not a Java I/O class?', opts: ['a) BufferedReader', 'b) Scanner', 'c) DataStream', 'd) InputReader'], answer: 'd' },
              { q: 'The control structure \'switch\' in Java is best suited for:', opts: ['a) Range testing', 'b) Multiple choices', 'c) Loops', 'd) Recursion'], answer: 'b' },
              { q: 'Time complexity of Binary Search is:', opts: ['a) O(n)', 'b) O(log n)', 'c) O(n log n)', 'd) O(n²)'], answer: 'b' },
              { q: 'Worst case time complexity of Quick Sort is:', opts: ['a) O(n log n)', 'b) O(n²)', 'c) O(log n)', 'd) O(n)'], answer: 'b' },
              { q: 'Space complexity of Selection Sort is:', opts: ['a) O(1)', 'b) O(n)', 'c) O(log n)', 'd) O(n²)'], answer: 'a' },
              { q: 'GCD(48, 18) using Euclid\'s Algorithm is:', opts: ['a) 6', 'b) 12', 'c) 18', 'd) 24'], answer: 'a' },
              { q: 'Booth\'s Algorithm is used for:', opts: ['a) Division', 'b) Multiplication of signed numbers', 'c) Sorting', 'd) Modular arithmetic'], answer: 'b' },
              { q: 'Chinese Remainder Theorem deals with:', opts: ['a) Linear equations', 'b) Congruences', 'c) Arrays', 'd) Graphs'], answer: 'b' },
              { q: 'Time complexity of Segmented Sieve is:', opts: ['a) O(n log log n)', 'b) O(√n log log n)', 'c) O(n²)', 'd) O(log n)'], answer: 'b' },
              { q: 'Euler\'s Phi function φ(10) = ?', opts: ['a) 2', 'b) 4', 'c) 5', 'd) 6'], answer: 'b' },
              { q: 'Binary representation of 15 is:', opts: ['a) 1111', 'b) 1001', 'c) 1100', 'd) 1010'], answer: 'a' },
              { q: 'After swapping nibbles of byte 100 in decimal, result is:', opts: ['a) 70', 'b) 100', 'c) 134', 'd) 160'], answer: 'c' },
              { q: 'Binary representation of 9 is \'1001\'. Is it a palindrome?', opts: ['a) Yes', 'b) No'], answer: 'a' },
              { q: 'Leader elements in [16, 17, 4, 3, 5, 2] are:', opts: ['a) 16,17', 'b) 17,5,2', 'c) 17,4', 'd) 5,2'], answer: 'b' },
              { q: 'Maximum product subarray of [2,3,-2,4] is:', opts: ['a) 6', 'b) 8', 'c) 4', 'd) -2'], answer: 'a' },
              { q: 'Max equilibrium sum in [2,3,-1,8,4] is:', opts: ['a) 7', 'b) 8', 'c) 10', 'd) 14'], answer: 'c' },
              { q: 'Maximum sum of hourglass in 6x6 matrix is solved in:', opts: ['a) O(n²)', 'b) O(n³)', 'c) O(n)', 'd) O(log n)'], answer: 'a' },
              { q: 'Karatsuba Algorithm uses how many multiplications for 2-digit numbers?', opts: ['a) 2', 'b) 3', 'c) 4', 'd) 5'], answer: 'b' },
              { q: 'Manacher\'s Algorithm time complexity is:', opts: ['a) O(n)', 'b) O(n log n)', 'c) O(n²)', 'd) O(√n)'], answer: 'a' },
              { q: 'N Queens problem can be solved using:', opts: ['a) Greedy', 'b) Backtracking', 'c) Divide & Conquer', 'd) Dynamic Programming'], answer: 'b' },
              { q: 'Josephus Problem with n=5, k=2 ends at position:', opts: ['a) 2', 'b) 3', 'c) 4', 'd) 5'], answer: 'b' },
              { q: 'Alice Apple Tree is a problem of:', opts: ['a) Trees', 'b) Simulation', 'c) Graph traversal', 'd) Sorting'], answer: 'b' },
              { q: 'Toggle Switch problem uses:', opts: ['a) Bit manipulation', 'b) Arrays', 'c) Hashing', 'd) BFS'], answer: 'b' },
              { q: 'Best case time complexity of Quick Sort is:', opts: ['a) O(n)', 'b) O(n log n)', 'c) O(n²)', 'd) O(log n)'], answer: 'b' },
              { q: 'Selection Sort performs how many swaps in worst case?', opts: ['a) O(n²)', 'b) O(n)', 'c) O(log n)', 'd) O(1)'], answer: 'b' },
              { q: 'Lexicographically first palindrome of \'abc\' is:', opts: ['a) \'aba\'', 'b) \'cac\'', 'c) \'bcb\'', 'd) \'abc\''], answer: 'a' },
              { q: 'Sorted unique permutations of \'aab\' are:', opts: ['a) 2', 'b) 3', 'c) 4', 'd) 6'], answer: 'b' },
              { q: 'Combination formula for nCk is:', opts: ['a) n!/(k!(n-k)!)', 'b) n!/k!', 'c) n!×k!', 'd) (n-k)!/n!'], answer: 'a' },
              { q: 'Majority element in [3,3,4,2,3,3,5] is:', opts: ['a) 2', 'b) 3', 'c) 4', 'd) 5'], answer: 'b' }
            ].map((item, index) => (
              <div key={index} className="border-l-4 border-orange-400 pl-4 py-3 hover:bg-slate-50 transition-colors">
                <div className="flex items-start space-x-3">
                  <span className="font-bold text-orange-600 flex-shrink-0">{index + 11}.</span>
                  <div className="flex-1">
                    <p className="text-slate-700 mb-2 font-medium">{item.q}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 ml-4">
                      {item.opts.map((opt, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <CheckCircle2 className={`w-4 h-4 ${opt.startsWith(item.answer + ')') ? 'text-green-600' : 'text-slate-300'}`} />
                          <span className={`text-sm ${opt.startsWith(item.answer + ')') ? 'text-green-700 font-semibold' : 'text-slate-600'}`}>{opt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Part D */}
      {activeSection === 'partD' && (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Part D - Detailed Questions</h2>
            <span className="text-sm text-slate-600">Answer any 2 questions | 15 marks each</span>
          </div>
          <div className="space-y-6">
            {[
              {
                num: 46,
                question: 'Write a Java program to implement N Queens Problem for N=4. Explain recursion tree.',
                hints: ['Use backtracking approach', 'Check row, column, and diagonal conflicts', 'Store column positions for each row', 'Draw the recursion tree showing all branches']
              },
              {
                num: 47,
                question: 'Solve Maximum Product Subarray problem with dry run for [2,3,-2,4].',
                hints: ['Track both maximum and minimum products', 'Handle negative numbers carefully', 'Show step-by-step computation', 'Explain why tracking minimum is necessary']
              },
              {
                num: 48,
                question: 'Implement Manacher\'s Algorithm in Java and explain with input \'banana\'.',
                hints: ['Preprocess string with # separators', 'Use center and right boundary optimization', 'Show the P array computation', 'Explain how symmetry reduces comparisons']
              }
            ].map((item) => (
              <div key={item.num} className="border-l-4 border-purple-400 pl-4 py-3 hover:bg-slate-50 transition-colors">
                <div className="flex items-start space-x-3">
                  <span className="font-bold text-purple-600 flex-shrink-0">{item.num}.</span>
                  <div className="flex-1">
                    <p className="text-slate-700 mb-3 font-medium">{item.question}</p>
                    <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                      <p className="text-xs font-semibold text-purple-700 mb-2">Hints:</p>
                      <ul className="space-y-1">
                        {item.hints.map((hint, i) => (
                          <li key={i} className="text-sm text-purple-600 flex items-start">
                            <span className="mr-2">•</span>
                            <span>{hint}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
