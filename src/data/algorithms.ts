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
      explanation: 'Creates a boolean array and marks non-primes. Starts with assuming all numbers are prime, then marks multiples of each prime as composite.'
    }]
  },
  {
    id: 'segmented-sieve',
    name: 'Segmented Sieve',
    category: 'Sieve Algorithms',
    description: 'Efficient algorithm for finding primes in a range [L, R] by using primes up to √R.',
    complexity: { time: 'O(√n log log n)', space: 'O(√n + (R-L))' },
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
    public static void main(String[] args) {
        int L = 10, R = 50;
        segmentedSieve(L, R);
    }
}`,
        explanation: 'First finds all primes up to √R, then uses these to mark composites in the range [L, R].'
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
        int count=0;
        for(int p=2;p<=n;p++){
            if(prime[p]){
                count++;
            }
        }
        int[] res=new int[count];
        int index=0;
        for(int p=l;p<=n;p++){
            if(prime[p]){
                res[index++]=p;
            }
        }
        for(int i=0;i<count;i++){
            if(res[i]==0)
                break;
            System.out.print(res[i] + " ");
        }
    }
}`,
        explanation: 'Simpler approach that computes all primes up to n, then filters results in range [l, n].'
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
        approach: 'Approach 1: Using GCD',
        code: `class Main {
    static int gcd(int a, int b) {
        if (a == 0)
            return b;
        return gcd(b % a, a);
    }
    static int fun(int n) {
        int result = 1;
        for (int i = 2; i < n; i++) {
            if (gcd(i, n) == 1)
                result++;
        }
        return result;
    }
    public static void main(String[] args) {
        int n = 11;
        System.out.println(fun(n));
    }
}`,
        explanation: 'Counts numbers coprime to n by checking GCD for each number from 2 to n-1.'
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
    public static void main(String[] args) {
        int n = 11;
        System.out.println(fun(n));
    }
}`,
        explanation: 'Uses formula φ(n) = n × ∏(1 - 1/p) for all prime factors p of n.'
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
        map.put('0', '0');
        map.put('1', '1');
        map.put('6', '9');
        map.put('8', '8');
        map.put('9', '6');
        int left = 0, right = num.length() - 1;
        while (left <= right) {
            if (!map.containsKey(num.charAt(left)) ||
                map.get(num.charAt(left)) != num.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
    public static void main(String[] args) {
        String num = "86198";
        System.out.println(isStrobogrammatic(num));
    }
}`,
        explanation: 'Uses a map to store valid rotations and checks characters from both ends.'
      },
      {
        approach: 'Approach 2: Using Lists',
        code: `import java.util.ArrayList;
import java.util.List;
public class Main {
    public static boolean isStrobogrammatic(String num) {
        List<Character> validDigits = new ArrayList<>(List.of('0', '1', '6', '8', '9'));
        List<Character> reverseMap = new ArrayList<>(List.of('0', '1', '9', '8', '6'));
        int left = 0, right = num.length() - 1;
        while (left <= right) {
            char leftChar = num.charAt(left);
            char rightChar = num.charAt(right);
            if (!validDigits.contains(leftChar)) {
                return false;
            }
            int index = validDigits.indexOf(leftChar);
            if (rightChar != reverseMap.get(index)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
    public static void main(String[] args) {
        System.out.println(isStrobogrammatic("8118"));
    }
}`,
        explanation: 'Uses parallel lists for valid digits and their rotated versions.'
      }
    ]
  },
  {
    id: 'chinese-remainder',
    name: 'Chinese Remainder Theorem',
    category: 'Number Theory',
    description: 'Finds smallest x that satisfies a system of modular congruences: x ≡ rem[i] (mod num[i]).',
    complexity: { time: 'O(n × max(num))', space: 'O(1)' },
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
                if (x%num[j] != rem[j])
                    break;
            if (j == k)
                return x;
            x++;
        }
    }
    public static void main(String args[]) {
        int num[] = {3, 4, 5};
        int rem[] = {2, 3, 1};
        int k = num.length;
        System.out.println("x is " + findMinX(num, rem, k));
    }
}`,
      explanation: 'Tries consecutive integers until finding one that satisfies all congruences.'
    }]
  },
  {
    id: 'doors-problem',
    name: 'Toggle the Switch (Doors Problem)',
    category: 'Mathematical',
    description: 'Simulation problem where n doors are toggled in multiple passes. Only perfect squares remain open.',
    complexity: { time: 'O(n²)', space: 'O(n)' },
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
      explanation: 'Each door is toggled by its divisors. Doors with odd number of divisors (perfect squares) remain open.'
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
      approach: 'Greedy Approach',
      code: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int M = sc.nextInt();
        int K = sc.nextInt();
        int N = sc.nextInt();
        int S = sc.nextInt();
        int W = sc.nextInt();
        int E = sc.nextInt();
        int redFromSouth = S * K;
        if (M <= redFromSouth) {
            System.out.println(M);
        } else if (M <= redFromSouth + W + E) {
            System.out.println(M);
        } else {
            System.out.println(-1);
        }
        sc.close();
    }
}`,
      explanation: 'Calculates total available red apples from south, west, and east directions, returns M if available, else -1.'
    }]
  },
  {
    id: 'binary-palindrome',
    name: 'Binary Palindrome Check',
    category: 'Bit Manipulation',
    description: 'Checks if the binary representation of a number is a palindrome.',
    complexity: { time: 'O(log n)', space: 'O(log n)' },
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
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter the number: ");
        int number = scanner.nextInt();
        if (isBinaryPalindrome(number)) {
            System.out.println(number + " has a binary palindrome representation.");
        } else {
            System.out.println(number + " does not have a binary palindrome representation.");
        }
        scanner.close();
    }
}`,
        explanation: 'Converts number to binary string and checks if it reads same forwards and backwards.'
      },
      {
        approach: 'Approach 2: Bit Manipulation',
        code: `public class BinaryPalindromeBitwise {
    public static void main(String[] args) {
        int limit = 100;
        System.out.println("Binary Palindromes up to " + limit + ":");
        for (int i = 1; i <= limit; i++) {
            if (isBinaryPalindrome(i)) {
                System.out.println(i + " -> " + Integer.toBinaryString(i));
            }
        }
    }
    public static boolean isBinaryPalindrome(int n) {
        int rev = 0, orig = n;
        while (n > 0) {
            rev = (rev << 1) | (n & 1);
            n >>= 1;
        }
        return orig == rev;
    }
}`,
        explanation: 'Reverses bits using bit operations and compares with original.'
      }
    ]
  },
  {
    id: 'booth-algorithm',
    name: 'Booth\'s Multiplication Algorithm',
    category: 'Mathematical',
    description: 'Efficient algorithm for multiplication of signed binary numbers using shift and add operations.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Complete Booth\'s Algorithm',
        code: `import java.util.Scanner;
