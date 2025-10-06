export interface Algorithm {
  id: string;
  name: string;
  category: string;
  description: string;
  complexity: {
    time: string;
    space: string;
  };
  approaches: number;
  code: {
    approach: string;
    code: string;
    explanation: string;
  }[];
}

export const algorithms: Algorithm[] = [
  {
    id: 'simple-sieve',
    name: 'Simple Sieve of Eratosthenes',
    category: 'Sieve Algorithms',
    description: 'Finds all prime numbers up to a given limit n by iteratively marking multiples of primes as composite.',
    complexity: { time: 'O(n log log n)', space: 'O(n)' },
    approaches: 1,
    code: [{
      approach: 'Standard Implementation',
      code: `import java.util.*;
public class Main{
    public static void main(String[] args){
        Scanner sc=new Scanner(System.in);
        int n=sc.nextInt();
        boolean[] prime=new boolean[n+1];
        for(int i=2;i<=n;i++)
            prime[i]=true;
        for(int p=2;p*p<=n;p++){
            if(prime[p]){
                for(int i=p*p;i<=n;i=i+p){
                    prime[i]=false;
                }
            }
        }
        int count=0;
        for(int p=2;p<=n;p++){
            if(prime[p]){
                count++;
            }
        }
        System.out.println("No of prime numbers " + count);
        int[] res=new int[count];
        int index=0;
        for(int p=2;p<=n;p++){
            if(prime[p]){
                res[index++]=p;
            }
        }
        for(int i=0;i<count;i++){
            System.out.print(res[i] + " ");
        }
    }
}`,
      explanation: `
### Algorithm Explanation
The Sieve of Eratosthenes is a classic algorithm for finding all prime numbers up to a specified integer \`n\`. It operates by creating a boolean array representing the numbers from 0 to \`n\` and initially assuming all are prime. It then iterates from 2 up to the square root of \`n\`. For each prime number it finds, it marks all of its multiples as composite (not prime). The numbers that remain marked as prime are the final result.

### Pseudocode
\`\`\`
function SieveOfEratosthenes(n)
  1. Create a boolean array \`isPrime\` of size n+1.
  2. Initialize all entries \`isPrime[i]\` from 2 to n as true.
  3. For p from 2 up to sqrt(n):
     If \`isPrime[p]\` is true:
       For i from p*p up to n, stepping by p:
         Mark \`isPrime[i]\` as false.
  4. Collect all indices i where \`isPrime[i]\` is true.
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n log log n)**. The total number of marking operations is approximately the sum of \`n/p\` for all primes \`p <= n\`. This harmonic progression of primes mathematically approximates to \`n * log(log(n))\`, which is very efficient and close to linear time.
- **Space Complexity: O(n)**. The algorithm requires a boolean array of size \`n+1\` to store the primality status of each number, leading to linear space usage.
`
    }]
  },
    {
    id: 'segmented-sieve',
    name: 'Segmented Sieve',
    category: 'Sieve Algorithms',
    description: 'Efficient algorithm for finding primes in a range [L, R] by using primes up to √R.',
    complexity: { time: 'O((R-L+1)log(logR))', space: 'O(√R)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Using Helper Sieve',
        code: `import java.util.*;
public class Main {
    public static void sieve(int limit, List<Integer> primes) {
        boolean[] isPrime = new boolean[limit + 1];
        Arrays.fill(isPrime, true);
        isPrime[0] = isPrime[1] = false;
        for (int i = 2; i * i <= limit; i++) {
            if (isPrime[i]) {
                for (int j = i * i; j <= limit; j += i) {
                    isPrime[j] = false;
                }
            }
        }
        for (int i = 2; i <= limit; i++) {
            if (isPrime[i]) {
                primes.add(i);
            }
        }
    }
    public static void segmentedSieve(int L, int R) {
        int limit = (int) Math.sqrt(R);
        List<Integer> primes = new ArrayList<>();
        sieve(limit, primes);
        boolean[] isPrimeRange = new boolean[R - L + 1];
        Arrays.fill(isPrimeRange, true);
        for (int prime : primes) {
            int start = Math.max(prime * prime, (L + prime - 1) / prime * prime);
            for (int j = start; j <= R; j += prime) {
                isPrimeRange[j - L] = false;
            }
        }
        for (int i = 0; i < isPrimeRange.length; i++) {
            if (isPrimeRange[i] && (i + L) > 1) {
                System.out.print((i + L) + " ");
            }
        }
    }
}`,
        explanation: `
### Algorithm Explanation
Segmented Sieve is an optimization for finding primes in a large range [L, R]. Instead of a huge array up to R, it first computes primes up to \`sqrt(R)\` using a simple sieve. Then, it uses these pre-computed primes to mark their multiples within the smaller range array representing [L, R]. This drastically reduces memory.

### Pseudocode
\`\`\`
function SegmentedSieve(L, R)
  1. limit = floor(sqrt(R))
  2. primes = SieveOfEratosthenes(limit)
  3. Create boolean array \`isPrimeInRange\` of size (R-L+1), all true.
  4. For each prime \`p\` in \`primes\`:
     start = first multiple of p >= L
     For j from start to R, stepping by p:
       Mark \`isPrimeInRange[j-L]\` as false.
  5. Return numbers \`i+L\` where \`isPrimeInRange[i]\` is true.
\`\`\`

### Complexity Derivation
- **Time Complexity: O((R-L+1)log(logR) + sqrt(R))**. This is the sum of the simple sieve (\`sqrt(R)\`) and the time to mark multiples in the range [L,R].
- **Space Complexity: O(sqrt(R))**. Dominated by storing initial primes up to \`sqrt(R)\` and the range array of size \`R-L+1\`.
`
      },
      {
        approach: 'Approach 2: Direct Range Processing',
        code: `import java.util.*;
public class Main{
    public static void main(String[] args){
        Scanner sc=new Scanner(System.in);
        int l=sc.nextInt();
        int n=sc.nextInt();
        boolean[] prime=new boolean[n+1];
        for(int i=2;i<=n;i++)
            prime[i]=true;
        for(int p=2;p*p<=n;p++){
            if(prime[p]){
                for(int i=p*p;i<=n;i=i+p){
                    prime[i]=false;
                }
            }
        }
        for(int p=l;p<=n;p++){
            if(prime[p]){
                System.out.print(p + " ");
            }
        }
    }
}`,
        explanation: `
### Algorithm Explanation
This simpler approach first computes all primes up to the upper bound \`n\` using a standard Sieve. After marking all non-primes, it iterates from the lower bound \`l\` to \`n\` and prints only the numbers still marked as prime. This is a Simple Sieve followed by a filtering step, not a true memory-optimized Segmented Sieve.

### Pseudocode
\`\`\`
function SieveWithFilter(l, n)
  1. isPrime = SieveOfEratosthenes(n)
  2. For p from l to n:
     If \`isPrime[p]\` is true:
       print p
\`\`\`
### Complexity Derivation
- **Time Complexity: O(n log log n)**. Dominated by the initial Simple Sieve run.
- **Space Complexity: O(n)**. Requires a boolean array of size \`n+1\`.
`
      }
    ]
  },
  {
    id: 'eulers-phi',
    name: 'Euler\'s Phi (Totient) Function',
    category: 'Number Theory',
    description: 'Counts integers from 1 to n that are coprime with n (i.e., gcd(i, n) = 1).',
    complexity: { time: 'O(√n)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Using GCD (Brute Force)',
        code: `class Main {
    static int gcd(int a, int b) {
        if (a == 0)
            return b;
        return gcd(b % a, a);
    }
    static int fun(int n) {
        int result = 1; // 1 is always coprime
        for (int i = 2; i < n; i++) {
            if (gcd(i, n) == 1)
                result++;
        }
        return result;
    }
}`,
        explanation: `
### Algorithm Explanation
This is the most straightforward, brute-force approach. It iterates through all numbers from 1 to \`n-1\` and for each number \`i\`, it calculates the Greatest Common Divisor (GCD) with \`n\`. If the GCD is 1, the numbers are coprime, and a counter is incremented.

### Pseudocode
\`\`\`
function EulerPhiBruteForce(n)
  1. Initialize count = 0.
  2. For i from 1 to n:
     If gcd(i, n) is 1:
       increment count
  3. Return count.
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n log n)**. The loop runs \`n\` times. Inside the loop, the GCD calculation for each number takes \`O(log n)\` time on average.
- **Space Complexity: O(log n)**. This is due to the recursion stack depth of the \`gcd\` function. An iterative GCD would reduce this to \`O(1)\`.
`
      },
      {
        approach: 'Approach 2: Optimized Using Prime Factorization',
        code: `class Main {
    static int fun(int n) {
        int result = n;
        for (int p = 2; p * p <= n; ++p) {
            if (n % p == 0) {
                while (n % p == 0)
                    n /= p;
                result -= result / p;
            }
        }
        if (n > 1)
            result -= result / n;
        return result;
    }
}`,
        explanation: `
### Algorithm Explanation
This optimized method uses Euler's product formula: \`φ(n) = n * Π(1 - 1/p)\` where \`p\` represents the unique prime factors of \`n\`. The algorithm finds each unique prime factor \`p\` of \`n\` by iterating up to \`sqrt(n)\` and applies the formula by updating the result: \`result = result * (1 - 1/p)\`, which simplifies to \`result = result - result / p\`.

### Pseudocode
\`\`\`
function EulerPhiOptimized(n)
  1. Initialize result = n.
  2. For p from 2 up to sqrt(n):
     If p divides n:
       While n is divisible by p, n = n / p
       result = result - (result / p)
  3. If n > 1 after the loop (n is a prime factor itself):
     result = result - (result / n)
  4. Return result.
\`\`\`

### Complexity Derivation
- **Time Complexity: O(sqrt(n))**. The main loop runs up to \`sqrt(n)\`, which is the dominant operation. The inner while loop only helps reduce \`n\` faster and doesn't add to the overall complexity order.
- **Space Complexity: O(1)**. The algorithm uses a fixed number of variables regardless of the input size.
`
      }
    ]
  },
  {
    id: 'strobogrammatic',
    name: 'Strobogrammatic Number',
    category: 'String Algorithms',
    description: 'Checks if a number looks the same when rotated 180 degrees (digits 0,1,8,6,9).',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Using HashMap',
        code: `import java.util.*;
public class Main {
    public static boolean isStrobogrammatic(String num) {
        Map<Character, Character> map = new HashMap<>();
        map.put('0', '0'); map.put('1', '1'); map.put('8', '8');
        map.put('6', '9'); map.put('9', '6');

        int left = 0, right = num.length() - 1;
        while (left <= right) {
            char leftChar = num.charAt(left);
            char rightChar = num.charAt(right);
            if (!map.containsKey(leftChar) || map.get(leftChar) != rightChar) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,
        explanation: `
### Algorithm Explanation
A number is strobogrammatic if it reads the same after being rotated 180°. Digits like 0, 1, and 8 map to themselves, while 6 maps to 9 and 9 maps to 6. This approach uses two pointers, one at the start (\`left\`) and one at the end (\`right\`). It checks if the rotated version of the left digit matches the right digit as the pointers move inwards.

### Pseudocode
\`\`\`
function isStrobogrammatic(num)
  1. Create map of pairs: (0,0), (1,1), (8,8), (6,9), (9,6).
  2. Initialize left = 0, right = length(num) - 1.
  3. While left <= right:
     If map[num[left]] is not equal to num[right]:
       Return false.
     Increment left, decrement right.
  4. Return true.
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n)** where \`n\` is the number of digits. The loop runs n/2 times.
- **Space Complexity: O(1)**. The map uses constant space.
`
      },
      {
        approach: 'Approach 2: Using Lists',
        code: `import java.util.ArrayList;
import java.util.List;
public class Main {
    public static boolean isStrobogrammatic(String num) {
        List<Character> validDigits = List.of('0', '1', '6', '8', '9');
        List<Character> reverseMap = List.of('0', '1', '9', '8', '6');
        int left = 0, right = num.length() - 1;
        while (left <= right) {
            char leftChar = num.charAt(left);
            char rightChar = num.charAt(right);
            int index = validDigits.indexOf(leftChar);
            if (index == -1 || rightChar != reverseMap.get(index)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,
        explanation: `
### Algorithm Explanation
This approach uses two parallel lists instead of a map. One list holds valid digits ('0', '1', '6', '8', '9') and the other holds their rotations ('0', '1', '9', '8', '6'). The index of a character in the first list is used to find its counterpart in the second.

### Pseudocode
\`\`\`
function isStrobogrammatic(num)
  1. validDigits = ['0', '1', '6', '8', '9']
  2. reverseMap = ['0', '1', '9', '8', '6']
  3. Initialize left = 0, right = length(num) - 1.
  4. While left <= right:
     index = indexOf(num[left], validDigits)
     If index not found OR num[right] != reverseMap[index]:
       Return false.
     Increment left, decrement right.
  5. Return true.
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n)**. The loop iterates through the string once.
- **Space Complexity: O(1)**. The lists store a constant number of items.
`
      }
    ]
  },
  {
    id: 'chinese-remainder',
    name: 'Chinese Remainder Theorem',
    category: 'Number Theory',
    description: 'Finds smallest x that satisfies a system of modular congruences: x ≡ rem[i] (mod num[i]).',
    complexity: { time: 'O(k * P)', space: 'O(1)' },
    approaches: 1,
    code: [{
      approach: 'Brute Force Method',
      code: `import java.io.*;
class Main {
    static int findMinX(int num[], int rem[], int k) {
        int x = 1;
        while (true) {
            int j;
            for (j=0; j<k; j++ )
                if (x % num[j] != rem[j])
                    break;
            if (j == k)
                return x;
            x++;
        }
    }
}`,
      explanation: `
### Algorithm Explanation
This brute-force implementation finds the smallest positive integer \`x\` that satisfies a set of congruences. It starts checking numbers from \`x = 1\` upwards. For each \`x\`, it checks if it satisfies all conditions (\`x % num[j] == rem[j]\`). The first \`x\` to satisfy all is the answer.

### Pseudocode
\`\`\`
function findMinX(numbers, remainders)
  1. Initialize x = 1.
  2. Loop indefinitely:
     isSolution = true
     For each i from 0 to length-1:
       If x mod numbers[i] != remainders[i]:
         isSolution = false; break
     If isSolution: Return x
     Increment x.
\`\`\`

### Complexity Derivation
- **Time Complexity: O(k * P)**, where \`k\` is the number of congruences and \`P\` is the product of all moduli. The answer can be large, and for each number checked, we perform \`k\` operations.
- **Space Complexity: O(1)**. Uses a fixed amount of space.
`
    }]
  },
    {
    id: 'doors-problem',
    name: 'Toggle the Switch (Doors Problem)',
    category: 'Mathematical',
    description: 'Simulation problem where n doors are toggled in multiple passes. Only perfect squares remain open.',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    approaches: 1,
    code: [{
      approach: 'Simulation Approach',
      code: `public class DoorsProblem {
    public static void main(String[] args) {
        int n = 100;
        boolean[] doors = new boolean[n + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = i; j <= n; j += i) {
                doors[j] = !doors[j];
            }
        }
        System.out.println("Doors that remain open:");
        for (int i = 1; i <= n; i++) {
            if (doors[i]) {
                System.out.print(i + " ");
            }
        }
    }
}`,
      explanation: `
### Algorithm Explanation
This problem simulates toggling \`n\` doors in \`n\` passes. A door remains open if toggled an odd number of times. A door \`j\` is toggled in pass \`i\` if \`i\` is a divisor of \`j\`. Thus, a door remains open only if it has an odd number of divisors. Only perfect squares have an odd number of divisors.

### Pseudocode
\`\`\`
function toggleDoors(n)
  1. Create boolean array \`doors\` of size n+1, all false.
  2. For i from 1 to n:
     For j from i to n, stepping by i:
       doors[j] = not doors[j]
  3. Print indices i where doors[i] is true.
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n log n)**. The total operations are \`n/1 + n/2 + ... + n/n\`, which is the harmonic series \`n * H(n)\`, approximating to \`n * log(n)\`.
- **Space Complexity: O(n)**. Requires a boolean array of size \`n+1\`.
`
    }]
  },
  {
    id: 'alice-apple',
    name: 'Alice Apple Tree',
    category: 'Mathematical',
    description: 'Determines minimum apples to pick based on tree directions with varying red apple counts.',
    complexity: { time: 'O(1)', space: 'O(1)' },
    approaches: 1,
    code: [{
      approach: 'Greedy Conditional Logic',
      code: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int M = sc.nextInt(); // Red apples needed
        int K = sc.nextInt(); // Apples per tree
        int S = sc.nextInt(); // South trees (all apples are red)
        int W = sc.nextInt(); // West trees (at least 1 red apple)
        int E = sc.nextInt(); // East trees (at least 1 red apple)

        int redFromSouth = S * K;
        if (M <= redFromSouth) {
            System.out.println(0); // No need to pick from W or E
        } else {
            int needed = M - redFromSouth;
            if (needed <= W + E) {
                System.out.println(needed);
            } else {
                System.out.println(-1);
            }
        }
        sc.close();
    }
}`,
      explanation: `
### Algorithm Explanation
This is a straightforward problem solved with simple arithmetic and conditional logic. First, calculate the total guaranteed red apples from the South trees (\`S * K\`). If this is enough to satisfy the requirement \`M\`, no more apples are needed. Otherwise, calculate the remaining apples needed and check if this can be satisfied by picking one apple from each of the West and East trees.

### Pseudocode
\`\`\`
function aliceAppleTree(M, K, S, W, E)
  1. redFromSouth = S * K
  2. If M <= redFromSouth:
     Return 0
  3. Else:
     needed = M - redFromSouth
     If needed <= W + E:
       Return needed
     Else:
       Return -1
\`\`\`

### Complexity Derivation
- **Time Complexity: O(1)**. The solution involves a few arithmetic operations and comparisons, all of which take constant time.
- **Space Complexity: O(1)**. A fixed number of variables are used.
`
    }]
  },
  {
    id: 'binary-palindrome',
    name: 'Binary Palindrome Check',
    category: 'Bit Manipulation',
    description: 'Checks if the binary representation of a number is a palindrome.',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: String Conversion',
        code: `import java.util.Scanner;
class Main {
    public static boolean isBinaryPalindrome(int N) {
        String binaryString = Integer.toBinaryString(N);
        int i = 0, j = binaryString.length() - 1;
        while (i < j) {
            if (binaryString.charAt(i) != binaryString.charAt(j)) {
                return false;
            }
            i++;
            j--;
        }
        return true;
    }
}`,
        explanation: `
### Algorithm Explanation
This method converts the integer to its binary string representation. Then, it uses a two-pointer approach to check if the string is a palindrome. One pointer starts from the beginning and the other from the end, moving inwards and comparing characters.

### Pseudocode
\`\`\`
function isBinaryPalindromeString(N)
  1. binaryStr = convertToBase2String(N)
  2. left = 0, right = length(binaryStr) - 1
  3. While left < right:
     If binaryStr[left] != binaryStr[right]:
       Return false
     Increment left, decrement right
  4. Return true
\`\`\`

### Complexity Derivation
- **Time Complexity: O(log n)**. The number of bits in \`N\` is proportional to \`log n\`. Both converting to a string and checking the palindrome take time proportional to the number of bits.
- **Space Complexity: O(log n)**. Space is required to store the binary string, which has \`log n\` bits.
`
      },
      {
        approach: 'Approach 2: Bit Manipulation',
        code: `public class BinaryPalindromeBitwise {
    public static boolean isBinaryPalindrome(int n) {
        int rev = 0, orig = n;
        while (n > 0) {
            rev = (rev << 1) | (n & 1); // Shift rev left and add last bit of n
            n >>= 1; // Shift n right
        }
        return orig == rev;
    }
}`,
        explanation: `
### Algorithm Explanation
This is a more efficient, space-optimized approach. It constructs the reverse of the number's binary representation bit by bit. In each iteration, it takes the last bit of \`n\` (\`n & 1\`) and appends it to the reversed number \`rev\`. Finally, it compares the original number with the reversed-bit version.

### Pseudocode
\`\`\`
function isBinaryPalindromeBitwise(N)
  1. original = N, reversed = 0
  2. While N > 0:
     lastBit = N & 1
     reversed = (reversed << 1) | lastBit
     N = N >> 1
  3. Return original == reversed
\`\`\`

### Complexity Derivation
- **Time Complexity: O(log n)**. The loop runs once for each bit of the number \`n\`.
- **Space Complexity: O(1)**. It uses only a few variables, requiring constant extra space.
`
      }
    ]
  },
  {
    id: 'booth-algorithm',
    name: 'Booth\'s Multiplication Algorithm',
    category: 'Mathematical',
    description: 'Efficient algorithm for multiplication of signed binary numbers using shift and add operations.',
    complexity: { time: 'O(w)', space: 'O(1)' },
    approaches: 1,
    code: [
      {
        approach: 'Shift-Add Multiplication for Signed Integers',
        code: `public class ShiftAddMultiplication {
    public static int multiply(int a, int b) {
        int result = 0;
        // Make numbers positive and track original sign
        boolean isNegative = (a < 0) ^ (b < 0);
        a = Math.abs(a);
        b = Math.abs(b);

        while (b > 0) {
            if ((b & 1) == 1) { // if last bit of multiplier is 1
                result += a;    // add multiplicand to result
            }
            a <<= 1; // shift multiplicand left
            b >>= 1; // shift multiplier right
        }
        return isNegative ? -result : result;
    }
}`,
        explanation: `
### Algorithm Explanation
This code implements a simplified multiplication algorithm based on the shift-and-add principle, adapted for signed integers. It first determines the sign of the final product. It then works with the absolute values of the numbers. It repeatedly checks the last bit of the multiplier (\`b\`). If it's 1, the multiplicand (\`a\`) is added to the result. The multiplicand is then left-shifted (multiplied by 2) and the multiplier is right-shifted (divided by 2) in each step.

### Pseudocode
\`\`\`
function multiply(a, b)
  1. result = 0
  2. isNegative = (sign of a) XOR (sign of b)
  3. a = abs(a), b = abs(b)
  4. While b > 0:
     If last bit of b is 1:
       result = result + a
     a = a << 1
     b = b >> 1
  5. If isNegative: Return -result
  6. Else: Return result
\`\`\`

### Complexity Derivation
- **Time Complexity: O(w)** where \`w\` is the number of bits in the multiplier. The loop runs once for each bit.
- **Space Complexity: O(1)**. Uses a fixed number of variables.
`
      }
    ]
  },
  {
    id: 'euclid-algorithm',
    name: 'Euclid\'s Algorithm (GCD)',
    category: 'Number Theory',
    description: 'Finds the Greatest Common Divisor (GCD) of two numbers using repeated division.',
    complexity: { time: 'O(log min(a,b))', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Basic Euclidean Algorithm (Iterative)',
        code: `public class EuclideanAlgorithms {
    public static int gcd(int a, int b) {
        while (b != 0) {
            int temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }
}`,
        explanation: `
### Algorithm Explanation
Euclid's algorithm is based on the principle that \`gcd(a, b)\` is the same as \`gcd(b, a % b)\`. This iterative version repeatedly replaces the larger number with the remainder of the division until the smaller number becomes 0. The remaining non-zero number is the GCD.

### Pseudocode
\`\`\`
function gcd(a, b)
  while b != 0:
    temp = b
    b = a mod b
    a = temp
  return a
\`\`\`

### Complexity Derivation
- **Time Complexity: O(log(min(a, b)))**. The numbers decrease exponentially (related to the Fibonacci sequence), leading to a logarithmic number of steps.
- **Space Complexity: O(1)**. The iterative version uses constant extra space.
`
      },
      {
        approach: 'Extended Euclidean Algorithm',
        code: `public class ExtendedEuclidean {
    static class Result { int gcd, x, y; /* ... constructor ... */ }

    public static Result extendedGCD(int a, int b) {
        if (b == 0) {
            return new Result(a, 1, 0);
        }
        Result temp = extendedGCD(b, a % b);
        int x1 = temp.y;
        int y1 = temp.x - (a / b) * temp.y;
        return new Result(temp.gcd, x1, y1);
    }
}`,
        explanation: `
### Algorithm Explanation
This extends the basic algorithm to also find integer coefficients \`x\` and \`y\` such that \`ax + by = gcd(a, b)\`. This is useful in modular arithmetic, particularly for finding modular inverses. It works by using the results from the recursive calls to calculate the new coefficients at each step.

### Pseudocode
\`\`\`
function extendedGCD(a, b)
  1. If b == 0:
     Return (gcd=a, x=1, y=0)
  2. (gcd, x', y') = extendedGCD(b, a mod b)
  3. x = y'
  4. y = x' - floor(a/b) * y'
  5. Return (gcd, x, y)
\`\`\`

### Complexity Derivation
- **Time Complexity: O(log(min(a, b)))**. The number of recursive calls is the same as the number of steps in the basic algorithm.
- **Space Complexity: O(log(min(a, b)))**. Due to the recursion stack depth.
`
      }
    ]
  },
  {
    id: 'karatsuba',
    name: 'Karatsuba Multiplication',
    category: 'Mathematical',
    description: 'Fast multiplication algorithm using divide-and-conquer, reducing multiplications from 4 to 3.',
    complexity: { time: 'O(n^1.585)', space: 'O(log n)' },
    approaches: 1,
    code: [{
      approach: 'Recursive Divide and Conquer',
      code: `public class KaratsubaMultiplication {
    public static long karatsubaMultiply(long x, long y) {
        if (x < 10 || y < 10) return x * y;
        
        int n = Math.max(Long.toString(x).length(), Long.toString(y).length());
        int n2 = n / 2;
        
        long p = (long) Math.pow(10, n2);
        
        long a = x / p;
        long b = x % p;
        long c = y / p;
        long d = y % p;
        
        long ac = karatsubaMultiply(a, c);
        long bd = karatsubaMultiply(b, d);
        long ad_plus_bc = karatsubaMultiply(a + b, c + d) - ac - bd;
        
        return (ac * (long) Math.pow(10, 2 * n2)) + (ad_plus_bc * p) + bd;
    }
}`,
      explanation: `
### Algorithm Explanation
Karatsuba's algorithm is a fast multiplication method that uses a divide-and-conquer strategy. Instead of the standard four multiplications for two 2-part numbers (\`x = ap + b\`, \`y = cp + d\`), it cleverly computes the product using only three: \`ac\`, \`bd\`, and \`(a+b)(c+d)\`. This reduction from four to three recursive calls leads to a better time complexity than the classical O(n²) method.

### Pseudocode
\`\`\`
function karatsuba(x, y)
  1. If x or y is a single digit, return x * y.
  2. n = number of digits, n2 = n/2
  3. Split x into (a, b) and y into (c, d).
  4. p1 = karatsuba(a, c)
  5. p2 = karatsuba(b, d)
  6. p3 = karatsuba(a+b, c+d)
  7. ad_plus_bc = p3 - p1 - p2
  8. Return p1*(10^(2*n2)) + ad_plus_bc*(10^n2) + p2
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n^log₂3) ≈ O(n^1.585)**. The recurrence relation is T(n) = 3T(n/2) + O(n). Applying the Master Theorem gives this complexity, which is significantly better than O(n²).
- **Space Complexity: O(n)** or **O(log n)** depending on implementation details, primarily due to the recursion stack depth.
`
    }]
  },
  {
    id: 'longest-sequence-ones',
    name: 'Longest Sequence of 1s After Flipping a Bit',
    category: 'Bit Manipulation',
    description: 'Finds the longest sequence of 1s that can be obtained by flipping exactly one 0 to 1.',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Bit Manipulation',
        code: `public class LongestSequenceOfOnes {
    public static int longestSequence(int n) {
        if (~n == 0) return Integer.BYTES * 8; // all 1s
        int currentLen = 0, prevLen = 0, maxLen = 1;
        while (n != 0) {
            if ((n & 1) == 1) { // Current bit is 1
                currentLen++;
            } else { // Current bit is 0
                prevLen = currentLen;
                currentLen = 0;
            }
            maxLen = Math.max(maxLen, prevLen + currentLen + 1);
            n >>>= 1; // Unsigned right shift
        }
        return maxLen;
    }
}`,
        explanation: `
### Algorithm Explanation
This bit manipulation approach iterates through the bits of the number. It maintains two counters: \`currentLen\` for the current sequence of 1s, and \`prevLen\` for the sequence of 1s just before the last encountered 0. When a 0 is found, the two sequences can be merged (by flipping that 0), and the total length is \`prevLen + currentLen + 1\`. The maximum of these sums is tracked.

### Pseudocode
\`\`\`
function longestSequence(n)
  1. currentLen = 0, prevLen = 0, maxLen = 0
  2. While n > 0:
     If last bit of n is 1:
       increment currentLen
     Else (last bit is 0):
       prevLen = currentLen
       currentLen = 0
     maxLen = max(maxLen, prevLen + currentLen + 1)
     n = n >> 1
  3. Return maxLen
\`\`\`

### Complexity Derivation
- **Time Complexity: O(log n)** or O(w) where w is the number of bits. The loop runs once per bit.
- **Space Complexity: O(1)**. Uses a few constant-space variables.
`
      },
      {
        approach: 'Approach 2: String Split Method',
        code: `public class LongestSequenceString {
    public static int longestSequence(int n) {
        String bin = Integer.toBinaryString(n);
        String[] parts = bin.split("0");
        if (parts.length == 0) return 1; // Only 0s
        if (parts.length == 1) return parts[0].length(); // Only 1s
        
        int maxLen = 0;
        for (int i = 0; i < parts.length - 1; i++) {
            int len = parts[i].length() + parts[i + 1].length();
            maxLen = Math.max(maxLen, len);
        }
        return maxLen + 1;
    }
}`,
        explanation: `
### Algorithm Explanation
This method converts the number to its binary string representation and then splits the string by the character '0'. This results in an array of strings containing only '1's. The longest sequence after flipping one '0' will be the sum of the lengths of two adjacent segments of '1's, plus one (for the flipped '0').

### Pseudocode
\`\`\`
function longestSequenceString(n)
  1. binaryStr = convertToBase2String(n)
  2. segmentsOfOnes = binaryStr.split('0')
  3. maxLen = 0
  4. For i from 0 to length(segments)-2:
     len = length(segments[i]) + length(segments[i+1])
     maxLen = max(maxLen, len)
  5. Return maxLen + 1
\`\`\`

### Complexity Derivation
- **Time Complexity: O(log n)**. Dominated by converting the number to a string and splitting it.
- **Space Complexity: O(log n)**. The binary string and the array of segments require space proportional to the number of bits.
`
      }
    ]
  },
  {
    id: 'swap-nibbles',
    name: 'Swap Two Nibbles in a Byte',
    category: 'Bit Manipulation',
    description: 'Swaps the lower 4 bits with the upper 4 bits of a byte.',
    complexity: { time: 'O(1)', space: 'O(1)' },
    approaches: 1,
    code: [
      {
        approach: 'Single Expression Bit Manipulation',
        code: `public class SwapNibbles {
    public static int swapNibbles(int num) {
        // (num & 0x0F) isolates the lower nibble (last 4 bits)
        // (num & 0xF0) isolates the higher nibble (first 4 bits)
        // << 4 shifts the lower nibble to the high position
        // >> 4 shifts the higher nibble to the low position
        return ((num & 0x0F) << 4) | ((num & 0xF0) >> 4);
    }
}`,
        explanation: `
### Algorithm Explanation
A byte has 8 bits, which can be seen as two 4-bit parts called "nibbles". This algorithm swaps them using bitwise operations. It first isolates the lower nibble using a mask (\`& 0x0F\`) and shifts it left by 4 positions. Then, it isolates the higher nibble (\`& 0xF0\`) and shifts it right by 4. Finally, it combines the two shifted results with a bitwise OR (\`|\`).

### Pseudocode
\`\`\`
function swapNibbles(byte)
  1. lower_nibble = byte AND 0b00001111
  2. higher_nibble = byte AND 0b11110000
  3. shifted_lower = lower_nibble << 4
  4. shifted_higher = higher_nibble >> 4
  5. Return shifted_lower OR shifted_higher
\`\`\`

### Complexity Derivation
- **Time Complexity: O(1)**. It's a fixed sequence of bitwise operations.
- **Space Complexity: O(1)**. No extra space is needed that depends on the input.
`
      }
    ]
  },
  {
    id: 'block-swap',
    name: 'Block Swap Algorithm (Array Rotation)',
    category: 'Array Algorithms',
    description: 'Rotates array elements left or right by k positions using reversal algorithm.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Left Rotation - Reversal Method',
        code: `import java.util.Arrays;
public class ArrayRotation {
    public static void leftRotate(int[] arr, int k) {
        int n = arr.length;
        k = k % n;
        reverse(arr, 0, k - 1);      // Reverse the first k elements
        reverse(arr, k, n - 1);      // Reverse the rest
        reverse(arr, 0, n - 1);      // Reverse the entire array
    }
    private static void reverse(int[] arr, int start, int end) { /* ... */ }
}`,
        explanation: `
### Algorithm Explanation
To left-rotate an array by \`k\` positions, the array can be seen as two blocks: A (first \`k\` elements) and B (remaining \`n-k\` elements). The goal is to transform AB to BA. This is elegantly achieved by:
1. Reversing A to get A_rev. The array is now A_rev B.
2. Reversing B to get B_rev. The array is now A_rev B_rev.
3. Reversing the entire array (A_rev B_rev)_rev gives B A.

### Pseudocode
\`\`\`
function leftRotate(arr, k, n)
  1. reverse(arr, 0, k-1)
  2. reverse(arr, k, n-1)
  3. reverse(arr, 0, n-1)
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n)**. The three reverse operations touch each element a constant number of times. Total operations are proportional to k + (n-k) + n = 2n, which is O(n).
- **Space Complexity: O(1)**. The rotation is done in-place.
`
      },
      {
        approach: 'Right Rotation - Reversal Method',
        code: `import java.util.Arrays;
public class RightRotation {
    public static void rightRotate(int[] arr, int k) {
        int n = arr.length;
        k = k % n;
        reverse(arr, 0, n - 1);      // Reverse the entire array
        reverse(arr, 0, k - 1);      // Reverse the first k elements
        reverse(arr, k, n - 1);      // Reverse the rest
    }
    private static void reverse(int[] arr, int start, int end) { /* ... */ }
}`,
        explanation: `
### Algorithm Explanation
A right rotation by \`k\` is equivalent to a left rotation by \`n-k\`. A similar reversal logic applies. For a right rotation, the steps are:
1. Reverse the entire array.
2. Reverse the first \`k\` elements.
3. Reverse the remaining \`n-k\` elements.

### Pseudocode
\`\`\`
function rightRotate(arr, k, n)
  1. reverse(arr, 0, n-1)
  2. reverse(arr, 0, k-1)
  3. reverse(arr, k, n-1)
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n)**. Similar to left rotation, each element is moved a constant number of times.
- **Space Complexity: O(1)**. The rotation is done in-place.
`
      }
    ]
  },
  {
    id: 'maximum-product-subarray',
    name: 'Maximum Product Subarray',
    category: 'Array Algorithms',
    description: 'Finds the contiguous subarray with the largest product.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Brute Force',
        code: `class Main {
    static int maxProduct(int arr[]) {
        int maxProd = Integer.MIN_VALUE;
        for (int i = 0; i < arr.length; i++) {
            int currentProd = 1;
            for (int j = i; j < arr.length; j++) {
                currentProd *= arr[j];
                maxProd = Math.max(maxProd, currentProd);
            }
        }
        return maxProd;
    }
}`,
        explanation: `
### Algorithm Explanation
This straightforward method considers every possible contiguous subarray. It uses nested loops: the outer loop sets the starting point \`i\` of the subarray, and the inner loop extends the subarray to the end \`j\`, calculating the product along the way and updating the maximum product found so far.

### Pseudocode
\`\`\`
function maxProductBruteForce(arr)
  1. maxProd = -infinity
  2. For i from 0 to length(arr)-1:
     currentProd = 1
     For j from i to length(arr)-1:
       currentProd = currentProd * arr[j]
       maxProd = max(maxProd, currentProd)
  3. Return maxProd
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n²)**. The nested loops result in a quadratic number of operations.
- **Space Complexity: O(1)**. Only a few variables are used.
`
      },
      {
        approach: 'Approach 2: Dynamic Programming',
        code: `class Main {
    static int maxProduct(int[] arr) {
        if (arr.length == 0) return 0;
        int maxSoFar = arr[0];
        int minSoFar = arr[0];
        int result = maxSoFar;

        for (int i = 1; i < arr.length; i++) {
            int curr = arr[i];
            int tempMax = Math.max(curr, Math.max(maxSoFar * curr, minSoFar * curr));
            minSoFar = Math.min(curr, Math.min(maxSoFar * curr, minSoFar * curr));
            maxSoFar = tempMax;
            result = Math.max(maxSoFar, result);
        }
        return result;
    }
}`,
        explanation: `
### Algorithm Explanation
This efficient O(n) approach traverses the array once. At each position, it keeps track of the maximum product subarray ending at that position (\`maxSoFar\`) and the minimum product subarray ending there (\`minSoFar\`). The minimum is tracked because a negative number multiplied by the current minimum (a large negative) can become the new maximum.

### Pseudocode
\`\`\`
function maxProductDP(arr)
  1. maxSoFar = arr[0], minSoFar = arr[0], result = arr[0]
  2. For i from 1 to length(arr)-1:
     tempMax = max(arr[i], arr[i]*maxSoFar, arr[i]*minSoFar)
     minSoFar = min(arr[i], arr[i]*maxSoFar, arr[i]*minSoFar)
     maxSoFar = tempMax
     result = max(result, maxSoFar)
  3. Return result
\`\`\`

### Complexity Derivation
- **Time Complexity: O(n)**. The algorithm iterates through the array a single time.
- **Space Complexity: O(1)**. It uses a constant number of variables.
`
      }
    ]
  },
  {
    id: 'hourglass-sum',
    name: 'Maximum Sum of Hourglass in Matrix',
    category: 'Array Algorithms',
    description: 'Finds the maximum sum among all possible hourglass patterns in a 6x6 matrix.',
    complexity: { time: 'O(R*C)', space: 'O(1)' },
    approaches: 1,
    code: [{
      approach: 'Sliding Window Approach',
      code: `public class MaxHourglassSum {
    public static int maxHourglass(int[][] mat) {
        int maxSum = Integer.MIN_VALUE;
        // Iterate through all possible top-left corners of an hourglass
        for (int i = 0; i <= mat.length - 3; i++) {
            for (int j = 0; j <= mat[0].length - 3; j++) {
                int sum = mat[i][j] + mat[i][j+1] + mat[i][j+2]
                                    + mat[i+1][j+1]
                        + mat[i+2][j] + mat[i+2][j+1] + mat[i+2][j+2];
                maxSum = Math.max(maxSum, sum);
            }
        }
        return maxSum;
    }
}`,
      explanation: `
### Algorithm Explanation
An hourglass is a 3x3 subgrid with the top-middle and bottom-middle elements removed. This algorithm iterates through every possible top-left corner of a 3x3 grid within the larger matrix. For each position, it calculates the sum of the 7 elements that form the hourglass shape and updates a \`maxSum\` variable if the current sum is larger.

### Pseudocode
\`\`\`
function maxHourglass(matrix)
  1. maxSum = -infinity
  2. For row i from 0 to height-3:
     For col j from 0 to width-3:
       // Sum the 7 elements of the hourglass
       currentSum = matrix[i][j] + matrix[i][j+1] + matrix[i][j+2] +
                    matrix[i+1][j+1] +
                    matrix[i+2][j] + matrix[i+2][j+1] + matrix[i+2][j+2]
       maxSum = max(maxSum, currentSum)
  3. Return maxSum
\`\`\`

### Complexity Derivation
- **Time Complexity: O(R*C)** where R and C are the number of rows and columns. The nested loops traverse most of the matrix elements once.
- **Space Complexity: O(1)**. Only a few variables are used for the sums.
`
    }]
  },
  {
    id: 'maximum-equilibrium-sum',
    name: 'Maximum Equilibrium Sum',
    category: 'Array Algorithms',
    description: 'Finds the maximum sum at an equilibrium point where prefix sum equals suffix sum.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 3,
    code: [
      {
        approach: 'Approach 1: Nested Loops (Brute Force)',
        code: `class Main {
    public static int findMaxSum(int[] arr) {
        int res = Integer.MIN_VALUE;
        for (int i = 0; i < arr.length; i++) {
            int prefix_sum = 0;
            for (int j = 0; j <= i; j++) prefix_sum += arr[j];
            
            int suffix_sum = 0;
            for (int j = i; j < arr.length; j++) suffix_sum += arr[j];
            
            if (prefix_sum == suffix_sum)
                res = Math.max(res, prefix_sum);
        }
        return res;
    }
}`,
        explanation: `
### Algorithm Explanation
This brute-force method iterates through every possible index \`i\` in the array to check if it's an equilibrium point. For each \`i\`, it calculates the sum of all elements up to \`i\` (prefix sum) and the sum of all elements from \`i\` to the end (suffix sum). If they are equal, it updates the maximum result.

### Complexity Derivation
- **Time Complexity: O(n²)**. The outer loop runs \`n\` times, and the two inner loops for calculating sums also run up to \`n\` times.
- **Space Complexity: O(1)**. Uses constant extra space.
`
      },
      {
        approach: 'Approach 2: Using Prefix/Suffix Arrays',
        code: `public class Main {
    public static int findMaxSum(int[] arr) {
        int n = arr.length;
        int[] preSum = new int[n];
        preSum[0] = arr[0];
        for(int i=1; i<n; i++) preSum[i] = preSum[i-1] + arr[i];
        
        int[] suffSum = new int[n];
        suffSum[n-1] = arr[n-1];
        for(int i=n-2; i>=0; i--) suffSum[i] = suffSum[i+1] + arr[i];
        
        int res = Integer.MIN_VALUE;
        for(int i=0; i<n; i++){
            if(preSum[i] == suffSum[i])
                res = Math.max(res, preSum[i]);
        }
        return res;
    }
}`,
        explanation: `
### Algorithm Explanation
This approach optimizes by pre-calculating all prefix sums and all suffix sums in two separate arrays. It then iterates through the array one more time, checking for indices where \`preSum[i] == suffSum[i]\` in O(1) time.

### Complexity Derivation
- **Time Complexity: O(n)**. It takes three separate O(n) passes, which is O(n) overall.
- **Space Complexity: O(n)**. Two extra arrays of size \`n\` are required.
`
      },
      {
        approach: 'Approach 3: Single Pass with Total Sum (Optimal)',
        code: `public class Main {
    public static int maxEquilibriumSum(int[] arr) {
        int totalSum = 0;
        for (int num : arr) totalSum += num;
        
        int leftSum = 0;
        int maxSum = Integer.MIN_VALUE;
        for (int i = 0; i < arr.length; i++) {
            // At index i, rightSum is totalSum - leftSum - arr[i]
            // We check if leftSum == rightSum
            if (leftSum == totalSum - leftSum - arr[i]) {
                maxSum = Math.max(maxSum, leftSum);
            }
            leftSum += arr[i];
        }
        return maxSum;
    }
}`,
        explanation: `
### Algorithm Explanation
This is the most optimal approach. It first calculates the \`totalSum\` of the array. Then, it iterates through the array, maintaining a \`leftSum\`. For each index \`i\`, the right sum can be calculated in O(1) time as \`totalSum - leftSum - arr[i]\`. This allows checking for the equilibrium condition in a single pass.

### Complexity Derivation
- **Time Complexity: O(n)**. Two passes over the array (one for total sum, one for checking).
- **Space Complexity: O(1)**. Uses only a few extra variables.
`
      }
    ]
  },
  {
    id: 'leaders-in-array',
    name: 'Leaders in Array',
    category: 'Array Algorithms',
    description: 'Finds all elements that are greater than all elements to their right.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Brute Force',
        code: `import java.util.*;
public class LeadersBruteForce {
    public static void leaders(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            boolean isLeader = true;
            for (int j = i + 1; j < arr.length; j++) {
                if (arr[i] < arr[j]) {
                    isLeader = false;
                    break;
                }
            }
            if (isLeader) System.out.print(arr[i] + " ");
        }
    }
}`,
        explanation: `
### Algorithm Explanation
This method uses nested loops. For each element \`arr[i]\`, it iterates through all elements to its right (\`arr[j]\`). If it finds any element to the right that is greater than \`arr[i]\`, then \`arr[i]\` is not a leader. If the inner loop completes without finding such an element, \`arr[i]\` is a leader.

### Complexity Derivation
- **Time Complexity: O(n²)**. Due to the nested loops.
- **Space Complexity: O(1)**.
`
      },
      {
        approach: 'Approach 2: Right to Left Scan (Optimal)',
        code: `import java.util.*;
public class LeadersOptimal {
    public static void leaders(int[] arr) {
        int n = arr.length;
        int maxFromRight = arr[n - 1];
        System.out.print(maxFromRight + " "); // Rightmost is always a leader
        for (int i = n - 2; i >= 0; i--) {
            if (arr[i] >= maxFromRight) {
                maxFromRight = arr[i];
                System.out.print(maxFromRight + " ");
            }
        }
    }
}`,
        explanation: `
### Algorithm Explanation
This optimal approach scans the array from right to left. It maintains a variable \`maxFromRight\` which stores the maximum element seen so far. The rightmost element is always a leader. As it moves left, if the current element is greater than or equal to \`maxFromRight\`, it is also a leader, and \`maxFromRight\` is updated.

### Complexity Derivation
- **Time Complexity: O(n)**. A single pass through the array.
- **Space Complexity: O(1)**.
`
      }
    ]
  },
  {
    id: 'majority-element',
    name: 'Majority Element',
    category: 'Array Algorithms',
    description: 'Finds element that appears more than n/2 times in array.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 3,
    code: [
      {
        approach: 'Approach 1: Brute Force',
        code: `class Main{
    static int majorityElement(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            int count = 0;
            for (int j = 0; j < arr.length; j++) {
                if (arr[i] == arr[j]) count++;
            }
            if (count > arr.length / 2) return arr[i];
        }
        return -1;
    }
}`,
        explanation: `
### Algorithm Explanation
This approach uses nested loops to count the occurrences of every element. For each element, it iterates through the entire array to find its frequency. If the frequency is greater than n/2, that element is returned.

### Complexity Derivation
- **Time Complexity: O(n²)**.
- **Space Complexity: O(1)**.
`
      },
      {
        approach: 'Approach 2: Sorting',
        code: `import java.util.Arrays;
class Main{
    static int majorityElement(int[] arr) {
        Arrays.sort(arr);
        // If a majority element exists, it must be at the middle index
        return arr[arr.length/2];
    }
}`,
        explanation: `
### Algorithm Explanation
If an element appears more than n/2 times, after sorting the array, this element is guaranteed to occupy the middle index (\`n/2\`). This approach leverages this property by simply sorting the array and returning the middle element. (Note: This assumes a majority element always exists, as per some problem definitions).

### Complexity Derivation
- **Time Complexity: O(n log n)**. Dominated by the sorting step.
- **Space Complexity: O(1)** or O(log n) depending on the sort implementation.
`
      },
      {
        approach: 'Approach 3: Moore\'s Voting Algorithm (Optimal)',
        code: `class Main {
    static int majorityElement(int[] arr) {
        int count = 0;
        Integer candidate = null;
        for (int num : arr) {
            if (count == 0) {
                candidate = num;
            }
            count += (num == candidate) ? 1 : -1;
        }
        // Verification step (optional if majority element is guaranteed to exist)
        count = 0;
        for(int num : arr) if(num == candidate) count++;
        return count > arr.length / 2 ? candidate : -1;
    }
}`,
        explanation: `
### Algorithm Explanation
This is the most efficient method. It finds a candidate for the majority element in a single pass. It maintains a \`candidate\` and a \`count\`. It increments the count if the current element matches the candidate and decrements otherwise. If the count reaches zero, it picks a new candidate. The element that remains as the candidate at the end is the only possibility for the majority element. A second pass is needed to verify its frequency.

### Complexity Derivation
- **Time Complexity: O(n)**. One or two passes through the array.
- **Space Complexity: O(1)**.
`
      }
    ]
  },
  {
    id: 'lexicographic-palindrome',
    name: 'Lexicographically First Palindromic String',
    category: 'String Algorithms',
    description: 'Finds the lexicographically smallest palindrome that can be formed from given string.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 1,
    code: [
      {
        approach: 'Frequency Count and Build',
        code: `import java.util.*;
public class PalindromeOptimal {
    public static String smallestPalindrome(String s) {
        int[] freq = new int[26];
        for (char c : s.toCharArray()) freq[c - 'a']++;
        
        int oddCount = 0;
        char oddChar = 0;
        for (int i = 0; i < 26; i++) {
            if (freq[i] % 2 != 0) {
                oddCount++;
                oddChar = (char)(i + 'a');
            }
        }
        
        if (oddCount > 1) return "Not Possible";
        
        StringBuilder left = new StringBuilder();
        for (int i = 0; i < 26; i++) {
            for (int j = 0; j < freq[i] / 2; j++) {
                left.append((char)(i + 'a'));
            }
        }
        
        String right = new StringBuilder(left).reverse().toString();
        
        return (oddCount == 1) ? left.toString() + oddChar + right : left.toString() + right;
    }
}`,
        explanation: `
### Algorithm Explanation
To form the lexicographically smallest palindrome, the first half of the string should be as small as possible. This is achieved by arranging its characters in alphabetical order. The algorithm counts the frequency of each character. A palindrome can only be formed if at most one character has an odd frequency. The first half is constructed using half of each character's count, sorted alphabetically. The second half is the reverse of the first, with the single odd-frequency character in the middle if it exists.

### Complexity Derivation
- **Time Complexity: O(n)** where n is the length of the string. This includes counting frequencies and building the result string.
- **Space Complexity: O(1)** or O(k) where k is the size of the character set (26 for lowercase English letters). The frequency array and StringBuilders have a size independent of \`n\`.
`
      }
    ]
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'Sorting',
    description: 'Divide-and-conquer sorting algorithm using partitioning around a pivot.',
    complexity: { time: 'O(n log n) avg, O(n²) worst', space: 'O(log n)' },
    approaches: 1,
    code: [{
      approach: 'Standard Lomuto Partition',
      code: `import java.util.Arrays;
public class QuickSortExample {
    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1; // index of smaller element
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                // swap arr[i] and arr[j]
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        // place pivot at the correct position
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        return i + 1;
    }
    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }
}`,
      explanation: `
### Algorithm Explanation
Quick Sort is a divide-and-conquer algorithm. It picks a 'pivot' element and partitions the array around it, placing the pivot at its correct sorted position. All smaller elements are moved to the left of the pivot, and all greater elements to the right. This process is then applied recursively to the sub-arrays on the left and right of the pivot.

### Complexity Derivation
- **Time Complexity: O(n log n) on average, O(n²) in the worst case.** The worst case occurs when the pivot selection consistently results in highly unbalanced partitions (e.g., on an already sorted array). The average case involves balanced partitions, leading to a recurrence of T(n) = 2T(n/2) + O(n).
- **Space Complexity: O(log n)**. This is the space used by the recursion stack. In the worst case, it can be O(n).
`
    }]
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'Sorting',
    description: 'Simple sorting algorithm that repeatedly finds the minimum element and places it at the beginning.',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    approaches: 1,
    code: [{
      approach: 'In-place Selection',
      code: `import java.util.Arrays;
public class SelectionSort {
    public static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIndex = i;
            // Find the minimum element in unsorted part
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }
            // Swap the found minimum with the first element of unsorted part
            int temp = arr[minIndex];
            arr[minIndex] = arr[i];
            arr[i] = temp;
        }
    }
}`,
      explanation: `
### Algorithm Explanation
Selection sort works by repeatedly finding the minimum element from the unsorted part of the array and putting it at the beginning of the sorted part. The array is conceptually divided into two parts: a sorted subarray that grows from the left, and an unsorted subarray that shrinks from the left.

### Complexity Derivation
- **Time Complexity: O(n²)**. There are two nested loops. The outer loop runs \`n-1\` times, and the inner loop runs \`n-i\` times, resulting in a quadratic number of comparisons regardless of the initial order of elements.
- **Space Complexity: O(1)**. It's an in-place sorting algorithm.
`
    }]
  },
  {
    id: 'weighted-substring',
    name: 'Weighted Substring',
    category: 'String Algorithms',
    description: 'Counts unique substrings where sum of character weights does not exceed K.',
    complexity: { time: 'O(n²)', space: 'O(n²)' },
    approaches: 1,
    code: [{
      approach: 'Brute Force with HashSet',
      code: `import java.util.*;
public class UniqueSubstringWeight {
    public static int countUniqueSubstrings(String P, String Q, int K) {
        int[] weights = new int[26];
        for (int i = 0; i < 26; i++) weights[i] = Q.charAt(i) - '0';
        
        Set<String> uniqueSubs = new HashSet<>();
        for (int i = 0; i < P.length(); i++) {
            int sum = 0;
            StringBuilder sb = new StringBuilder();
            for (int j = i; j < P.length(); j++) {
                char c = P.charAt(j);
                sum += weights[c - 'a'];
                if (sum > K) break;
                sb.append(c);
                uniqueSubs.add(sb.toString());
            }
        }
        return uniqueSubs.size();
    }
}`,
      explanation: `
### Algorithm Explanation
This algorithm generates every possible substring of the input string \`P\`. For each substring, it calculates a "weight" by summing up the values of its characters based on a mapping string \`Q\`. If a substring's total weight is less than or equal to a given limit \`K\`, it is added to a HashSet to ensure only unique substrings are counted.

### Complexity Derivation
- **Time Complexity: O(n²)**. The nested loops generate all O(n²) substrings. String operations inside the loop also contribute, but the overall complexity remains quadratic.
- **Space Complexity: O(n²)**. In the worst case, all O(n²) substrings could be unique and stored in the HashSet.
`
    }]
  },
  {
    id: 'move-hyphen',
    name: 'Move Hyphen to Beginning',
    category: 'String Algorithms',
    description: 'Moves all hyphens in a string to the beginning while preserving order of other characters.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    approaches: 1,
    code: [{
      approach: 'Two-Pass StringBuilder',
      code: `public class MoveHyphens {
    public static String moveHyphensToFront(String s) {
        StringBuilder nonHyphens = new StringBuilder();
        int hyphenCount = 0;
        for (char c : s.toCharArray()) {
            if (c == '-') {
                hyphenCount++;
            } else {
                nonHyphens.append(c);
            }
        }
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < hyphenCount; i++) {
            result.append('-');
        }
        result.append(nonHyphens);
        return result.toString();
    }
}`,
      explanation: `
### Algorithm Explanation
This algorithm performs the task in a single pass through the input string. It maintains a count of hyphens and simultaneously builds a new string containing all non-hyphen characters in their original relative order. After the pass, it constructs the final string by first appending the counted number of hyphens and then appending the string of non-hyphen characters.

### Complexity Derivation
- **Time Complexity: O(n)**. It iterates through the string once to count and collect characters, and then again to build the final string.
- **Space Complexity: O(n)**. A StringBuilder is used to store the non-hyphen characters, which can be up to length \`n\`.
`
    }]
  },
  {
    id: 'manacher-algorithm',
    name: 'Manacher\'s Algorithm',
    category: 'String Algorithms',
    description: 'Finds the longest palindromic substring in linear time.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    approaches: 1,
    code: [
      {
        approach: 'Center Expansion with Optimization',
        code: `public class ManacherAlgorithm {
    private static String preprocess(String s) {
        StringBuilder sb = new StringBuilder("^#");
        for (char c : s.toCharArray()) {
            sb.append(c).append('#');
        }
        sb.append('$');
        return sb.toString();
    }
    public static String longestPalindromicSubstring(String s) {
        String T = preprocess(s);
        int n = T.length();
        int[] P = new int[n]; // Palindrome radius array
        int C = 0, R = 0; // Center and Right boundary
        for (int i = 1; i < n - 1; i++) {
            int mirror = 2 * C - i; // mirror = C - (i - C)
            if (i < R) P[i] = Math.min(R - i, P[mirror]);
            
            while (T.charAt(i + 1 + P[i]) == T.charAt(i - 1 - P[i])) P[i]++;
            
            if (i + P[i] > R) {
                C = i;
                R = i + P[i];
            }
        }
        int maxLen = 0, centerIndex = 0;
        for (int i = 1; i < n - 1; i++) {
            if (P[i] > maxLen) {
                maxLen = P[i];
                centerIndex = i;
            }
        }
        int start = (centerIndex - maxLen) / 2;
        return s.substring(start, start + maxLen);
    }
}`,
        explanation: `
### Algorithm Explanation
Manacher's algorithm achieves linear time by cleverly avoiding redundant comparisons. It first preprocesses the string (e.g., "aba" -> "^#a#b#a#$") to handle even and odd length palindromes uniformly. It then iterates through the string, maintaining a "center" (\`C\`) and "right boundary" (\`R\`) of the rightmost-reaching palindrome found so far. For each new position \`i\`, it uses the symmetry of palindromes to intelligently initialize its palindrome radius, often skipping many character comparisons.

### Complexity Derivation
- **Time Complexity: O(n)**. Although there's a nested while loop, the right boundary \`R\` only ever moves forward. The total number of character comparisons in the while loop across the entire algorithm is bounded by \`n\`, leading to an amortized linear time complexity.
- **Space Complexity: O(n)**. The preprocessed string and the palindrome radius array (\`P\`) both require space proportional to the input string length.
`
      }
    ]
  },
  {
    id: 'sorted-permutation',
    name: 'Sorted Unique Permutation',
    category: 'Backtracking',
    description: 'Generates all unique permutations of a string in lexicographical order.',
    complexity: { time: 'O(n * n!)', space: 'O(n)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Backtracking with Skip Duplicates',
        code: `import java.util.*;
public class DistinctPermutations {
    private static void backtrack(char[] chars, boolean[] used, StringBuilder sb, List<String> result) {
        if (sb.length() == chars.length) {
            result.add(sb.toString());
            return;
        }
        for (int i = 0; i < chars.length; i++) {
            // Skip used characters OR skip duplicates
            if (used[i] || (i > 0 && chars[i] == chars[i-1] && !used[i-1])) continue;
            
            used[i] = true;
            sb.append(chars[i]);
            backtrack(chars, used, sb, result);
            sb.deleteCharAt(sb.length() - 1);
            used[i] = false;
        }
    }
}`,
        explanation: `
### Algorithm Explanation
This recursive backtracking approach builds permutations character by character. To handle duplicates and ensure lexicographical order, the input character array is first sorted. During backtracking, a character is skipped if it's the same as the previous one and the previous one hasn't been used in this path, preventing duplicate permutations.

### Complexity Derivation
- **Time Complexity: O(n * n!)**. There are \`n!\` permutations. For each permutation, it takes O(n) time to construct the string.
- **Space Complexity: O(n)**. For the recursion stack depth and the helper arrays (\`used\`).
`
      },
      {
        approach: 'Approach 2: Next Permutation Method',
        code: `import java.util.*;
public class DistinctPermutationsIterative {
    private static boolean nextPermutation(char[] arr) {
        // Find the first decreasing element from the right
        int i = arr.length - 2;
        while (i >= 0 && arr[i] >= arr[i + 1]) i--;
        if (i < 0) return false; // Last permutation
        
        // Find element just larger than arr[i]
        int j = arr.length - 1;
        while (arr[j] <= arr[i]) j--;
        
        // Swap and reverse the suffix
        // ... swap logic ...
        return true;
    }
}`,
        explanation: `
### Algorithm Explanation
This iterative approach first sorts the string to get the lexicographically smallest permutation. It then repeatedly calls a \`nextPermutation\` function to generate the next lexicographically greater permutation until all permutations have been generated. The \`nextPermutation\` algorithm itself works in O(n) time.

### Complexity Derivation
- **Time Complexity: O(n * n!)**. There are \`n!\` permutations, and generating each next one takes O(n) time.
- **Space Complexity: O(n)**. The character array requires O(n) space.
`
      }
    ]
  },
  {
    id: 'maneuvering-cave',
    name: 'Maneuvering in Cave (Grid Paths)',
    category: 'Dynamic Programming',
    description: 'Counts unique paths from top-left to bottom-right in a grid, moving only right or down.',
    complexity: { time: 'O(m*n)', space: 'O(n)' },
    approaches: 3,
    code: [
      {
        approach: 'Approach 1: Recursive',
        code: `public class ManeuveringInCave {
    public static int countPathsRecursive(int m, int n) {
        if (m == 1 || n == 1) return 1;
        return countPathsRecursive(m - 1, n) + countPathsRecursive(m, n - 1);
    }
}`,
        explanation: `
### Algorithm Explanation
This is a classic recursive solution. The number of paths to reach cell \`(m, n)\` is the sum of paths to reach the cell above it \`(m-1, n)\` and the cell to its left \`(m, n-1)\`. The base case is that there is only one way to reach any cell in the first row or first column.

### Complexity Derivation
- **Time Complexity: O(2^(m+n))**. This approach has overlapping subproblems, leading to an exponential time complexity.
- **Space Complexity: O(m+n)**. Due to the maximum depth of the recursion stack.
`
      },
      {
        approach: 'Approach 2: Dynamic Programming (2D Array)',
        code: `public class ManeuveringInCave {
    public static int countPathsDP(int m, int n) {
        int[][] dp = new int[m][n];
        for (int i = 0; i < m; i++) dp[i][0] = 1;
        for (int j = 0; j < n; j++) dp[0][j] = 1;
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
            }
        }
        return dp[m - 1][n - 1];
    }
}`,
        explanation: `
### Algorithm Explanation
This DP approach uses a 2D array to store the number of paths to each cell, avoiding recomputation. Each cell \`dp[i][j]\` is filled with the value \`dp[i-1][j] + dp[i][j-1]\`.

### Complexity Derivation
- **Time Complexity: O(m*n)**. Each cell of the DP table is computed once.
- **Space Complexity: O(m*n)**. For the 2D DP table.
`
      },
      {
        approach: 'Approach 3: Space Optimized DP (1D Array)',
        code: `public class ManeuveringInCave {
    public static int countPathsDPOptimized(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[j] = dp[j] + dp[j - 1]; // dp[j] is top, dp[j-1] is left
            }
        }
        return dp[n - 1];
    }
}`,
        explanation: `
### Algorithm Explanation
This approach optimizes the space complexity by realizing that to compute the current row, we only need the values from the previous row. A single 1D array can be used to represent the current row being calculated, where \`dp[j]\` stores the value from the cell above, and \`dp[j-1]\` stores the value from the cell to the left in the *current* row.

### Complexity Derivation
- **Time Complexity: O(m*n)**. Same as the 2D DP approach.
- **Space Complexity: O(n)**. Uses a 1D array of size equal to the number of columns.
`
      }
    ]
  },
  {
    id: 'combinations',
    name: 'Combinations (nCr)',
    category: 'Mathematical',
    description: 'Counts or generates all k-sized combinations from n elements.',
    complexity: { time: 'O(k)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Recursive Counting',
        code: `public class CountCombinations {
    static int combinationCount(int n, int r) {
        if (r == 0 || r == n) return 1;
        if (r > n / 2) r = n - r; // Use C(n,k) = C(n, n-k)
        
        // Recursive relation: C(n,k) = C(n-1, k-1) + C(n-1, k)
        return combinationCount(n - 1, r - 1) + combinationCount(n - 1, r);
    }
}`,
        explanation: `
### Algorithm Explanation
This recursive approach is based on Pascal's identity: the number of ways to choose \`r\` items from \`n\` is the sum of choosing \`r-1\` from \`n-1\` (if we include a specific item) and choosing \`r\` from \`n-1\` (if we exclude it). This leads to many overlapping subproblems.

### Complexity Derivation
- **Time Complexity: O(2^n)**. Highly inefficient due to recomputing the same values.
- **Space Complexity: O(n)**. Due to recursion depth.
`
      },
      {
        approach: 'Approach 2: Mathematical Formula',
        code: `public class CountCombinationsFormula {
    static long nCr(int n, int r) {
        if (r > n / 2) r = n - r; // C(n,k) = C(n, n-k)
        long res = 1;
        for (int i = 1; i <= r; i++) {
            res = res * (n - i + 1) / i;
        }
        return res;
    }
}`,
        explanation: `
### Algorithm Explanation
This approach directly calculates the combination formula C(n, r) = n! / (r! * (n-r)!). To avoid large intermediate numbers and potential overflow from calculating factorials directly, it uses the multiplicative formula: C(n, r) = (n * (n-1) * ... * (n-r+1)) / r!. The code computes this iteratively.

### Complexity Derivation
- **Time Complexity: O(r)** or O(k). The loop runs \`r\` times.
- **Space Complexity: O(1)**.
`
      }
    ]
  },
  {
    id: 'josephus-problem',
    name: 'Josephus Problem',
    category: 'Mathematical',
    description: 'Finds the safe position in a circle where every k-th person is eliminated.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Recursive',
        code: `public class JosephusRecursive {
    // Returns the 1-based safe position
    static int josephus(int n, int k) {
        if (n == 1) return 1;
        // The position in the (n-1) circle, converted to n-circle position
        return (josephus(n - 1, k) + k - 1) % n + 1;
    }
}`,
        explanation: `
### Algorithm Explanation
This solution uses a recurrence relation. The problem of \`n\` people can be solved by first solving it for \`n-1\` people. The safe position in the smaller circle is found recursively, and then it's adjusted by shifting \`k\` positions to account for the person who was eliminated in the current step.

### Complexity Derivation
- **Time Complexity: O(n)**. There are \`n\` recursive calls.
- **Space Complexity: O(n)**. Due to the recursion stack depth.
`
      },
      {
        approach: 'Approach 2: Iterative (Optimal)',
        code: `public class JosephusIterative {
    // Returns the 1-based safe position
    static int josephus(int n, int k) {
        int result = 0; // 0-based index
        for (int i = 2; i <= n; i++) {
            result = (result + k) % i;
        }
        return result + 1; // Convert to 1-based
    }
}`,
        explanation: `
### Algorithm Explanation
This is the space-optimized version of the recursive solution. It iteratively applies the same recurrence relation, starting from a circle of 2 people and building up to \`n\` people. It calculates the safe position for a circle of size \`i\` based on the safe position for size \`i-1\`.

### Complexity Derivation
- **Time Complexity: O(n)**. The loop runs \`n-1\` times.
- **Space Complexity: O(1)**.
`
      }
    ]
  },
  {
    id: 'rat-in-maze',
    name: 'Rat in Maze',
    category: 'Backtracking',
    description: 'Finds all paths for a rat to reach from (0,0) to (n-1,n-1) in a maze.',
    complexity: { time: 'O(3^(n²))', space: 'O(n²)' },
    approaches: 1,
    code: [{
      approach: 'Backtracking',
      code: `import java.util.ArrayList;
public class Main {
    private static void findPath(int r, int c, int[][] maze, String path, ArrayList<String> res) {
        int n = maze.length;
        if (r < 0 || c < 0 || r >= n || c >= n || maze[r][c] == 0) return;

        if (r == n - 1 && c == n - 1) {
            res.add(path);
            return;
        }

        maze[r][c] = 0; // Mark as visited

        findPath(r + 1, c, maze, path + 'D', res); // Down
        findPath(r, c - 1, maze, path + 'L', res); // Left
        findPath(r, c + 1, maze, path + 'R', res); // Right
        findPath(r - 1, c, maze, path + 'U', res); // Up

        maze[r][c] = 1; // Unmark (backtrack)
    }
}`,
      explanation: `
### Algorithm Explanation
This is a classic backtracking problem. The algorithm explores paths recursively from the starting point. It tries to move in all possible directions (Down, Left, Right, Up). If a move is valid (within bounds and on a '1'), it makes the move and calls itself for the new cell. To avoid cycles, it marks the current cell as visited before recursing and unmarks it after returning (this is the "backtracking" step).

### Complexity Derivation
- **Time Complexity: O(3^(n²))**. In the worst case, from each cell, we can explore 3 new directions (excluding the one we came from). This leads to an exponential number of paths.
- **Space Complexity: O(n²)**. The maximum depth of the recursion can be \`n*n\` in the worst case (a path that visits every cell).
`
    }]
  },
  {
    id: 'n-queens',
    name: 'N-Queens Problem',
    category: 'Backtracking',
    description: 'Places N queens on an N×N chessboard such that no two queens attack each other.',
    complexity: { time: 'O(N!)', space: 'O(N²)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Board Matrix with Safety Check',
        code: `public class Main {
    static boolean isSafe(int[][] board, int row, int col, int N) {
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
    static void solve(int[][] board, int row, int N) {
        if (row == N) { /* Print solution */ return; }
        for (int col = 0; col < N; col++) {
            if (isSafe(board, row, col, N)) {
                board[row][col] = 1;
                solve(board, row + 1, N);
                board[row][col] = 0; // Backtrack
            }
        }
    }
}`,
        explanation: `
### Algorithm Explanation
This backtracking solution places queens row by row. For each row, it tries to place a queen in every column. Before placing, it calls an \`isSafe\` function to check if the new queen conflicts with any queens already placed in previous rows (checking the column and both diagonals). If safe, it places the queen and recursively calls itself for the next row. If the recursive call fails, it backtracks by removing the queen.

### Complexity Derivation
- **Time Complexity: O(N!)**. There are N choices for the first row, N-1 for the second, and so on, but pruning from the safety checks makes it closer to N!.
- **Space Complexity: O(N²)**. For the board matrix and the recursion stack.
`
      },
      {
        approach: 'Approach 2: Optimized with Hashing/Boolean Arrays',
        code: `public class Main {
    static void solve(int row, boolean[] cols, boolean[] d1, boolean[] d2, int N) {
        if (row == N) { /* Print solution */ return; }
        for (int col = 0; col < N; col++) {
            // Check if the column and diagonals are free
            if (!cols[col] && !d1[row - col + N - 1] && !d2[row + col]) {
                cols[col] = d1[row - col + N - 1] = d2[row + col] = true;
                solve(row + 1, cols, d1, d2, N);
                cols[col] = d1[row - col + N - 1] = d2[row + col] = false; // Backtrack
            }
        }
    }
}`,
        explanation: `
### Algorithm Explanation
This is a more optimized backtracking solution. Instead of the O(n) \`isSafe\` check, it uses boolean arrays to check for conflicts in O(1) time. One array tracks occupied columns. Two other arrays track the main and anti-diagonals. The key is mapping the \`(row, col)\` coordinates to indices in the diagonal arrays (\`row+col\` for one, \`row-col\` for the other).

### Complexity Derivation
- **Time Complexity: O(N!)**. The number of recursive calls is the same, but each call is faster due to the O(1) safety check.
- **Space Complexity: O(N)**. The boolean arrays for columns and diagonals require O(N) space.
`
      }
    ]
  }
];

