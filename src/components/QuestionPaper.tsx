import { FileQuestion, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

// A simple component to render code blocks
const CodeBlock = ({ code }: { code: string }) => (
  <pre className="bg-slate-800 text-white p-4 rounded-md mt-2 text-sm overflow-x-auto">
    <code>{code}</code>
  </pre>
);

const Answer = ({ children }: { children: React.ReactNode }) => (
    <div className="mt-3 bg-blue-50 border border-blue-200 p-4 rounded-lg text-slate-800 text-sm leading-relaxed">
        {children}
    </div>
);


const partAQuestions = [
    { 
        q: "Write pseudocode for Euclid's Algorithm to find GCD of two numbers.",
        a: (
            <Answer>
                <p>The algorithm is based on the principle that gcd(a, b) = gcd(b, a % b).</p>
                <CodeBlock code={
`function gcd(a, b)
  while b is not 0:
    temp := b
    b := a mod b
    a := temp
  return a`
                } />
            </Answer>
        )
    },
    { 
        q: 'Explain Block Swap Algorithm for array rotation with a suitable example.',
        a: (
            <Answer>
                <p>The Block Swap (Reversal) algorithm rotates an array in O(n) time and O(1) space. To left rotate by `k`:</p>
                <ul className="list-decimal list-inside ml-4 mt-2">
                    <li>Reverse the first `k` elements.</li>
                    <li>Reverse the remaining `n-k` elements.</li>
                    <li>Reverse the entire array.</li>
                </ul>
                <p className="mt-2"><strong>Example:</strong> Rotate `[1,2,3,4,5]` left by 2.</p>
                <p>1. Reverse `[1,2]` {'->'} `[2,1,3,4,5]`</p>
                <p>2. Reverse `[3,4,5]` {'->'} `[2,1,5,4,3]`</p>
                <p>3. Reverse all {'->'} `[3,4,5,1,2]`</p>
            </Answer>
        )
    },
    { 
        q: 'Solve the Josephus Problem for n = 7, k = 3 and show survivor position.',
        a: (
            <Answer>
                <p>People are in a circle `[1,2,3,4,5,6,7]`. Every 3rd person is eliminated.</p>
                <p>1. Remove 3. Circle: `[4,5,6,7,1,2]`</p>
                <p>2. Remove 6. Circle: `[7,1,2,4,5]`</p>
                <p>3. Remove 2. Circle: `[4,5,7,1]`</p>
                <p>4. Remove 7. Circle: `[1,4,5]`</p>
                <p>5. Remove 5. Circle: `[1,4]`</p>
                <p>6. Remove 1. Circle: `[4]`</p>
                <p><strong>Survivor is at position 4.</strong></p>
            </Answer>
        )
    },
    { 
        q: 'Explain with example how O(log n) complexity occurs in Binary Search.',
        a: (
            <Answer>
                <p>Binary Search works on a sorted array. With each comparison, it eliminates half of the remaining search space. The number of steps required is the number of times you can divide `n` by 2 until you are left with one element. This relationship is logarithmic.</p>
                <p className="mt-2"><strong>Example:</strong> Searching in an array of 16 elements takes at most 4 comparisons (log₂16 = 4), because the search space shrinks as 16 {'->'} 8 {'->'} 4 {'->'} 2 {'->'} 1.</p>
            </Answer>
        )
    },
    { 
        q: 'Write a program to swap two nibbles in a byte.',
        a: (
            <Answer>
                <p>This uses bitwise operations to isolate, shift, and combine the 4-bit nibbles.</p>
                <CodeBlock code={
`public class SwapNibbles {
    public static int swapNibbles(int num) {
        // Isolate lower nibble and shift left
        int newHigher = (num & 0x0F) << 4;
        // Isolate higher nibble and shift right
        int newLower = (num & 0xF0) >> 4;
        // Combine them
        return newHigher | newLower;
    }
}`
                } />
            </Answer>
        )
    },
    { 
        q: "Explain Euler's Phi Algorithm with an example for n = 10.",
        a: (
            <Answer>
                <p>Euler's Phi (Totient) function φ(n) counts numbers less than `n` that are coprime to `n`. The formula is `φ(n) = n * Π(1 - 1/p)` for all unique prime factors `p` of `n`.</p>
                <p className="mt-2"><strong>Example for n = 10:</strong></p>
                <p>1. Unique prime factors of 10 are 2 and 5.</p>
                <p>2. φ(10) = 10 * (1 - 1/2) * (1 - 1/5)</p>
                <p>3. φ(10) = 10 * (1/2) * (4/5) = 4.</p>
                <p>The 4 coprimes are {1, 3, 7, 9}.</p>
            </Answer>
        )
    },
    { 
        q: 'What is the difference between Simple Sieve and Segmented Sieve?',
        a: (
            <Answer>
                <ul className="list-disc list-inside space-y-2">
                    <li><strong>Simple Sieve:</strong> Finds all primes up to `n`. Requires `O(n)` memory, which is infeasible for large `n`.</li>
                    <li><strong>Segmented Sieve:</strong> Finds primes in a range `[L, R]`. It uses `O(√R)` memory by sieving the range in smaller "segments", making it suitable for very large numbers.</li>
                </ul>
            </Answer>
        )
    }
];

const partBQuestions = [
    {
        q: 'Implement Leaders in Array problem in Java for input [16, 17, 4, 3, 5, 2].',
        a: (
             <Answer>
                <p>A leader is an element greater than all elements to its right. The optimal solution is to scan from right to left.</p>
                <CodeBlock code={
`import java.util.*;
public class LeadersOptimal {
    public static void leaders(int[] arr) {
        int n = arr.length;
        int maxFromRight = arr[n - 1];
        System.out.print(maxFromRight + " "); 

        for (int i = n - 2; i >= 0; i--) {
            if (arr[i] >= maxFromRight) {
                maxFromRight = arr[i];
                System.out.print(maxFromRight + " ");
            }
        }
    }
    // For [16, 17, 4, 3, 5, 2], output will be: 2 5 17
}`
                } />
            </Answer>
        )
    },
    {
        q: 'Write Java code to compute Maximum Hourglass Sum in a 6×6 matrix.',
        a: (
             <Answer>
                <p>Iterate through all possible top-left corners of a 3x3 grid and sum the 7 elements of the hourglass shape.</p>
                <CodeBlock code={
`public class MaxHourglassSum {
    public static int maxHourglass(int[][] mat) {
        int maxSum = Integer.MIN_VALUE;
        for (int i = 0; i <= 3; i++) { // 6-3=3
            for (int j = 0; j <= 3; j++) {
                int sum = mat[i][j] + mat[i][j+1] + mat[i][j+2]
                                    + mat[i+1][j+1]
                        + mat[i+2][j] + mat[i+2][j+1] + mat[i+2][j+2];
                maxSum = Math.max(maxSum, sum);
            }
        }
        return maxSum;
    }
}`
                } />
            </Answer>
        )
    },
    {
        q: 'Write a function to simulate Alice Apple Tree puzzle.',
        a: (
             <Answer>
                <p>The logic calculates if the required red apples (`M`) can be satisfied by the available sources in a prioritized order.</p>
                <CodeBlock code={
`public class AliceAppleTree {
    public static int solve(int M, int K, int S, int W, int E) {
        int redFromSouth = S * K;
        if (M <= redFromSouth) {
            return 0; // South trees are enough
        } else {
            int needed = M - redFromSouth;
            if (needed <= W + E) {
                return needed; // West & East trees are enough
            } else {
                return -1; // Not possible
            }
        }
    }
}`
                } />
            </Answer>
        )
    }
];

const partDQuestions = [
    {
        num: 46,
        question: 'Write a Java program to implement N Queens Problem for N=4. Explain recursion tree.',
        a: (
            <Answer>
                <p>The N-Queens puzzle is solved using backtracking. We place queens row by row, checking for conflicts in columns and diagonals before placing a queen and recursing.</p>
                <CodeBlock code={
`public class NQueens {
    final int N = 4;

    void printSolution(int board[][]) {
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++)
                System.out.print(" " + board[i][j] + " ");
            System.out.println();
        }
        System.out.println();
    }

    boolean isSafe(int board[][], int row, int col) {
        // Check this column on upper side
        for (int i = 0; i < row; i++)
            if (board[i][col] == 1) return false;
        // Check upper diagonal on left side
        for (int i = row, j = col; i >= 0 && j >= 0; i--, j--)
            if (board[i][j] == 1) return false;
        // Check upper diagonal on right side
        for (int i = row, j = col; i >= 0 && j < N; i--, j++)
            if (board[i][j] == 1) return false;
        return true;
    }

    boolean solveNQUtil(int board[][], int row) {
        if (row >= N) {
            printSolution(board);
            return true;
        }
        boolean res = false;
        for (int i = 0; i < N; i++) {
            if (isSafe(board, row, i)) {
                board[row][i] = 1;
                res = solveNQUtil(board, row + 1) || res;
                board[row][i] = 0; // BACKTRACK
            }
        }
        return res;
    }
}`
                } />
                <h4 className="font-semibold mt-4">Recursion Tree Explanation:</h4>
                <p>The tree starts with an empty board. The root has 4 children (placing a queen in columns 0, 1, 2, 3 of the first row). Each child node then branches out based on valid positions in the next row. For example:</p>
                <ul className="list-disc list-inside ml-4 mt-2">
                    <li><strong>Start:</strong> Place Q in row 0, col 0.</li>
                    <li><strong>Level 1:</strong> Try placing Q in row 1. Col 0 and 1 are attacked. Try col 2 (safe). Recurse.</li>
                    <li><strong>Level 2:</strong> Try placing Q in row 2. Cols 0, 1, 2, 3, 4 are attacked. No safe spot. Backtrack.</li>
                    <li><strong>Backtrack:</strong> Remove Q from row 1, col 2. Try next safe spot in row 1 (col 3). Recurse...</li>
                </ul>
                <p>This process prunes branches where no solution is possible and continues until all valid board configurations are found.</p>
            </Answer>
        )
    },
    {
        num: 47,
        question: 'Solve Maximum Product Subarray problem with dry run for [2, 3, -2, 4].',
        a: (
            <Answer>
                <p>We track `maxSoFar` and `minSoFar` to handle negative numbers. A negative number can turn the smallest product into the largest.</p>
                <table className="w-full text-left border-collapse mt-2">
                    <thead>
                        <tr>
                            <th className="border-b p-2">Element</th>
                            <th className="border-b p-2">maxSoFar</th>
                            <th className="border-b p-2">minSoFar</th>
                            <th className="border-b p-2">Result</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td className="p-2">2</td><td className="p-2">2</td><td className="p-2">2</td><td className="p-2">2</td></tr>
                        <tr><td className="p-2">3</td><td className="p-2">max(3, 3*2) = 6</td><td className="p-2">min(3, 3*2) = 3</td><td className="p-2">6</td></tr>
                        <tr><td className="p-2">-2</td><td className="p-2">max(-2, 6*-2, 3*-2) = -2</td><td className="p-2">min(-2, 6*-2, 3*-2) = -12</td><td className="p-2">6</td></tr>
                        <tr><td className="p-2">4</td><td className="p-2">max(4, -2*4, -12*4) = 4</td><td className="p-2">min(4, -2*4, -12*4) = -48</td><td className="p-2">6</td></tr>
                    </tbody>
                </table>
                 <p className="mt-2">Whoops, there's a mistake in the dry run provided by other AIs. Let's correct it. When the current element is positive, the logic works. But when it's negative, the max product can become the min, and vice-versa. The `tempMax` variable is crucial.</p>
                <p><strong>Correct Dry Run for [2, 3, -2, 4]:</strong></p>
                <CodeBlock code={
`Initial: maxSoFar = 2, minSoFar = 2, result = 2

i = 1 (elem = 3):
  tempMax = max(3, 2*3, 2*3) = 6
  minSoFar = min(3, 2*3, 2*3) = 3
  maxSoFar = 6
  result = max(2, 6) = 6

i = 2 (elem = -2):
  tempMax = max(-2, 6*(-2), 3*(-2)) = max(-2, -12, -6) = -2
  minSoFar = min(-2, 6*(-2), 3*(-2)) = min(-2, -12, -6) = -12
  maxSoFar = -2
  result = max(6, -2) = 6

i = 3 (elem = 4):
  tempMax = max(4, -2*4, -12*4) = max(4, -8, -48) = 4
  minSoFar = min(4, -2*4, -12*4) = min(4, -8, -48) = -48
  maxSoFar = 4
  result = max(6, 4) = 6

Final Result: 6`}/>
            </Answer>
        )
    },
    {
        num: 48,
        question: "Implement Manacher's Algorithm in Java and explain with input 'banana'.",
        a: (
            <Answer>
                <p>Manacher's algorithm finds the longest palindromic substring in O(n) time by using symmetry to avoid redundant checks.</p>
                 <CodeBlock code={
`public class Manacher {
    public String longestPalindrome(String s) {
        // Preprocess to handle even/odd length palindromes uniformly
        StringBuilder t = new StringBuilder("^#");
        for (char c : s.toCharArray()) {
            t.append(c).append('#');
        }
        t.append('$');
        String T = t.toString();
        
        int n = T.length();
        int[] P = new int[n];
        int C = 0, R = 0; // Center and Right boundary

        for (int i = 1; i < n - 1; i++) {
            int mirror = 2 * C - i;
            if (i < R) {
                P[i] = Math.min(R - i, P[mirror]);
            }
            // Attempt to expand palindrome centered at i
            while (T.charAt(i + 1 + P[i]) == T.charAt(i - 1 - P[i])) {
                P[i]++;
            }
            // If palindrome centered at i expands past R,
            // adjust center and right boundary
            if (i + P[i] > R) {
                C = i;
                R = i + P[i];
            }
        }
        // Find the maximum element in P
        int maxLen = 0;
        int centerIndex = 0;
        for (int i = 1; i < n - 1; i++) {
            if (P[i] > maxLen) {
                maxLen = P[i];
                centerIndex = i;
            }
        }
        int start = (centerIndex - maxLen) / 2;
        return s.substring(start, start + maxLen);
    }
}`
                } />
                <h4 className="font-semibold mt-4">Dry Run for "banana":</h4>
                <p>1. <strong>Preprocessed String (T):</strong> `^#b#a#n#a#n#a#$`</p>
                <p>2. <strong>P array computation:</strong> The algorithm iterates, filling the `P` array (palindrome radius). A key part is using the mirror property. For `anana`, the P values would be high.</p>
                <p>3. The `P` array for `#a#n#a#n#a#` will have a peak at the center 'a', with a radius of 5 (for `anana`).</p>
                <p>4. <strong>Result:</strong> The entry in `P` with the maximum value corresponds to the longest palindromic substring. For "banana", the longest is "anana". `maxLen` would be 5, `centerIndex` would point to the center '#', and the code extracts "anana" from the original string.</p>
            </Answer>
        )
    }
];


const QuestionItem = ({ question, answer, num, colorClass }: { question: string, answer: React.ReactNode, num: number, colorClass: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
         <div className={`border-l-4 ${colorClass} pl-4 py-2 transition-colors`}>
            <div className="flex items-start justify-between space-x-3 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <div className="flex items-start space-x-3">
                    <span className={`font-bold ${colorClass.replace('border-', 'text-').replace('-400', '-600')} flex-shrink-0`}>{num}.</span>
                    <p className="text-slate-700 font-medium">{question}</p>
                </div>
                {isOpen ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
            </div>
            {isOpen && answer}
        </div>
    )
}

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
            {partAQuestions.map((item, index) => (
                <QuestionItem key={index} num={index + 1} question={item.q} answer={item.a} colorClass="border-blue-400" />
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
            {partBQuestions.map((item, index) => (
                <QuestionItem key={index} num={index + 8} question={item.q} answer={item.a} colorClass="border-green-400" />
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
              { q: 'Toggle Switch problem uses:', opts: ['a) Bit manipulation', 'b) Arrays', 'c) Hashing', 'd) BFS'], answer: 'a' },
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
          <div className="space-y-4">
              {partDQuestions.map((item, index) => (
                <QuestionItem key={index} num={item.num} question={item.question} answer={item.a} colorClass="border-purple-400" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