public class BoothsAlgorithm {
    public static int boothMultiply(int multiplicand, int multiplier, int nBits) {
        int A = 0;
        int Q = multiplier;
        int M = multiplicand;
        int Q_1 = 0;
        int count = nBits;
        while (count > 0) {
            int Q0 = Q & 1;
            if (Q0 == 1 && Q_1 == 0) {
                A = A - M;
            } else if (Q0 == 0 && Q_1 == 1) {
                A = A + M;
            }
            int combined = (A << (nBits + 1)) | (Q << 1) | Q_1;
            combined = arithmeticRightShift(combined, nBits + nBits + 1);
            A = combined >> (nBits + 1);
            Q = (combined >> 1) & ((1 << nBits) - 1);
            Q_1 = combined & 1;
            count--;
        }
        return (A << nBits) | Q;
    }
    public static int arithmeticRightShift(int value, int bits) {
        return value >> 1;
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter multiplicand: ");
        int multiplicand = sc.nextInt();
        System.out.print("Enter multiplier: ");
        int multiplier = sc.nextInt();
        int nBits = 5;
        int result = boothMultiply(multiplicand, multiplier, nBits);
        System.out.println("Result = " + result + " (Check: " + (multiplicand * multiplier) + ")");
        sc.close();
    }
}`,
        explanation: 'Uses arithmetic right shift and conditional add/subtract based on bit pairs.'
      },
      {
        approach: 'Approach 2: Shift-Add Multiplication',
        code: `public class ShiftAddMultiplication {
    public static int multiply(int a, int b) {
        int result = 0;
        int negative = 0;
        if (a < 0) { a = -a; negative ^= 1; }
        if (b < 0) { b = -b; negative ^= 1; }
        while (b > 0) {
            if ((b & 1) == 1) {
                result += a;
            }
            a <<= 1;
            b >>= 1;
        }
        return negative == 1 ? -result : result;
    }
    public static void main(String[] args) {
        System.out.println(multiply(3, -4));
        System.out.println(multiply(-7, -6));
    }
}`,
        explanation: 'Simpler shift-add approach that handles negative numbers with XOR flag.'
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
        approach: 'Basic Euclidean Algorithm',
        code: `public class EuclideanAlgorithms {
    public static int gcd(int a, int b) {
        while (b != 0) {
            int temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }
    public static void main(String[] args) {
        int a = 56, b = 98;
        System.out.println("GCD of " + a + " and " + b + " = " + gcd(a, b));
    }
}`,
        explanation: 'Repeatedly replaces the larger number with the remainder until one number becomes 0.'
      },
      {
        approach: 'Extended Euclidean Algorithm',
        code: `public class ExtendedEuclidean {
    static class Result {
        int gcd, x, y;
        Result(int gcd, int x, int y) {
            this.gcd = gcd;
            this.x = x;
            this.y = y;
        }
    }
    public static Result extendedGCD(int a, int b) {
        if (b == 0) {
            return new Result(a, 1, 0);
        }
        Result temp = extendedGCD(b, a % b);
        int x1 = temp.y;
        int y1 = temp.x - (a / b) * temp.y;
        return new Result(temp.gcd, x1, y1);
    }
    public static void main(String[] args) {
        int a = 56, b = 98;
        Result res = extendedGCD(a, b);
        System.out.println("GCD = " + res.gcd);
        System.out.println("x = " + res.x + ", y = " + res.y);
        System.out.println("Verification: " + a + "*" + res.x + " + " + b + "*" + res.y + " = " + res.gcd);
    }
}`,
        explanation: 'Also finds coefficients x and y such that ax + by = gcd(a,b). Useful for modular arithmetic.'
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
        if (x < 10 || y < 10) {
            return x * y;
        }
        int length = Math.max(Long.toString(x).length(), Long.toString(y).length());
        int halfLength = length / 2;
        long max1 = x / (long) Math.pow(10, halfLength);
        long min1 = x % (long) Math.pow(10, halfLength);
        long max2 = y / (long) Math.pow(10, halfLength);
        long min2 = y % (long) Math.pow(10, halfLength);
        long ac = karatsubaMultiply(max1, max2);
        long bd = karatsubaMultiply(min1, min2);
        long ab_cd = karatsubaMultiply(max1 + min1, max2 + min2) - ac - bd;
        return (ac * (long) Math.pow(10, 2 * halfLength)) +
               (ab_cd * (long) Math.pow(10, halfLength)) + bd;
    }
    public static void main(String[] args) {
        long num1 = 1234;
        long num2 = 5678;
        long result = karatsubaMultiply(num1, num2);
        System.out.println("Product of " + num1 + " and " + num2 + " is " + result);
    }
}`,
      explanation: 'Splits numbers into halves, recursively computes 3 products instead of 4, then combines results.'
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
        if (~n == 0) return Integer.BYTES * 8;
        int currentLen = 0;
        int prevLen = 0;
        int maxLen = 1;
        while (n != 0) {
            if ((n & 1) == 1) {
                currentLen++;
            } else {
                prevLen = (n & 2) == 0 ? 0 : currentLen;
                currentLen = 0;
            }
            maxLen = Math.max(maxLen, prevLen + currentLen + 1);
            n >>= 1;
        }
        return maxLen;
    }
    public static void main(String[] args) {
        int num = 1775;
        System.out.println("Input: " + num);
        System.out.println("Binary: " + Integer.toBinaryString(num));
        System.out.println("Longest sequence of 1s after one flip: " + longestSequence(num));
    }
}`,
        explanation: 'Tracks current and previous lengths of 1s, updates max when encountering 0.'
      },
      {
        approach: 'Approach 2: String Split Method',
        code: `public class LongestSequenceString {
    public static int longestSequence(int n) {
        String bin = Integer.toBinaryString(n);
        String[] parts = bin.split("0");
        int maxLen = 0;
        for (int i = 0; i < parts.length; i++) {
            int left = parts[i].length();
            int right = (i + 1 < parts.length) ? parts[i + 1].length() : 0;
            maxLen = Math.max(maxLen, left + 1 + right);
        }
        return maxLen;
    }
    public static void main(String[] args) {
        int num = 1775;
        System.out.println("Longest sequence of 1s after one flip: " + longestSequence(num));
    }
}`,
        explanation: 'Splits binary string by zeros and checks adjacent segments.'
      }
    ]
  },
  {
    id: 'swap-nibbles',
    name: 'Swap Two Nibbles in a Byte',
    category: 'Bit Manipulation',
    description: 'Swaps the lower 4 bits with the upper 4 bits of a byte.',
    complexity: { time: 'O(1)', space: 'O(1)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Extract and Combine',
        code: `public class SwapNibbles {
    public static int swapNibbles(int num) {
        int lower = num & 0x0F;
        int higher = num & 0xF0;
        return (lower << 4) | (higher >> 4);
    }
    public static void main(String[] args) {
        int num = 92;
        int swapped = swapNibbles(num);
        System.out.println("Original number: " + num);
        System.out.println("Binary: " + String.format("%8s", Integer.toBinaryString(num)).replace(' ', '0'));
        System.out.println("After swapping nibbles: " + swapped);
        System.out.println("Binary: " + String.format("%8s", Integer.toBinaryString(swapped)).replace(' ', '0'));
    }
}`,
        explanation: 'Extracts lower and upper nibbles using masks, shifts them, and combines with OR.'
      },
      {
        approach: 'Approach 2: Single Expression',
        code: `public class SwapNibblesAlternative {
    public static int swapNibbles(int num) {
        return ((num & 0x0F) << 4) | ((num & 0xF0) >> 4);
    }
    public static void main(String[] args) {
        int num = 92;
        int swapped = swapNibbles(num);
        System.out.println("Original: " + num + " (" + String.format("%8s", Integer.toBinaryString(num)).replace(' ', '0') + ")");
        System.out.println("Swapped : " + swapped + " (" + String.format("%8s", Integer.toBinaryString(swapped)).replace(' ', '0') + ")");
    }
}`,
        explanation: 'Combines extraction, shift, and OR operations in a single expression.'
      }
    ]
  },
  {
    id: 'block-swap',
    name: 'Block Swap Algorithm (Array Rotation)',
    category: 'Array Algorithms',
    description: 'Rotates array elements left or right by k positions using reversal algorithm.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    approaches: 4,
    code: [
      {
        approach: 'Left Rotation - Reversal Method',
        code: `import java.util.Arrays;
public class ArrayRotation {
    public static void leftRotate(int[] arr, int k) {
        int n = arr.length;
        k = k % n;
        reverse(arr, 0, k - 1);
        reverse(arr, k, n - 1);
        reverse(arr, 0, n - 1);
    }
    private static void reverse(int[] arr, int start, int end) {
        while (start < end) {
            int temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;
            start++;
            end--;
        }
    }
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        int k = 2;
        System.out.println("Original: " + Arrays.toString(arr));
        leftRotate(arr, k);
        System.out.println("After left rotation by " + k + ": " + Arrays.toString(arr));
    }
}`,
        explanation: 'Reverse first k elements, then remaining n-k elements, then entire array.'
      },
      {
        approach: 'Right Rotation - Reversal Method',
        code: `import java.util.Arrays;
public class RightRotation {
    public static void rightRotate(int[] arr, int k) {
        int n = arr.length;
        k = k % n;
        reverse(arr, 0, n - 1);
        reverse(arr, 0, k - 1);
        reverse(arr, k, n - 1);
    }
    private static void reverse(int[] arr, int start, int end) {
        while (start < end) {
            int temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;
            start++;
            end--;
        }
    }
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        int k = 2;
        System.out.println("Original: " + Arrays.toString(arr));
        rightRotate(arr, k);
        System.out.println("After right rotation by " + k + ": " + Arrays.toString(arr));
    }
}`,
        explanation: 'Reverse entire array, then first k, then remaining elements.'
      },
      {
        approach: 'Left Rotation - Modulo Method',
        code: `import java.util.*;
class Main {
    static void LeftRotate(int arr[], int k) {
        int n = arr.length;
        k = k % n;
        for (int i = 0; i < n; i++) {
            System.out.print(arr[(i + k) % n] + " ");
        }
    }
    public static void main(String args[]) {
        Scanner sc = new Scanner(System.in);
        int size = sc.nextInt();
        int arr[] = new int[size];
        for (int i = 0; i < size; i++) {
            arr[i] = sc.nextInt();
        }
        int k = sc.nextInt();
        LeftRotate(arr, k);
    }
}`,
        explanation: 'Uses modulo arithmetic to access elements in rotated order without modifying array.'
      },
      {
        approach: 'Right Rotation - Conditional Method',
        code: `import java.util.*;
class Main {
    static void RightRotate(int arr[], int k) {
        int n = arr.length;
        for(int i = 0; i < n; i++) {
            if(i<k) {
                System.out.print(arr[n + i - k]+ " ");
            } else {
                System.out.print(arr[i - k]+ " ");
            }
        }
    }
    public static void main(String args[]) {
        Scanner sc= new Scanner(System.in);
        int size= sc.nextInt();
        int arr[]=new int[size];
        for(int i=0; i<size; i++) {
            arr[i]=sc.nextInt();
        }
        int k= sc.nextInt();
        RightRotate(arr, k);
    }
}`,
        explanation: 'Prints elements from end for first k positions, then from beginning.'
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
        int n = arr.length;
        int maxProd = arr[0];
        for (int i = 0; i < n; i++) {
            int mul = 1;
            for (int j = i; j < n; j++) {
                mul = mul * arr[j];
                maxProd = Math.max(maxProd, mul);
            }
        }
        return maxProd;
    }
    public static void main(String[] args) {
        int arr[] = { 2, 6, -3, -10, 0, 2 };
        System.out.println(maxProduct(arr));
    }
}`,
        explanation: 'Checks all possible subarrays, computes their product, tracks maximum.'
      },
      {
        approach: 'Approach 2: Dynamic Programming',
        code: `class Main {
    static int max(int a, int b, int c) {
        return Math.max(a, Math.max(b, c));
    }
    static int min(int a, int b, int c) {
        return Math.min(a, Math.min(b, c));
    }
    static int maxProduct(int[] arr) {
        int n = arr.length;
        int currMax = arr[0];
        int currMin = arr[0];
        int maxProd = arr[0];
        for (int i = 1; i < n; i++) {
            int temp = max(arr[i], arr[i] * currMax, arr[i] * currMin);
            currMin = min(arr[i], arr[i] * currMax, arr[i] * currMin);
            currMax = temp;
            maxProd = Math.max(maxProd, currMax);
        }
        return maxProd;
    }
    public static void main(String[] args) {
        int[] arr = { -2, 6, -3, -10, 0, 2 };
        System.out.println(maxProduct(arr));
    }
}`,
        explanation: 'Tracks both maximum and minimum products at each position to handle negative numbers.'
      }
    ]
  },
  {
    id: 'hourglass-sum',
    name: 'Maximum Sum of Hourglass in Matrix',
    category: 'Array Algorithms',
    description: 'Finds the maximum sum among all possible hourglass patterns in a 6x6 matrix.',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    approaches: 1,
    code: [{
      approach: 'Sliding Window Approach',
      code: `import java.util.Scanner;
public class MaxHourglassSum {
    public static int maxHourglass(int[][] mat) {
        int n = mat.length;
        int maxSum = Integer.MIN_VALUE;
        for (int i = 0; i <= n - 3; i++) {
            for (int j = 0; j <= n - 3; j++) {
                int sum = mat[i][j] + mat[i][j + 1] + mat[i][j + 2]
                        + mat[i + 1][j + 1]
                        + mat[i + 2][j] + mat[i + 2][j + 1] + mat[i + 2][j + 2];
                maxSum = Math.max(maxSum, sum);
            }
        }
        return maxSum;
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = 6;
        int[][] mat = new int[n][n];
        System.out.println("Enter 6x6 matrix elements:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                mat[i][j] = sc.nextInt();
            }
        }
        int result = maxHourglass(mat);
        System.out.println("Maximum Hourglass Sum = " + result);
    }
}`,
      explanation: 'Iterates through all possible 3x3 positions and computes hourglass sum (top 3 + middle center + bottom 3).'
    }]
  },
  {
    id: 'maximum-equilibrium-sum',
    name: 'Maximum Equilibrium Sum',
    category: 'Array Algorithms',
    description: 'Finds the maximum sum at an equilibrium point where prefix sum equals suffix sum.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    approaches: 3,
    code: [
      {
        approach: 'Approach 1: Nested Loops',
        code: `import java.util.*;
class Main {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int n=sc.nextInt();
        int[] arr=new int[n];
        for(int i=0;i<n;i++)
            arr[i]=sc.nextInt();
        System.out.println(findMaxSum(arr));
    }
    public static int findMaxSum(int[] arr) {
        int res = Integer.MIN_VALUE;
        int n = arr.length;
        for (int i = 0; i < n; i++) {
            int prefix_sum = arr[i];
            for (int j = 0; j < i; j++)
                prefix_sum += arr[j];
            int suffix_sum = arr[i];
            for (int j = n - 1; j > i; j--)
                suffix_sum += arr[j];
            if (prefix_sum == suffix_sum)
                res = Math.max(res, prefix_sum);
        }
        return res;
    }
}`,
        explanation: 'Computes prefix and suffix sum for each index, checks equality.'
      },
      {
        approach: 'Approach 2: Using Prefix Arrays',
        code: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int n=sc.nextInt();
        int[] arr=new int[n];
        for(int i=0;i<n;i++)
            arr[i]=sc.nextInt();
        System.out.println(findMaxSum(arr));
    }
    public static int findMaxSum(int[] arr) {
        int n = arr.length;
        int[] preSum = new int[n];
        int[] suffSum = new int[n];
        int res = Integer.MIN_VALUE;
        preSum[0]=arr[0];
        for(int i=1;i<n;i++)
            preSum[i]=preSum[i-1]+arr[i];
        suffSum[n-1]=arr[n-1];
        for(int i=n-2;i>=0;i--)
            suffSum[i]=suffSum[i+1]+arr[i];
        for(int i=0;i<n;i++){
            if(preSum[i]==suffSum[i])
                return preSum[i];
        }
        return -1;
    }
}`,
        explanation: 'Pre-computes prefix and suffix arrays, then checks for equilibrium.'
      },
      {
        approach: 'Approach 3: Single Pass with Total Sum',
        code: `public class Main {
    public static void main(String[] args) {
        int[] arr1 = {-1, 2, 3, 0, 3, 2, -1};
        int[] arr2 = {-2, 5, 3, 1, 2, 6, -4, 2};
        System.out.println(maxEquilibriumSum(arr1));
        System.out.println(maxEquilibriumSum(arr2));
    }
    public static int maxEquilibriumSum(int[] arr) {
        int totalSum = 0;
        for (int num : arr) {
            totalSum += num;
        }
        int leftSum = 0;
        int maxSum = Integer.MIN_VALUE;
        for (int i = 0; i < arr.length; i++) {
            totalSum = totalSum - arr[i];
            if (leftSum == totalSum) {
                maxSum = Math.max(maxSum, leftSum);
            }
            leftSum = leftSum + arr[i];
        }
        return (maxSum == Integer.MIN_VALUE) ? 0 : maxSum;
    }
}`,
        explanation: 'Uses total sum and tracks left sum in single pass. Right sum = total - left - current.'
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
        int n = arr.length;
        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            boolean isLeader = true;
            for (int j = i + 1; j < n; j++) {
                if (arr[i] < arr[j]) {
                    isLeader = false;
                    break;
                }
            }
            if (isLeader) result.add(arr[i]);
        }
        System.out.println("Leaders: " + result);
    }
    public static void main(String[] args) {
        int[] arr = {16, 17, 4, 3, 5, 2};
        leaders(arr);
    }
}`,
        explanation: 'For each element, checks if it is greater than all elements to its right.'
      },
      {
        approach: 'Approach 2: Right to Left Scan',
        code: `import java.util.*;
public class LeadersOptimal {
    public static void leaders(int[] arr) {
        int n = arr.length;
        List<Integer> result = new ArrayList<>();
        int maxFromRight = arr[n - 1];
        result.add(maxFromRight);
        for (int i = n - 2; i >= 0; i--) {
            if (arr[i] >= maxFromRight) {
                result.add(arr[i]);
                maxFromRight = arr[i];
            }
        }
        Collections.reverse(result);
        System.out.println("Leaders: " + result);
    }
    public static void main(String[] args) {
        int[] arr = {16, 17, 4, 3, 5, 2};
        leaders(arr);
    }
}`,
        explanation: 'Scans from right to left, maintains maximum seen so far. Element is leader if >= max.'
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
        int n = arr.length;
        for (int i = 0; i < n; i++) {
            int count = 0;
            for (int j = 0; j < n; j++) {
                if (arr[i] == arr[j]) {
                    count++;
                }
            }
            if (count > n / 2) {
                return arr[i];
            }
        }
        return -1;
    }
    public static void main(String[] args) {
        int[] arr = {2, 2, 2, 1, 3, 5, 2};
        System.out.println(majorityElement(arr));
    }
}`,
        explanation: 'For each element, counts its occurrences. Returns if count > n/2.'
      },
      {
        approach: 'Approach 2: Sorting',
        code: `import java.util.Arrays;
class Main{
    static int majorityElement(int[] arr) {
        int n = arr.length;
        Arrays.sort(arr);
        int candidate = arr[n/2];
        int count = 0;
        for (int num : arr) {
            if (num == candidate) {
                count++;
            }
        }
        if (count > n/2) {
            return candidate;
        }
        return -1;
    }
    public static void main(String[] args) {
        int[] arr = {1, 1, 2, 1, 3, 5, 1, 3};
        System.out.println(majorityElement(arr));
    }
}`,
        explanation: 'After sorting, the middle element must be the majority element if one exists.'
      },
      {
        approach: 'Approach 3: Hash Map',
        code: `import java.util.HashMap;
import java.util.Map;
class Main {
    static int majorityElement(int[] arr) {
        int n = arr.length;
        Map<Integer, Integer> countMap = new HashMap<>();
        for (int num : arr) {
            countMap.put(num, countMap.getOrDefault(num, 0) + 1);
            if (countMap.get(num) > n / 2) {
                return num;
            }
        }
        return -1;
    }
    public static void main(String[] args) {
        int[] arr = {1, 1, 2, 1, 3, 5, 1};
        System.out.println(majorityElement(arr));
    }
}`,
        explanation: 'Uses hash map to count frequencies. Returns element when count exceeds n/2.'
      }
    ]
  },
  {
    id: 'lexicographic-palindrome',
    name: 'Lexicographically First Palindromic String',
    category: 'String Algorithms',
    description: 'Finds the lexicographically smallest palindrome that can be formed from given string.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Generate All Permutations',
        code: `import java.util.*;
public class PalindromeBruteForce {
    static String smallestPalindrome = null;
    static boolean isPalindrome(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }
    static void permute(String s, String ans) {
        if (s.length() == 0) {
            if (isPalindrome(ans)) {
                if (smallestPalindrome == null || ans.compareTo(smallestPalindrome) < 0) {
                    smallestPalindrome = ans;
                }
            }
            return;
        }
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            String ros = s.substring(0, i) + s.substring(i + 1);
            permute(ros, ans + ch);
        }
    }
    public static void main(String[] args) {
        String s = "aabb";
        permute(s, "");
        if (smallestPalindrome == null)
            System.out.println("Not Possible");
        else
            System.out.println("Smallest Palindrome: " + smallestPalindrome);
    }
}`,
        explanation: 'Generates all permutations, checks which are palindromes, returns smallest.'
      },
      {
        approach: 'Approach 2: Frequency Count',
        code: `import java.util.*;
public class PalindromeOptimal {
    public static String smallestPalindrome(String s) {
        int[] freq = new int[26];
        for (char c : s.toCharArray()) {
            freq[c - 'a']++;
        }
        int oddCount = 0;
        char oddChar = 0;
        for (int i = 0; i < 26; i++) {
            if (freq[i] % 2 == 1) {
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
        StringBuilder right = new StringBuilder(left).reverse();
        if (oddCount == 1)
            return left.toString() + oddChar + right.toString();
        else
            return left.toString() + right.toString();
    }
    public static void main(String[] args) {
        String s = "aabb";
        System.out.println("Smallest Palindrome: " + smallestPalindrome(s));
        String s2 = "abc";
        System.out.println("Smallest Palindrome: " + smallestPalindrome(s2));
    }
}`,
        explanation: 'Counts frequencies, checks if at most one odd frequency exists, builds palindrome from sorted characters.'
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
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        return i + 1;
    }
    private static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }
    public static void main(String[] args) {
        int[] arr = {10, 7, 8, 9, 1, 5};
        System.out.println("Original array: " + Arrays.toString(arr));
        quickSort(arr, 0, arr.length - 1);
        System.out.println("Sorted array: " + Arrays.toString(arr));
    }
}`,
      explanation: 'Chooses last element as pivot, partitions array so smaller elements are left, larger right. Recursively sorts both parts.'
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
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }
            int temp = arr[minIndex];
            arr[minIndex] = arr[i];
            arr[i] = temp;
        }
    }
    public static void main(String[] args) {
        int[] arr = {64, 25, 12, 22, 11};
        System.out.println("Original array: " + Arrays.toString(arr));
        selectionSort(arr);
        System.out.println("Sorted array: " + Arrays.toString(arr));
    }
}`,
      explanation: 'For each position, finds minimum in unsorted portion and swaps it to current position.'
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
      approach: 'Sliding Window with HashSet',
      code: `import java.util.*;
public class UniqueSubstringWeight {
    private static int[] getWeights(String Q) {
        int[] weights = new int[26];
        for (int i = 0; i < 26; i++) {
            weights[i] = Q.charAt(i) - '0';
        }
        return weights;
    }
    public static int countUniqueSubstrings(String P, String Q, int K) {
        int n = P.length();
        int[] weights = getWeights(Q);
        Set<String> uniqueSubs = new HashSet<>();
        for (int i = 0; i < n; i++) {
            int sum = 0;
            StringBuilder sb = new StringBuilder();
            for (int j = i; j < n; j++) {
                char c = P.charAt(j);
                sum += weights[c - 'a'];
                if (sum > K) break;
                sb.append(c);
                uniqueSubs.add(sb.toString());
            }
        }
        return uniqueSubs.size();
    }
    public static void main(String[] args) {
        String P1 = "ababab";
        String Q1 = "12345678912345678912345678";
        int K1 = 5;
        System.out.println(countUniqueSubstrings(P1, Q1, K1));
        String P2 = "acbacbacaa";
        String Q2 = "12300045600078900012345000";
        int K2 = 2;
        System.out.println(countUniqueSubstrings(P2, Q2, K2));
    }
}`,
      explanation: 'Generates all substrings, calculates weight sum using character weights from Q, adds to set if sum ≤ K.'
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
        StringBuilder result = new StringBuilder();
        int hyphenCount = 0;
        for (int i = 0; i < s.length(); i++) {
            char currentChar = s.charAt(i);
            if (currentChar == '-') {
                hyphenCount++;
            } else {
                result.append(currentChar);
            }
        }
        StringBuilder finalResult = new StringBuilder();
        for (int i = 0; i < hyphenCount; i++) {
            finalResult.append('-');
        }
        finalResult.append(result);
        return finalResult.toString();
    }
    public static void main(String[] args) {
        String test1 = "hello-world-";
        String test2 = "I - love--Java";
        System.out.println("'" + test1 + "' becomes '" + moveHyphensToFront(test1) + "'");
        System.out.println("'" + test2 + "' becomes '" + moveHyphensToFront(test2) + "'");
    }
}`,
      explanation: 'First pass counts hyphens and collects non-hyphens. Second pass prepends all hyphens.'
    }]
  },
  {
    id: 'manacher-algorithm',
    name: 'Manacher\'s Algorithm',
    category: 'String Algorithms',
    description: 'Finds the longest palindromic substring in linear time using center expansion with preprocessing.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Manacher\'s with Preprocessing',
        code: `public class ManacherAlgorithm {
    private static String preprocess(String s) {
        StringBuilder sb = new StringBuilder();
        sb.append('^');
        for (int i = 0; i < s.length(); i++) {
            sb.append('#');
            sb.append(s.charAt(i));
        }
        sb.append("#$");
        return sb.toString();
    }
    public static String longestPalindromicSubstring(String s) {
        String T = preprocess(s);
        int n = T.length();
        int[] P = new int[n];
        int C = 0, R = 0;
        int maxLen = 0;
        int centerIndex = 0;
        for (int i = 1; i < n - 1; i++) {
            int mirror = 2 * C - i;
            if (i < R)
                P[i] = Math.min(R - i, P[mirror]);
            while (T.charAt(i + P[i] + 1) == T.charAt(i - P[i] - 1))
                P[i]++;
            if (i + P[i] > R) {
                C = i;
                R = i + P[i];
            }
            if (P[i] > maxLen) {
                maxLen = P[i];
                centerIndex = i;
            }
        }
        int start = (centerIndex - maxLen) / 2;
        return s.substring(start, start + maxLen);
    }
    public static void main(String[] args) {
        String s1 = "babad";
        System.out.println("Longest Palindrome: " + longestPalindromicSubstring(s1));
        String s2 = "cbbd";
        System.out.println("Longest Palindrome: " + longestPalindromicSubstring(s2));
    }
}`,
        explanation: 'Inserts # between characters to handle even/odd length uniformly. Uses symmetry to avoid redundant checks.'
      },
      {
        approach: 'Approach 2: Brute Force with Palindrome Check',
        code: `public class LongestPalindromeBruteForce {
    private static boolean isPalindrome(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            if (s.charAt(i) != s.charAt(j))
                return false;
            i++;
            j--;
        }
        return true;
    }
    public static String longestPalindromicSubstring(String s) {
        int n = s.length();
        String longest = "";
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j <= n; j++) {
                String sub = s.substring(i, j);
                if (isPalindrome(sub) && sub.length() > longest.length()) {
                    longest = sub;
                }
            }
        }
        return longest;
    }
    public static void main(String[] args) {
        String s1 = "babad";
        System.out.println("Longest Palindrome: " + longestPalindromicSubstring(s1));
        String s2 = "cbbd";
        System.out.println("Longest Palindrome: " + longestPalindromicSubstring(s2));
    }
}`,
        explanation: 'Checks all possible substrings for palindrome property, tracks longest found.'
      }
    ]
  },
  {
    id: 'sorted-permutation',
    name: 'Sorted Unique Permutation',
    category: 'Backtracking',
    description: 'Generates all unique permutations of a string in lexicographical order.',
    complexity: { time: 'O(n!)', space: 'O(n)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Backtracking with Skip Duplicates',
        code: `import java.util.*;
public class DistinctPermutations {
    public static List<String> permuteUnique(String s) {
        List<String> result = new ArrayList<>();
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        boolean[] used = new boolean[chars.length];
        StringBuilder sb = new StringBuilder();
        backtrack(chars, used, sb, result);
        return result;
    }
    private static void backtrack(char[] chars, boolean[] used, StringBuilder sb, List<String> result) {
        if (sb.length() == chars.length) {
            result.add(sb.toString());
            return;
        }
        for (int i = 0; i < chars.length; i++) {
            if (used[i]) continue;
            if (i > 0 && chars[i] == chars[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            sb.append(chars[i]);
            backtrack(chars, used, sb, result);
            sb.deleteCharAt(sb.length() - 1);
            used[i] = false;
        }
    }
    public static void main(String[] args) {
        String s1 = "ABC";
        System.out.println(permuteUnique(s1));
        String s2 = "XY";
        System.out.println(permuteUnique(s2));
        String s3 = "AAA";
        System.out.println(permuteUnique(s3));
    }
}`,
        explanation: 'Sorts characters first, uses backtracking with duplicate skipping to generate unique permutations.'
      },
      {
        approach: 'Approach 2: Next Permutation Method',
        code: `import java.util.*;
public class DistinctPermutationsIterative {
    private static boolean nextPermutation(char[] arr) {
        int i = arr.length - 2;
        while (i >= 0 && arr[i] >= arr[i + 1]) i--;
        if (i < 0) return false;
        int j = arr.length - 1;
        while (arr[j] <= arr[i]) j--;
        char temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        int left = i + 1, right = arr.length - 1;
        while (left < right) {
            temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
        return true;
    }
    public static List<String> permuteUnique(String s) {
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        List<String> result = new ArrayList<>();
        result.add(new String(chars));
        while (nextPermutation(chars)) {
            result.add(new String(chars));
        }
        return result;
    }
    public static void main(String[] args) {
        String s1 = "ABC";
        System.out.println(permuteUnique(s1));
        String s2 = "XY";
        System.out.println(permuteUnique(s2));
        String s3 = "AAA";
        System.out.println(permuteUnique(s3));
    }
}`,
        explanation: 'Iteratively generates next lexicographical permutation until reaching the last one.'
      }
    ]
  },
  {
    id: 'maneuvering-cave',
    name: 'Maneuvering in Cave (Grid Paths)',
    category: 'Dynamic Programming',
    description: 'Counts number of unique paths from top-left to bottom-right in a grid, moving only right or down.',
    complexity: { time: 'O(m×n)', space: 'O(m×n)' },
    approaches: 3,
    code: [
      {
        approach: 'Approach 1: Recursive',
        code: `import java.util.Arrays;
public class ManeuveringInCave {
    public static int countPathsRecursive(int m, int n) {
        if (m == 1 || n == 1)
            return 1;
        return countPathsRecursive(m - 1, n) + countPathsRecursive(m, n - 1);
    }
    public static void main(String[] args) {
        int m = 3, n = 3;
        System.out.println("Brute Force Recursive: " + countPathsRecursive(m, n));
    }
}`,
        explanation: 'Base case: 1 path for single row/column. Otherwise, sum paths from cell above and cell to left.'
      },
      {
        approach: 'Approach 2: Dynamic Programming 2D',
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
    public static void main(String[] args) {
        int m = 3, n = 3;
        System.out.println("Dynamic Programming: " + countPathsDP(m, n));
    }
}`,
        explanation: 'Builds 2D table where dp[i][j] = paths to reach cell (i,j). Fills row-by-row.'
      },
      {
        approach: 'Approach 3: Space Optimized DP',
        code: `public class ManeuveringInCave {
    public static int countPathsDPOptimized(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[j] = dp[j] + dp[j - 1];
            }
        }
        return dp[n - 1];
    }
    public static void main(String[] args) {
        int m = 3, n = 3;
        System.out.println("Space Optimized DP: " + countPathsDPOptimized(m, n));
    }
}`,
        explanation: 'Uses 1D array. For each cell, adds value from above (same index) and left (previous index).'
      }
    ]
  },
  {
    id: 'combinations',
    name: 'Combinations (nCr)',
    category: 'Mathematical',
    description: 'Counts or generates all k-sized combinations from n elements.',
    complexity: { time: 'O(nCk)', space: 'O(k)' },
    approaches: 2,
    code: [
      {
        approach: 'Approach 1: Recursive Count',
        code: `public class CountCombinations {
    static int combinationCount(int arr[], int r, int start, int index) {
        if (index == r) {
            return 1;
        }
        int count = 0;
        for (int i = start; i <= arr.length - (r - index); i++) {
            count += combinationCount(arr, r, i + 1, index + 1);
        }
        return count;
    }
    public static void main(String[] args) {
        int arr[] = {1, 2, 3, 4, 5};
        int r = 3;
        int total = combinationCount(arr, r, 0, 0);
        System.out.println("Number of combinations of size " + r + ": " + total);
    }
}`,
        explanation: 'Recursively generates combinations by choosing elements and moving to next position.'
      },
      {
        approach: 'Approach 2: Mathematical Formula',
        code: `public class CountCombinationsFormula {
    static long factorial(int n) {
        long fact = 1;
        for (int i = 2; i <= n; i++) fact *= i;
        return fact;
    }
    static long nCr(int n, int r) {
        return factorial(n) / (factorial(r) * factorial(n - r));
    }
    public static void main(String[] args) {
        int n = 5;
        int r = 3;
        System.out.println("Number of combinations of size " + r + ": " + nCr(n, r));
    }
}`,
        explanation: 'Uses formula C(n,r) = n! / (r! × (n-r)!) to directly compute count.'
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
    static int josephus(int n, int k) {
        if (n == 1)
            return 1;
        return (josephus(n - 1, k) + k - 1) % n + 1;
    }
    public static void main(String[] args) {
        int n = 7;
        int k = 3;
        System.out.println("The safe position is: " + josephus(n, k));
    }
}`,
        explanation: 'Recursively computes safe position for n-1 people, adjusts by k positions.'
      },
      {
        approach: 'Approach 2: Iterative',
        code: `public class JosephusIterative {
    static int josephus(int n, int k) {
        int result = 0;
        for (int i = 2; i <= n; i++) {
            result = (result + k) % i;
        }
        return result + 1;
    }
    public static void main(String[] args) {
        int n = 7, k = 3;
        System.out.println("The safe position is: " + josephus(n, k));
    }
}`,
        explanation: 'Iteratively builds solution from base case (n=1) up to n, using recurrence relation.'
      }
    ]
  },
  {
    id: 'rat-in-maze',
    name: 'Rat in Maze',
    category: 'Backtracking',
    description: 'Finds all paths for a rat to reach from (0,0) to (n-1,n-1) in a maze, moving Down/Left/Right/Up.',
    complexity: { time: 'O(4^(n²))', space: 'O(n²)' },
    approaches: 1,
    code: [{
      approach: 'Backtracking with Direction Arrays',
      code: `import java.util.ArrayList;
import java.util.Collections;
public class Main {
    static String dir = "DLRU";
    static int[] dr = {1, 0, 0, -1};
    static int[] dc = {0, -1, 1, 0};
    static boolean isValid(int r, int c, int n, int[][] maze) {
        return r >= 0 && c >= 0 && r < n && c < n && maze[r][c] == 1;
    }
    static void findPath(int r, int c, int[][] maze, StringBuilder path,
                        ArrayList<String> res) {
        int n = maze.length;
        if (r == n - 1 && c == n - 1) {
            res.add(path.toString());
            return;
        }
        maze[r][c] = 0;
        for (int i = 0; i < 4; i++) {
            int nr = r + dr[i], nc = c + dc[i];
            if (isValid(nr, nc, n, maze)) {
                path.append(dir.charAt(i));
                findPath(nr, nc, maze, path, res);
                path.deleteCharAt(path.length() - 1);
            }
        }
        maze[r][c] = 1;
    }
    static ArrayList<String> ratInMaze(int[][] maze) {
        ArrayList<String> result = new ArrayList<>();
        int n = maze.length;
        if (maze[0][0] == 1 && maze[n - 1][n - 1] == 1) {
            findPath(0, 0, maze, new StringBuilder(), result);
        }
        Collections.sort(result);
        return result;
    }
    public static void main(String[] args) {
        int[][] maze = {
            {1, 0, 0, 0},
            {1, 1, 0, 1},
            {1, 1, 0, 0},
            {0, 1, 1, 1}
        };
        ArrayList<String> paths = ratInMaze(maze);
        System.out.println("All possible paths:");
        for (String p : paths) {
            System.out.print(p + " ");
        }
    }
}`,
      explanation: 'Uses backtracking to explore all 4 directions. Marks visited cells, backtracks when stuck or destination reached.'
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
        code: `import java.util.*;
public class Main {
    static int N = 4;
    static boolean isSafe(int[][] board, int row, int col) {
        for (int i = 0; i < row; i++)
            if (board[i][col] == 1) return false;
        for (int i = row-1, j = col-1; i >= 0 && j >= 0; i--, j--)
            if (board[i][j] == 1) return false;
        for (int i = row-1, j = col+1; i >= 0 && j < N; i--, j++)
            if (board[i][j] == 1) return false;
        return true;
    }
    static void solve(int[][] board, int row, int[] cols) {
        if (row == N) {
            System.out.println(Arrays.toString(cols));
            return;
        }
        for (int col = 0; col < N; col++) {
            if (isSafe(board, row, col)) {
                board[row][col] = 1;
                cols[row] = col + 1;
                solve(board, row + 1, cols);
                board[row][col] = 0;
            }
        }
    }
    public static void main(String[] args) {
        int[][] board = new int[N][N];
        int[] cols = new int[N];
        solve(board, 0, cols);
    }
}`,
        explanation: 'Checks column and both diagonals for conflicts. Places queen if safe, recursively tries next row.'
      },
      {
        approach: 'Approach 2: Using Boolean Arrays for O(1) Conflict Check',
        code: `import java.util.*;
public class Main{
    static int N = 4;
    static boolean[] cols, d1, d2;
    static int[] board;
    static void solve(int row) {
        if (row == N) {
            int[] result = new int[N];
            for (int i = 0; i < N; i++) result[i] = board[i] + 1;
            System.out.println(Arrays.toString(result));
            return;
        }
        for (int col = 0; col < N; col++) {
            if (!cols[col] && !d1[row - col + N - 1] && !d2[row + col]) {
                board[row] = col;
                cols[col] = d1[row - col + N - 1] = d2[row + col] = true;
                solve(row + 1);
                cols[col] = d1[row - col + N - 1] = d2[row + col] = false;
            }
        }
    }
    public static void main(String[] args) {
        cols = new boolean[N];
        d1 = new boolean[2 * N - 1];
        d2 = new boolean[2 * N - 1];
        board = new int[N];
        solve(0);
    }
}`,
        explanation: 'Uses boolean arrays to track occupied columns and diagonals for O(1) conflict detection.'
      }
    ]
  }
];
