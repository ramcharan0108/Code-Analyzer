/* ============================================================================
   CodeX Analyzer — Static Time Complexity Engine & UI Controller
   Pure Vanilla JavaScript (no frameworks, no external APIs)
   ============================================================================ */

'use strict';

// ============================================================================
// 1. Sample Programs (All 6 core examples + 2 bonus, across all 5 languages)
// ============================================================================

const SAMPLE_PROGRAMS = {
  constant: {
    label: 'Constant Time Example',
    javascript: `function getFirstElementSum(arr) {
  // Direct array access and arithmetic take constant time
  if (arr.length === 0) {
    return 0;
  }
  const first = arr[0];
  const last = arr[arr.length - 1];
  return first + last;
}`,
    python: `def get_first_element_sum(arr):
    # Direct array access and arithmetic take constant time
    if len(arr) == 0:
        return 0
    first = arr[0]
    last = arr[-1]
    return first + last`,
    java: `public class Example {
    public static int getFirstElementSum(int[] arr) {
        // Direct array access and arithmetic take constant time
        if (arr.length == 0) {
            return 0;
        }
        int first = arr[0];
        int last = arr[arr.length - 1];
        return first + last;
    }
}`,
    c: `#include <stdio.h>

int getFirstElementSum(int arr[], int n) {
    // Direct array access and arithmetic take constant time
    if (n == 0) {
        return 0;
    }
    int first = arr[0];
    int last = arr[n - 1];
    return first + last;
}`,
    cpp: `#include <vector>
using namespace std;

int getFirstElementSum(const vector<int>& arr) {
    // Direct array access and arithmetic take constant time
    if (arr.empty()) {
        return 0;
    }
    int first = arr[0];
    int last = arr[arr.size() - 1];
    return first + last;
}`
  },

  linear: {
    label: 'Linear Search',
    javascript: `function linearSearch(arr, target) {
  // Inspect each element once until the target is found
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}`,
    python: `def linear_search(arr, target):
    # Inspect each element once until the target is found
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`,
    java: `public class Search {
    public static int linearSearch(int[] arr, int target) {
        // Inspect each element once until the target is found
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i;
            }
        }
        return -1;
    }
}`,
    c: `#include <stdio.h>

int linearSearch(int arr[], int n, int target) {
    // Inspect each element once until the target is found
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`,
    cpp: `#include <vector>
using namespace std;

int linearSearch(const vector<int>& arr, int target) {
    // Inspect each element once until the target is found
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`
  },

  binary: {
    label: 'Binary Search',
    javascript: `function binarySearch(arr, target) {
  // Divide the search interval in half on each iteration
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}`,
    python: `def binary_search(arr, target):
    # Divide the search interval in half on each iteration
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
    java: `public class Search {
    public static int binarySearch(int[] arr, int target) {
        // Divide the search interval in half on each iteration
        int left = 0;
        int right = arr.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) {
                return mid;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }
}`,
    c: `#include <stdio.h>

int binarySearch(int arr[], int n, int target) {
    // Divide the search interval in half on each iteration
    int left = 0;
    int right = n - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}`,
    cpp: `#include <vector>
using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    // Divide the search interval in half on each iteration
    int left = 0;
    int right = arr.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}`
  },

  bubble: {
    label: 'Bubble Sort',
    javascript: `function bubbleSort(arr) {
  const n = arr.length;
  // Repeatedly swap adjacent elements that are out of order
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`,
    python: `def bubble_sort(arr):
    n = len(arr)
    # Repeatedly swap adjacent elements that are out of order
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
    java: `public class Sort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        // Repeatedly swap adjacent elements that are out of order
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }
}`,
    c: `#include <stdio.h>

void bubbleSort(int arr[], int n) {
    // Repeatedly swap adjacent elements that are out of order
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`,
    cpp: `#include <vector>
#include <utility>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    // Repeatedly swap adjacent elements that are out of order
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`
  },

  nested: {
    label: 'Nested Loop Example',
    javascript: `function printAllPairs(arr) {
  const pairs = [];
  // Two nested loops generate every pair (i, j)
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      pairs.push([arr[i], arr[j]]);
    }
  }
  return pairs;
}`,
    python: `def print_all_pairs(arr):
    pairs = []
    # Two nested loops generate every pair (i, j)
    for i in range(len(arr)):
        for j in range(len(arr)):
            pairs.append((arr[i], arr[j]))
    return pairs`,
    java: `public class Pairs {
    public static void printAllPairs(int[] arr) {
        // Two nested loops generate every pair (i, j)
        for (int i = 0; i < arr.length; i++) {
            for (int j = 0; j < arr.length; j++) {
                System.out.println(arr[i] + ", " + arr[j]);
            }
        }
    }
}`,
    c: `#include <stdio.h>

void printAllPairs(int arr[], int n) {
    // Two nested loops generate every pair (i, j)
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            printf("(%d, %d)\\n", arr[i], arr[j]);
        }
    }
}`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void printAllPairs(const vector<int>& arr) {
    // Two nested loops generate every pair (i, j)
    for (int i = 0; i < arr.size(); i++) {
        for (int j = 0; j < arr.size(); j++) {
            cout << arr[i] << ", " << arr[j] << endl;
        }
    }
}`
  },

  fibonacci: {
    label: 'Fibonacci Recursion',
    javascript: `function fibonacci(n) {
  // Base case stops recursion
  if (n <= 1) {
    return n;
  }
  // Two recursive calls double the work at each level
  return fibonacci(n - 1) + fibonacci(n - 2);
}`,
    python: `def fibonacci(n):
    # Base case stops recursion
    if n <= 1:
        return n
    # Two recursive calls double the work at each level
    return fibonacci(n - 1) + fibonacci(n - 2)`,
    java: `public class Fibonacci {
    public static int fibonacci(int n) {
        // Base case stops recursion
        if (n <= 1) {
            return n;
        }
        // Two recursive calls double the work at each level
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}`,
    c: `#include <stdio.h>

int fibonacci(int n) {
    // Base case stops recursion
    if (n <= 1) {
        return n;
    }
    // Two recursive calls double the work at each level
    return fibonacci(n - 1) + fibonacci(n - 2);
}`,
    cpp: `#include <iostream>
using namespace std;

int fibonacci(int n) {
    // Base case stops recursion
    if (n <= 1) {
        return n;
    }
    // Two recursive calls double the work at each level
    return fibonacci(n - 1) + fibonacci(n - 2);
}`
  },

  cubic: {
    label: 'Triple Nested Loop',
    javascript: `function multiplyMatrices(a, b, n) {
  const result = [];
  // Three nested loops compute each cell of the n x n product
  for (let i = 0; i < n; i++) {
    result[i] = [];
    for (let j = 0; j < n; j++) {
      let sum = 0;
      for (let k = 0; k < n; k++) {
        sum += a[i][k] * b[k][j];
      }
      result[i][j] = sum;
    }
  }
  return result;
}`,
    python: `def multiply_matrices(a, b, n):
    result = [[0] * n for _ in range(n)]
    # Three nested loops compute each cell of the n x n product
    for i in range(n):
        for j in range(n):
            total = 0
            for k in range(n):
                total += a[i][k] * b[k][j]
            result[i][j] = total
    return result`,
    java: `public class Matrix {
    public static int[][] multiply(int[][] a, int[][] b, int n) {
        int[][] result = new int[n][n];
        // Three nested loops compute each cell of the n x n product
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                int sum = 0;
                for (int k = 0; k < n; k++) {
                    sum += a[i][k] * b[k][j];
                }
                result[i][j] = sum;
            }
        }
        return result;
    }
}`,
    c: `#include <stdio.h>

void multiply(int n, int a[n][n], int b[n][n], int res[n][n]) {
    // Three nested loops compute each cell of the n x n product
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            int sum = 0;
            for (int k = 0; k < n; k++) {
                sum += a[i][k] * b[k][j];
            }
            res[i][j] = sum;
        }
    }
}`,
    cpp: `#include <vector>
using namespace std;

vector<vector<int>> multiply(const vector<vector<int>>& a,
                             const vector<vector<int>>& b, int n) {
    vector<vector<int>> res(n, vector<int>(n, 0));
    // Three nested loops compute each cell of the n x n product
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            for (int k = 0; k < n; k++) {
                res[i][j] += a[i][k] * b[k][j];
            }
        }
    }
    return res;
}`
  },

  nlogn: {
    label: 'Merge Sort',
    javascript: `function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}`,
    python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] < right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
    java: `public class MergeSort {
    public static void mergeSort(int[] arr, int left, int right) {
        if (left >= right) return;
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }

    private static void merge(int[] arr, int left, int mid, int right) {
        int i = left, j = mid + 1;
        while (i <= mid && j <= right) {
            if (arr[i] <= arr[j]) {
                i++;
            } else {
                j++;
            }
        }
    }
}`,
    c: `#include <stdio.h>

void merge(int arr[], int left, int mid, int right) {
    int i = left, j = mid + 1;
    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) i++;
        else j++;
    }
}

void mergeSort(int arr[], int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}`,
    cpp: `#include <vector>
using namespace std;

void merge(vector<int>& arr, int left, int mid, int right) {
    int i = left, j = mid + 1;
    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) i++;
        else j++;
    }
}

void mergeSort(vector<int>& arr, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}`
  }
};

const LANGUAGE_LABELS = {
  javascript: 'JavaScript',
  python: 'Python',
  java: 'Java',
  c: 'C',
  cpp: 'C++'
};

// ============================================================================
// 2. Complexity Term Algebra
// ============================================================================

function makeTerm(opts = {}) {
  return {
    factorial: Boolean(opts.factorial),
    exp2: opts.exp2 || 0,
    nPow: opts.nPow || 0,
    logPow: opts.logPow || 0,
    sqrtPow: opts.sqrtPow || 0
  };
}

function multiplyTerms(a, b) {
  if (a.factorial || b.factorial) {
    return makeTerm({ factorial: true });
  }
  const totalSqrt = a.sqrtPow + b.sqrtPow;
  const extraN = Math.floor(totalSqrt / 2);
  return makeTerm({
    exp2: a.exp2 + b.exp2,
    nPow: a.nPow + b.nPow + extraN,
    logPow: a.logPow + b.logPow,
    sqrtPow: totalSqrt % 2
  });
}

function compareTerms(a, b) {
  if (a.factorial !== b.factorial) return a.factorial ? 1 : -1;
  if (a.exp2 !== b.exp2) return a.exp2 - b.exp2;
  const aN = a.nPow + a.sqrtPow * 0.5;
  const bN = b.nPow + b.sqrtPow * 0.5;
  if (aN !== bN) return aN - bN;
  if (a.logPow !== b.logPow) return a.logPow - b.logPow;
  return 0;
}

function maxTerm(a, b) {
  return compareTerms(a, b) >= 0 ? a : b;
}

function toSuperscript(num) {
  const map = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return String(num).split('').map((c) => map[c] || c).join('');
}

function formatTerm(t) {
  if (t.factorial) return 'O(n!)';
  if (t.exp2 > 0) {
    const base = t.exp2 === 1 ? '2ⁿ' : `${Math.pow(2, t.exp2)}ⁿ`;
    return `O(${base})`;
  }
  const parts = [];
  if (t.nPow === 1) parts.push('n');
  else if (t.nPow > 1) parts.push(`n${toSuperscript(t.nPow)}`);

  if (t.sqrtPow === 1) parts.push('√n');

  if (t.logPow === 1) parts.push('log n');
  else if (t.logPow > 1) parts.push(`log${toSuperscript(t.logPow)} n`);

  if (parts.length === 0) return 'O(1)';
  return `O(${parts.join(' ')})`;
}

function getComplexityCategory(bigO) {
  const categories = {
    'O(1)': 'Constant Time',
    'O(log n)': 'Logarithmic Time',
    'O(log² n)': 'Polylogarithmic Time',
    'O(√n)': 'Square Root Time',
    'O(n)': 'Linear Time',
    'O(n √n)': 'Sub-Quadratic Time',
    'O(n log n)': 'Linearithmic Time',
    'O(n²)': 'Quadratic Time',
    'O(n² log n)': 'Quadratic-Log Time',
    'O(n³)': 'Cubic Time',
    'O(2ⁿ)': 'Exponential Time',
    'O(n!)': 'Factorial Time'
  };
  if (categories[bigO]) return categories[bigO];
  if (bigO.startsWith('O(n')) return 'Polynomial Time';
  if (bigO.includes('ⁿ')) return 'Exponential Time';
  return 'Estimated Time';
}

function getGraphKey(term) {
  if (term.factorial || term.exp2 > 0) return 'O(2ⁿ)';
  if (term.nPow >= 3) return 'O(n³)';
  if (term.nPow === 2) return 'O(n²)';
  if (term.nPow === 1 && term.logPow >= 1) return 'O(n log n)';
  if (term.nPow === 1 || term.sqrtPow === 1) return 'O(n)';
  if (term.logPow >= 1) return 'O(log n)';
  return 'O(1)';
}

// ============================================================================
// 3. Lexical Sanitizer (preserves exact line numbers!)
// ============================================================================

function stripCommentsAndStrings(code, language) {
  const isPython = language === 'python';
  const len = code.length;
  let out = '';
  let i = 0;

  while (i < len) {
    const ch = code[i];
    const next = code[i + 1];

    // Python comments
    if (isPython && ch === '#') {
      while (i < len && code[i] !== '\n') {
        out += ' ';
        i++;
      }
      continue;
    }

    // Python triple-quoted strings / docstrings
    if (isPython && (code.slice(i, i + 3) === '"""' || code.slice(i, i + 3) === "'''")) {
      const quote = code.slice(i, i + 3);
      out += '   ';
      i += 3;
      while (i < len && code.slice(i, i + 3) !== quote) {
        out += code[i] === '\n' ? '\n' : ' ';
        i++;
      }
      if (i < len) {
        out += '   ';
        i += 3;
      }
      continue;
    }

    // C-family single-line comment
    if (!isPython && ch === '/' && next === '/') {
      while (i < len && code[i] !== '\n') {
        out += ' ';
        i++;
      }
      continue;
    }

    // C-family multi-line comment
    if (!isPython && ch === '/' && next === '*') {
      out += '  ';
      i += 2;
      while (i < len && !(code[i] === '*' && code[i + 1] === '/')) {
        out += code[i] === '\n' ? '\n' : ' ';
        i++;
      }
      if (i < len) {
        out += '  ';
        i += 2;
      }
      continue;
    }

    // C/C++ preprocessor lines
    if ((language === 'c' || language === 'cpp') && ch === '#') {
      const lineStart = i === 0 || code[i - 1] === '\n';
      if (lineStart) {
        while (i < len && code[i] !== '\n') {
          out += ' ';
          i++;
        }
        continue;
      }
    }

    // String / char / template literals
    if (ch === '"' || ch === "'" || (!isPython && language === 'javascript' && ch === '`')) {
      const quote = ch;
      out += quote;
      i++;
      while (i < len && code[i] !== quote) {
        if (code[i] === '\\' && i + 1 < len) {
          out += code[i + 1] === '\n' ? ' \n' : '  ';
          i += 2;
          continue;
        }
        out += code[i] === '\n' ? '\n' : ' ';
        i++;
      }
      if (i < len) {
        out += quote;
        i++;
      }
      continue;
    }

    out += ch;
    i++;
  }

  return out;
}

function getLineNumber(text, index) {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i++) {
    if (text[i] === '\n') line++;
  }
  return line;
}

function findMatchingDelimiter(code, openIdx, openChar, closeChar) {
  let depth = 0;
  for (let i = openIdx; i < code.length; i++) {
    if (code[i] === openChar) depth++;
    else if (code[i] === closeChar) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function isIdentChar(ch) {
  return /[A-Za-z0-9_$]/.test(ch || '');
}

// ============================================================================
// 4. Loop Step & Pattern Classifier
// ============================================================================

function classifyLoopStep(kind, header, bodyWithoutChildLoops, language) {
  const h = header.trim();
  const b = bodyWithoutChildLoops;

  // 4a. Constant-bounded loops
  if (language === 'python') {
    const rangeMatch = h.match(/\brange\s*\(([^)]+)\)/);
    if (rangeMatch) {
      const args = rangeMatch[1].split(',').map((s) => s.trim()).filter(Boolean);
      const allNumeric = args.length > 0 && args.every((a) => /^-?\d+$/.test(a));
      if (allNumeric) {
        let count = 0;
        if (args.length === 1) count = Math.abs(parseInt(args[0], 10));
        else if (args.length === 2) count = Math.abs(parseInt(args[1], 10) - parseInt(args[0], 10));
        else if (args.length >= 3) {
          const step = parseInt(args[2], 10) || 1;
          count = Math.abs((parseInt(args[1], 10) - parseInt(args[0], 10)) / step);
        }
        if (count <= 100000) {
          return {
            term: makeTerm(),
            kindLabel: 'constant loop',
            detail: `Iterates a fixed constant number of times (~${Math.ceil(count)}).`,
            isLog: false,
            uncertain: false
          };
        }
      }
    }
  } else if (kind === 'for') {
    // Classic C-style for (init; cond; update)
    const parts = h.split(';');
    if (parts.length === 3) {
      const init = parts[0].trim();
      const cond = parts[1].trim();
      const update = parts[2].trim();

      // Square-root condition: i * i <= n OR i <= sqrt(n)
      if (/\*\s*[a-zA-Z_]\w*\s*(<=|<)\s*[a-zA-Z_]/.test(cond) ||
          /sqrt\s*\(/i.test(cond) ||
          /pow\s*\([^,]+,\s*0\.5\s*\)/i.test(cond)) {
        return {
          term: makeTerm({ sqrtPow: 1 }),
          kindLabel: 'square-root loop',
          detail: `Loop condition "${cond}" bounds iterations to approximately √n.`,
          isLog: false,
          uncertain: false
        };
      }

      // Logarithmic update in header: i *= 2, i /= 2, i >>= 1, i <<= 1, i = i * 2, i = i / 2
      const logUpdateRegex = /(\*=|\/=|>>=|<<=)\s*([2-9]\d*|1\d*)|=\s*[a-zA-Z_]\w*\s*(\*|\/|>>|<<)\s*([2-9]\d*|1\d*)/;
      const isShiftByOne = />>=\s*1|<<=\s*1|>>\s*1|<<\s*1/.test(update);
      if (logUpdateRegex.test(update) || isShiftByOne) {
        return {
          term: makeTerm({ logPow: 1 }),
          kindLabel: 'logarithmic loop',
          detail: `Loop variable scales multiplicatively/divisively in "${update}", yielding O(log n).`,
          isLog: true,
          uncertain: false
        };
      }

      // Constant numeric bound check
      const initNumMatch = init.match(/=\s*(-?\d+)\s*$/);
      const condNumMatch = cond.match(/^[a-zA-Z_]\w*\s*(<=|<|>=|>|!=)\s*(-?\d+)\s*$/);
      if (initNumMatch && condNumMatch) {
        const start = parseInt(initNumMatch[1], 10);
        const end = parseInt(condNumMatch[2], 10);
        const span = Math.abs(end - start);
        if (span <= 100000) {
          return {
            term: makeTerm(),
            kindLabel: 'constant loop',
            detail: `Loop runs between fixed integer bounds (${start} to ${end}).`,
            isLog: false,
            uncertain: false
          };
        }
      }

      // Check for unusual non-constant step inside for header
      if (update && !/(\+\+|--|\+=\s*\d+|-=\s*\d+|=\s*[a-zA-Z_]\w*\s*[+-]\s*\d+)/.test(update)) {
        // Check if body has halving
        if (hasLogBodyUpdate(cond, b)) {
          return {
            term: makeTerm({ logPow: 1 }),
            kindLabel: 'logarithmic loop',
            detail: 'Loop control variable is halved or doubled inside the body.',
            isLog: true,
            uncertain: false
          };
        }
        return {
          term: makeTerm({ nPow: 1 }),
          kindLabel: 'for loop',
          detail: `Custom loop update "${update}" detected; conservatively estimated as O(n).`,
          isLog: false,
          uncertain: true,
          uncertaintyNote: `Loop update "${update}" is non-standard and may change actual runtime.`
        };
      }

      return {
        term: makeTerm({ nPow: 1 }),
        kindLabel: 'linear loop',
        detail: `Iterates linearly with condition "${cond || 'dynamic'}" and step "${update || 'in body'}".`,
        isLog: false,
        uncertain: false
      };
    }

    // Range-based for loop (for (const x of arr), for (auto x : vec))
    return {
      term: makeTerm({ nPow: 1 }),
      kindLabel: 'linear loop',
      detail: `Iterates once over each element in "${h}".`,
      isLog: false,
      uncertain: false
    };
  }

  // 4b. Array higher-order methods (JS)
  if (kind === 'hof') {
    return {
      term: makeTerm({ nPow: 1 }),
      kindLabel: 'array iteration method',
      detail: `Higher-order method (.${h}) traverses all elements linearly.`,
      isLog: false,
      uncertain: false
    };
  }

  // 4c. Python comprehension
  if (kind === 'comprehension') {
    return {
      term: makeTerm({ nPow: 1 }),
      kindLabel: 'comprehension loop',
      detail: 'Comprehension iterates across the source collection.',
      isLog: false,
      uncertain: false
    };
  }

  // 4d. While / do-while loops (and Python while)
  if (kind === 'while' || kind === 'do-while') {
    // Binary search pattern: two converging bounds + midpoint division + bound narrowing
    const boundCmp = h.match(/\b([a-zA-Z_]\w*)\s*(<=|<|>=|>)\s*([a-zA-Z_]\w*)\b/);
    const hasMidpoint = /\b(mid|middle|pivot|m)\s*=.*(\/|\/\/|>>)\s*2\b/i.test(b) ||
                        /=\s*.*(\/|\/\/|>>)\s*2\b/.test(b);
    if (boundCmp) {
      const v1 = boundCmp[1];
      const v2 = boundCmp[3];
      const updatesBound = new RegExp(`\\b(${v1}|${v2})\\s*=\\s*[a-zA-Z_]\\w*\\s*([+-]\\s*1)?`).test(b) ||
                           /\b(left|right|low|high|lo|hi|start|end|l|r)\s*=\s*(mid|middle|m)\b/i.test(b);
      if (hasMidpoint && updatesBound) {
        return {
          term: makeTerm({ logPow: 1 }),
          kindLabel: 'logarithmic loop (binary search)',
          detail: `Search bounds (${v1}, ${v2}) narrow around a midpoint, halving the input space each step.`,
          isLog: true,
          uncertain: false
        };
      }
    }

    // Direct halving/doubling of a control variable inside body
    if (hasLogBodyUpdate(h, b)) {
      return {
        term: makeTerm({ logPow: 1 }),
        kindLabel: 'logarithmic loop',
        detail: 'A loop control variable is multiplied, divided, or bit-shifted by a constant factor each iteration.',
        isLog: true,
        uncertain: false
      };
    }

    // Square-root while condition
    if (/\*\s*[a-zA-Z_]\w*\s*(<=|<)/.test(h) || /sqrt\s*\(/i.test(h)) {
      return {
        term: makeTerm({ sqrtPow: 1 }),
        kindLabel: 'square-root loop',
        detail: `Loop condition "${h}" terminates around √n iterations.`,
        isLog: false,
        uncertain: false
      };
    }

    // Linked list traversal pattern (node = node.next)
    if (/\.\s*(next|prev|parent|left|right)\b/.test(b)) {
      return {
        term: makeTerm({ nPow: 1 }),
        kindLabel: 'linear traversal loop',
        detail: 'Traverses a linked/pointer-based structure step by step.',
        isLog: false,
        uncertain: false
      };
    }

    // Standard linear increment/decrement in body
    if (/(\+\+|--|\+=\s*\d+|-=\s*\d+|=\s*[a-zA-Z_]\w*\s*[+-]\s*\d+)/.test(b)) {
      return {
        term: makeTerm({ nPow: 1 }),
        kindLabel: 'linear while loop',
        detail: `Control variable advances linearly inside the loop body for condition "${h}".`,
        isLog: false,
        uncertain: false
      };
    }

    // Ambiguous while loop (e.g., while(cond) calling external function)
    return {
      term: makeTerm({ nPow: 1 }),
      kindLabel: 'dynamic while loop',
      detail: `Loop condition "${h}" has no simple arithmetic update pattern; estimated provisionally as O(n).`,
      isLog: false,
      uncertain: true,
      uncertaintyNote: `The while loop condition "${h}" does not expose a clear increment or halving step.`
    };
  }

  // Fallback Python `for` loop
  if (language === 'python' && kind === 'for') {
    if (/\b(range|enumerate|zip|reversed)\s*\(/.test(h) || /\bin\b/.test(h)) {
      return {
        term: makeTerm({ nPow: 1 }),
        kindLabel: 'linear loop',
        detail: `Iterates over sequence in "${h}".`,
        isLog: false,
        uncertain: false
      };
    }
  }

  return {
    term: makeTerm({ nPow: 1 }),
    kindLabel: 'linear loop',
    detail: `Iterates over input in "${h}".`,
    isLog: false,
    uncertain: true,
    uncertaintyNote: `Loop "${h}" could not be strictly classified; assumed linear O(n).`
  };
}

function hasLogBodyUpdate(header, body) {
  const vars = (header.match(/\b[a-zA-Z_]\w*\b/g) || []).filter(
    (v) => !['let', 'const', 'var', 'int', 'long', 'double', 'float', 'while', 'for', 'and', 'or', 'not', 'true', 'false', 'True', 'False', 'Math', 'len', 'length', 'size'].includes(v)
  );
  if (vars.length === 0) return false;

  for (const v of new Set(vars)) {
    const escaped = v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const patterns = [
      new RegExp(`\\b${escaped}\\s*(\\*=|\\/=|\\/\\/=|>>=|<<=)\\s*\\d+`),
      new RegExp(`\\b${escaped}\\s*=\\s*(?:Math\\.floor\\s*\\(|floor\\s*\\(|int\\s*\\()?\\s*${escaped}\\s*(\\*|\\/|\\/\\/|>>|<<)\\s*[2-9]\\d*`),
      new RegExp(`\\b${escaped}\\s*=\\s*(?:Math\\.floor\\s*\\(|floor\\s*\\(|int\\s*\\()?\\s*[2-9]\\d*\\s*\\*\\s*${escaped}\\b`),
      new RegExp(`\\b${escaped}\\s*=\\s*${escaped}\\s*>>\\s*1\\b`),
      new RegExp(`\\b${escaped}\\s*=\\s*${escaped}\\s*<<\\s*1\\b`)
    ];
    if (patterns.some((re) => re.test(body))) {
      return true;
    }
  }
  return false;
}

// ============================================================================
// 5. Brace-Language Parser (JavaScript, Java, C, C++)
// ============================================================================

function parseBraceLanguage(sanitized, language) {
  const loops = [];
  const functions = [];
  const conditionals = [];
  const builtInSorts = [];

  // 5a. Find built-in sorts (exclude function declarations)
  const sortRegex = language === 'javascript'
    ? /\.\s*sort\s*\(/g
    : /(?:Arrays\.sort|Collections\.sort|std::sort|(?<![.\w])qsort|\.\s*sort)\s*\(/g;
  let sm;
  while ((sm = sortRegex.exec(sanitized)) !== null) {
    builtInSorts.push({
      line: getLineNumber(sanitized, sm.index),
      match: sm[0].replace(/\($/, '').trim(),
      start: sm.index
    });
  }

  // 5b. Find conditionals
  const condRegex = /\b(?:else\s+if|if|switch)\s*\(/g;
  let cm;
  while ((cm = condRegex.exec(sanitized)) !== null) {
    conditionals.push({
      line: getLineNumber(sanitized, cm.index),
      kind: cm[0].replace(/\s*\($/, '').trim(),
      start: cm.index
    });
  }

  // 5c. Find loops with exact [bodyStart, bodyEnd] spans
  const loopTokenRegex = /\b(for|while|do)\b|\.\s*(forEach|map|filter|reduce|some|every|find|findIndex|flatMap)\s*\(/g;
  const doWhileTrailerStarts = new Set();
  let lm;

  while ((lm = loopTokenRegex.exec(sanitized)) !== null) {
    const start = lm.index;
    const kw = lm[1];
    const hof = lm[2];

    if (doWhileTrailerStarts.has(start)) continue;

    // Avoid matching member properties like obj.for or obj.do
    if (kw && sanitized[start - 1] === '.') continue;

    if (hof) {
      const openParen = sanitized.indexOf('(', start);
      const closeParen = findMatchingDelimiter(sanitized, openParen, '(', ')');
      if (closeParen !== -1) {
        const bodySlice = sanitized.slice(openParen + 1, closeParen);
        loops.push({
          kind: 'hof',
          header: hof,
          line: getLineNumber(sanitized, start),
          start,
          bodyStart: openParen + 1,
          bodyEnd: closeParen,
          rawBody: bodySlice
        });
      }
      continue;
    }

    if (kw === 'do') {
      let idx = start + 2;
      while (idx < sanitized.length && /\s/.test(sanitized[idx])) idx++;
      if (sanitized[idx] === '{') {
        const closeBrace = findMatchingDelimiter(sanitized, idx, '{', '}');
        if (closeBrace !== -1) {
          let after = closeBrace + 1;
          while (after < sanitized.length && /\s/.test(sanitized[after])) after++;
          let header = 'true';
          if (sanitized.slice(after, after + 5) === 'while') {
            doWhileTrailerStarts.add(after);
            const openP = sanitized.indexOf('(', after);
            if (openP !== -1) {
              const closeP = findMatchingDelimiter(sanitized, openP, '(', ')');
              if (closeP !== -1) header = sanitized.slice(openP + 1, closeP);
            }
          }
          loops.push({
            kind: 'do-while',
            header,
            line: getLineNumber(sanitized, start),
            start,
            bodyStart: idx + 1,
            bodyEnd: closeBrace,
            rawBody: sanitized.slice(idx + 1, closeBrace)
          });
        }
      }
      continue;
    }

    // `for` or `while`
    let idx = start + kw.length;
    while (idx < sanitized.length && /\s/.test(sanitized[idx])) idx++;
    if (sanitized[idx] !== '(') continue;

    const closeParen = findMatchingDelimiter(sanitized, idx, '(', ')');
    if (closeParen === -1) continue;
    const header = sanitized.slice(idx + 1, closeParen);

    let after = closeParen + 1;
    while (after < sanitized.length && /\s/.test(sanitized[after])) after++;

    let bodyStart = after;
    let bodyEnd = after;

    if (sanitized[after] === '{') {
      const closeBrace = findMatchingDelimiter(sanitized, after, '{', '}');
      if (closeBrace === -1) continue;
      bodyStart = after + 1;
      bodyEnd = closeBrace;
    } else if (sanitized[after] === ';') {
      // Empty-body loop like `while (cond);`
      bodyStart = after;
      bodyEnd = after;
    } else {
      // Single-statement braceless loop body (supports chained braceless nested loops!)
      bodyEnd = findSingleStatementEnd(sanitized, after);
    }

    loops.push({
      kind: kw,
      header,
      line: getLineNumber(sanitized, start),
      start,
      bodyStart,
      bodyEnd,
      rawBody: sanitized.slice(bodyStart, bodyEnd)
    });
  }

  // 5d. Extract functions for recursion detection
  const reserved = new Set(['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'return', 'catch', 'try', 'finally', 'class', 'struct', 'new', 'delete', 'typeof', 'sizeof']);

  if (language === 'javascript') {
    const jsFnPatterns = [
      /\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g,
      /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?function\s*\(/g,
      /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>/g,
      /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?([A-Za-z_$][\w$]*)\s*=>/g
    ];
    for (const pat of jsFnPatterns) {
      let fm;
      while ((fm = pat.exec(sanitized)) !== null) {
        const name = fm[1];
        if (!name || reserved.has(name)) continue;
        const braceIdx = findFunctionBodyBrace(sanitized, fm.index + fm[0].length - 1);
        if (braceIdx !== -1) {
          const closeBrace = findMatchingDelimiter(sanitized, braceIdx, '{', '}');
          if (closeBrace !== -1) {
            functions.push({
              name,
              line: getLineNumber(sanitized, fm.index),
              start: fm.index,
              bodyStart: braceIdx + 1,
              bodyEnd: closeBrace,
              body: sanitized.slice(braceIdx + 1, closeBrace)
            });
          }
        }
      }
    }
  } else {
    // Java / C / C++ typed function or method definition
    const typedFnRegex = /\b(?:[A-Za-z_][\w:<>,*\s&\[\]]+?)\s+([A-Za-z_]\w*)\s*\([^;{}]*\)\s*(?:const\s*)?\{/g;
    let fm;
    while ((fm = typedFnRegex.exec(sanitized)) !== null) {
      const name = fm[1];
      if (!name || reserved.has(name)) continue;
      // Exclude matches that accidentally start with control keywords
      const prefix = fm[0].slice(0, fm[0].indexOf(name)).trim();
      if (/\b(return|new|else|if|while|for|switch|class|struct|namespace)\b/.test(prefix)) continue;
      const braceIdx = sanitized.indexOf('{', fm.index + fm[0].length - 1);
      if (braceIdx !== -1) {
        const closeBrace = findMatchingDelimiter(sanitized, braceIdx, '{', '}');
        if (closeBrace !== -1) {
          functions.push({
            name,
            line: getLineNumber(sanitized, fm.index),
            start: fm.index,
            bodyStart: braceIdx + 1,
            bodyEnd: closeBrace,
            body: sanitized.slice(braceIdx + 1, closeBrace)
          });
        }
      }
    }
  }

  // Deduplicate functions by bodyStart
  const seenFn = new Set();
  const uniqueFunctions = functions.filter((fn) => {
    const key = `${fn.name}@${fn.bodyStart}`;
    if (seenFn.has(key)) return false;
    seenFn.add(key);
    return true;
  });

  return { loops, functions: uniqueFunctions, conditionals, builtInSorts };
}

function findFunctionBodyBrace(code, afterIdx) {
  let idx = afterIdx;
  while (idx < code.length) {
    const ch = code[idx];
    if (ch === '(') {
      const close = findMatchingDelimiter(code, idx, '(', ')');
      if (close === -1) return -1;
      idx = close + 1;
      continue;
    }
    if (ch === '{') return idx;
    if (ch === ';') return -1;
    idx++;
  }
  return -1;
}

function findSingleStatementEnd(code, start) {
  let i = start;
  let parenDepth = 0;
  let braceDepth = 0;
  while (i < code.length) {
    const ch = code[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '{') braceDepth++;
    else if (ch === '}') {
      if (braceDepth > 0) {
        braceDepth--;
        if (braceDepth === 0 && parenDepth === 0) return i + 1;
      } else {
        return i;
      }
    } else if (ch === ';' && parenDepth === 0 && braceDepth === 0) {
      return i + 1;
    }
    i++;
  }
  return code.length;
}

// ============================================================================
// 6. Python Indentation-Based Parser
// ============================================================================

function parsePython(sanitized) {
  const rawLines = sanitized.split('\n');
  const lineMeta = [];
  let offset = 0;

  for (let i = 0; i < rawLines.length; i++) {
    const raw = rawLines[i];
    const expanded = raw.replace(/\t/g, '    ');
    const trimmed = expanded.trim();
    const indent = expanded.length - expanded.trimStart().length;
    lineMeta.push({
      line: i + 1,
      start: offset,
      end: offset + raw.length,
      indent,
      text: trimmed,
      raw: expanded
    });
    offset += raw.length + 1;
  }

  function findPythonBlockEnd(headerIdx) {
    const baseIndent = lineMeta[headerIdx].indent;
    let lastIdx = headerIdx;
    for (let j = headerIdx + 1; j < lineMeta.length; j++) {
      if (!lineMeta[j].text) continue;
      if (lineMeta[j].indent > baseIndent) {
        lastIdx = j;
      } else {
        break;
      }
    }
    return lineMeta[lastIdx].end;
  }

  const loops = [];
  const functions = [];
  const conditionals = [];
  const builtInSorts = [];

  for (let i = 0; i < lineMeta.length; i++) {
    const lm = lineMeta[i];
    const t = lm.text;
    if (!t) continue;

    // Built-in sorts
    const sortMatches = t.matchAll(/(?:\.\s*sort|\bsorted)\s*\(/g);
    for (const sm of sortMatches) {
      builtInSorts.push({
        line: lm.line,
        match: sm[0].replace(/\($/, '').trim(),
        start: lm.start + sm.index
      });
    }

    // Function definitions
    const defMatch = t.match(/^def\s+([A-Za-z_]\w*)\s*\(/);
    if (defMatch) {
      const bodyStart = i + 1 < lineMeta.length ? lineMeta[i + 1].start : lm.end;
      const bodyEnd = findPythonBlockEnd(i);
      functions.push({
        name: defMatch[1],
        line: lm.line,
        start: lm.start,
        bodyStart,
        bodyEnd,
        body: sanitized.slice(bodyStart, bodyEnd)
      });
      continue;
    }

    // Standard for / while loops
    const loopMatch = t.match(/^(for|while)\s+(.+?)\s*:\s*(.*)$/);
    if (loopMatch) {
      const kind = loopMatch[1];
      const header = loopMatch[2];
      const inlineBody = loopMatch[3];
      const bodyStart = inlineBody ? lm.start + lm.raw.indexOf(':') + 1 : (i + 1 < lineMeta.length ? lineMeta[i + 1].start : lm.end);
      const bodyEnd = inlineBody ? lm.end : findPythonBlockEnd(i);
      loops.push({
        kind,
        header,
        line: lm.line,
        start: lm.start,
        bodyStart,
        bodyEnd,
        rawBody: sanitized.slice(bodyStart, bodyEnd)
      });
      continue;
    }

    // Comprehensions: [x for x in arr] or nested [x for r in m for x in r]
    const compForMatches = [...t.matchAll(/\bfor\s+[A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*\s+in\s+[^\]\)\}:]+?(?=\s+for\b|\s+if\b|[\]\)\}:]|$)/g)];
    if (compForMatches.length > 0 && /[\[\(\{]/.test(t)) {
      let prevBodyEnd = lm.end;
      compForMatches.forEach((cm, idx) => {
        const compStart = lm.start + cm.index;
        loops.push({
          kind: 'comprehension',
          header: cm[0],
          line: lm.line,
          start: compStart,
          bodyStart: compStart + cm[0].length,
          bodyEnd: prevBodyEnd,
          rawBody: t.slice(cm.index + cm[0].length)
        });
        prevBodyEnd = lm.end - idx; // slight nesting shrink so outer contains inner
      });
    }

    // Conditionals
    if (/^(if|elif|match)\b/.test(t) || /\bif\b.+\belse\b/.test(t)) {
      conditionals.push({
        line: lm.line,
        kind: t.match(/^(if|elif|match)\b/)?.[1] || 'ternary',
        start: lm.start
      });
    }
  }

  return { loops, functions, conditionals, builtInSorts };
}

// ============================================================================
// 7. Loop Tree Builder (Nested vs. Sequential Relationships)
// ============================================================================

function buildLoopTree(loops, language) {
  // Sort by start index, and longer body first if same start
  const sorted = [...loops].sort((a, b) => a.start - b.start || (b.bodyEnd - b.bodyStart) - (a.bodyEnd - a.bodyStart));
  const nodes = sorted.map((l) => ({
    ...l,
    children: [],
    parent: null,
    depth: 0,
    classification: null,
    subtreeTerm: makeTerm()
  }));

  // Assign each loop to the innermost enclosing loop
  for (let i = 0; i < nodes.length; i++) {
    const child = nodes[i];
    let bestParent = null;
    for (let j = i - 1; j >= 0; j--) {
      const candidate = nodes[j];
      if (child.start >= candidate.bodyStart && child.start < candidate.bodyEnd) {
        bestParent = candidate;
        break;
      }
    }
    if (bestParent) {
      child.parent = bestParent;
      child.depth = bestParent.depth + 1;
      bestParent.children.push(child);
    }
  }

  // Classify each loop using its body EXCLUDING child loop ranges
  for (const node of nodes) {
    let directBody = node.rawBody;
    if (node.children.length > 0) {
      let stripped = '';
      let cursor = node.bodyStart;
      for (const ch of node.children) {
        if (ch.start > cursor) stripped += node.rawBody.slice(cursor - node.bodyStart, ch.start - node.bodyStart);
        cursor = Math.max(cursor, ch.bodyEnd);
      }
      if (cursor < node.bodyEnd) {
        stripped += node.rawBody.slice(cursor - node.bodyStart);
      }
      directBody = stripped;
    }
    node.classification = classifyLoopStep(node.kind, node.header, directBody, language);
  }

  // Compute subtree complexity bottom-up (multiply self * max child)
  function computeSubtree(node) {
    let maxChildTerm = makeTerm();
    for (const ch of node.children) {
      const ct = computeSubtree(ch);
      maxChildTerm = maxTerm(maxChildTerm, ct);
    }
    node.subtreeTerm = multiplyTerms(node.classification.term, maxChildTerm);
    return node.subtreeTerm;
  }

  const roots = nodes.filter((n) => n.parent === null);
  for (const r of roots) computeSubtree(r);

  return { nodes, roots };
}

// ============================================================================
// 8. Recursion Pattern Analyzer
// ============================================================================

function analyzeRecursion(functions, loops, builtInSorts, sanitized) {
  const recursiveFunctions = [];
  const memoHint = /\b(memo|cache|lru_cache|dp|table|visited)\b|@cache|@lru_cache/i.test(sanitized);

  for (const fn of functions) {
    const callRegex = new RegExp(`(?<!\\.)\\b${fn.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\(`, 'g');
    const calls = [];
    let m;

    while ((m = callRegex.exec(fn.body)) !== null) {
      const absIdx = fn.bodyStart + m.index;
      const openParen = fn.bodyStart + m.index + m[0].length - 1;
      const closeParen = findMatchingDelimiter(sanitized, openParen, '(', ')');
      const args = closeParen !== -1 ? sanitized.slice(openParen + 1, closeParen) : '';
      const line = getLineNumber(sanitized, absIdx);
      const insideLoop = loops.some((l) => absIdx >= l.bodyStart && absIdx < l.bodyEnd);
      calls.push({ absIdx, line, args, insideLoop });
    }

    if (calls.length === 0) continue;

    // Check if calls sit in mutually exclusive if/else branches
    const isMutuallyExclusive = calls.length >= 2 && checkMutuallyExclusiveCalls(fn.body, fn.bodyStart, calls);

    // Inspect argument reductions
    const hasHalvingArg = calls.some((c) =>
      /(\/|\/\/|>>)\s*2\b/.test(c.args) ||
      /\b(mid|middle)\b/i.test(c.args) ||
      /\.slice\s*\(/.test(c.args) ||
      /\[:\s*[a-zA-Z_]/.test(c.args) ||
      /\[[a-zA-Z_][^:\]]*:\s*\]/.test(c.args)
    );
    const hasDecrementArg = calls.some((c) =>
      /-\s*\d+\b/.test(c.args) ||
      /\+\s*1\b/.test(c.args) ||
      /--|\+\+/.test(c.args)
    );
    const callInsideLoop = calls.some((c) => c.insideLoop);

    // Check work inside THIS function (direct loops or calls to helper functions containing loops)
    const ownLoops = loops.filter((l) => l.start >= fn.bodyStart && l.start < fn.bodyEnd);
    const hasOwnLoop = ownLoops.length > 0;
    const hasOwnSort = builtInSorts.some((s) => s.start >= fn.bodyStart && s.start < fn.bodyEnd);

    // Check if this function calls another function that has a loop (e.g. mergeSort -> merge)
    let helperWorkTerm = makeTerm();
    for (const other of functions) {
      if (other.name === fn.name) continue;
      const callsOther = new RegExp(`(?<!\\.)\\b${other.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\(`).test(fn.body);
      if (callsOther) {
        const otherLoops = loops.filter((l) => l.start >= other.bodyStart && l.start < other.bodyEnd);
        if (otherLoops.length > 0) {
          helperWorkTerm = maxTerm(helperWorkTerm, makeTerm({ nPow: 1 }));
        }
      }
    }

    let ownWorkTerm = helperWorkTerm;
    if (hasOwnSort) ownWorkTerm = maxTerm(ownWorkTerm, makeTerm({ nPow: 1, logPow: 1 }));
    if (hasOwnLoop) {
      let maxLoopTerm = makeTerm();
      for (const l of ownLoops) {
        if (l.subtreeTerm) maxLoopTerm = maxTerm(maxLoopTerm, l.subtreeTerm);
      }
      ownWorkTerm = maxTerm(ownWorkTerm, maxLoopTerm);
    }

    // Estimate recursion complexity using recurrence intuition
    const effectiveBranching = isMutuallyExclusive ? 1 : calls.length;
    let recTerm;
    let patternLabel;
    let explanation;
    let uncertain = false;

    if (callInsideLoop) {
      recTerm = makeTerm({ exp2: 1 });
      patternLabel = 'recursion inside loop';
      explanation = `Function "${fn.name}" invokes itself inside a loop, creating branching exponential/factorial growth (often O(2ⁿ) or O(n!)).`;
      uncertain = true;
    } else if (effectiveBranching >= 2) {
      if (hasHalvingArg) {
        // Divide & Conquer: T(n) = 2T(n/2) + f(n)
        if (compareTerms(ownWorkTerm, makeTerm({ nPow: 1 })) === 0) {
          recTerm = makeTerm({ nPow: 1, logPow: 1 });
          patternLabel = 'divide & conquer (O(n log n))';
          explanation = `Function "${fn.name}" splits the input in half across ${calls.length} recursive calls and performs linear work per level — T(n) = 2T(n/2) + O(n) → O(n log n).`;
        } else if (compareTerms(ownWorkTerm, makeTerm({ nPow: 1 })) > 0) {
          recTerm = ownWorkTerm;
          patternLabel = 'divide & conquer with heavy work';
          explanation = `Function "${fn.name}" combines ${calls.length} recursive half-size calls with ${formatTerm(ownWorkTerm)} work per level.`;
        } else {
          recTerm = makeTerm({ nPow: 1 });
          patternLabel = 'divide & conquer (O(n))';
          explanation = `Function "${fn.name}" makes ${calls.length} recursive calls on halved inputs with O(1) extra work per call — T(n) = 2T(n/2) + O(1) → O(n).`;
        }
      } else {
        recTerm = makeTerm({ exp2: 1 });
        patternLabel = 'exponential branching recursion';
        explanation = `Function "${fn.name}" makes ${calls.length} recursive calls on each invocation without halving the input (e.g., T(n) = T(n-1) + T(n-2)), causing exponential O(2ⁿ) growth.`;
      }
    } else if (hasHalvingArg) {
      // Single recursive call per path, halving input (e.g. recursive binary search)
      recTerm = multiplyTerms(makeTerm({ logPow: 1 }), ownWorkTerm);
      patternLabel = 'logarithmic recursion';
      explanation = `Function "${fn.name}" makes one effective recursive call per path while halving the input size, yielding ${formatTerm(recTerm)}.`;
    } else if (hasDecrementArg) {
      recTerm = multiplyTerms(makeTerm({ nPow: 1 }), ownWorkTerm);
      patternLabel = 'linear recursion';
      explanation = `Function "${fn.name}" makes one recursive call per path while stepping linearly, yielding ${formatTerm(recTerm)}.`;
    } else {
      recTerm = multiplyTerms(makeTerm({ nPow: 1 }), ownWorkTerm);
      patternLabel = 'recursive function';
      explanation = `Function "${fn.name}" is recursive, though its termination step isn't obvious; estimated provisionally as ${formatTerm(recTerm)}.`;
      uncertain = true;
    }

    if (memoHint && recTerm.exp2 > 0) {
      uncertain = true;
    }

    recursiveFunctions.push({
      name: fn.name,
      line: fn.line,
      callCount: calls.length,
      effectiveBranching,
      isMutuallyExclusive,
      callInsideLoop,
      hasHalvingArg,
      hasMemoHint: memoHint,
      term: recTerm,
      patternLabel,
      explanation,
      uncertain
    });
  }

  // Detect simple mutual recursion (A calls B and B calls A)
  const mutualPairs = [];
  for (let i = 0; i < functions.length; i++) {
    for (let j = i + 1; j < functions.length; j++) {
      const a = functions[i];
      const b = functions[j];
      const aCallsB = new RegExp(`(?<!\\.)\\b${b.name}\\s*\\(`).test(a.body);
      const bCallsA = new RegExp(`(?<!\\.)\\b${a.name}\\s*\\(`).test(b.body);
      if (aCallsB && bCallsA) {
        mutualPairs.push([a.name, b.name]);
      }
    }
  }

  return { recursiveFunctions, mutualPairs, memoHint };
}

function checkMutuallyExclusiveCalls(body, bodyStart, calls) {
  // Check if all recursive calls appear on separate branches of if / else / elif
  const hasElse = /\b(else|elif)\b/.test(body);
  if (!hasElse) return false;
  // If two calls appear on the SAME line with '+' / '-' / '*', they are definitely combined!
  const lineSet = new Set(calls.map((c) => c.line));
  if (lineSet.size < calls.length) return false;
  // If every call is preceded by `return` on its own line inside if/else branches
  const allReturnBranches = calls.every((c) => {
    const rel = c.absIdx - bodyStart;
    const before = body.slice(Math.max(0, rel - 35), rel);
    return /\breturn\b/.test(before);
  });
  return allReturnBranches;
}

// ============================================================================
// 9. Master Analysis Engine
// ============================================================================

function analyzeCode(code, language) {
  const trimmed = code.trim();
  if (!trimmed) {
    return { empty: true };
  }

  const sanitized = stripCommentsAndStrings(code, language);
  const parsed = language === 'python'
    ? parsePython(sanitized)
    : parseBraceLanguage(sanitized, language);

  const { nodes: loopNodes, roots: rootLoops } = buildLoopTree(parsed.loops, language);
  const recAnalysis = analyzeRecursion(parsed.functions, loopNodes, parsed.builtInSorts, sanitized);

  // Metrics
  const totalLoops = loopNodes.length;
  const nestedLoops = loopNodes.filter((n) => n.depth > 0).length;
  const maxDepth = loopNodes.reduce((m, n) => Math.max(m, n.depth + 1), 0);
  const sequentialLoops = rootLoops.length >= 2 ? rootLoops.length : 0;
  const logLoops = loopNodes.filter((n) => n.classification.isLog).length;
  const conditionalCount = parsed.conditionals.length;
  const sortCount = parsed.builtInSorts.length;
  const recCount = recAnalysis.recursiveFunctions.length;

  // Combine all dominant complexity terms
  let dominantTerm = makeTerm(); // O(1)
  const findings = [];
  const warnings = [];
  const patternTags = new Set();

  // Root loops
  for (const r of rootLoops) {
    dominantTerm = maxTerm(dominantTerm, r.subtreeTerm);
  }

  // Built-in sorts (note: if inside a loop, multiply by enclosing loop!)
  for (const s of parsed.builtInSorts) {
    let enclosing = null;
    for (const n of loopNodes) {
      if (s.start >= n.bodyStart && s.start < n.bodyEnd) {
        if (!enclosing || n.depth > enclosing.depth) enclosing = n;
      }
    }
    const sortTerm = makeTerm({ nPow: 1, logPow: 1 });
    let effective = sortTerm;
    if (enclosing) {
      let mult = makeTerm();
      let cur = enclosing;
      while (cur) {
        mult = multiplyTerms(mult, cur.classification.term);
        cur = cur.parent;
      }
      effective = multiplyTerms(mult, sortTerm);
    }
    dominantTerm = maxTerm(dominantTerm, effective);
    patternTags.add('Built-in Sort O(n log n)');
    findings.push({
      line: s.line,
      text: `Built-in sort "${s.match}()" detected (${formatTerm(sortTerm)} typical complexity).`
    });
  }

  // Loop findings & tags
  for (const n of loopNodes) {
    const label = n.depth > 0 ? `Nested ${n.classification.kindLabel} (depth ${n.depth + 1})` : capitalize(n.classification.kindLabel);
    findings.push({
      line: n.line,
      text: `${label}: ${n.classification.detail}`
    });
    if (n.classification.uncertain && n.classification.uncertaintyNote) {
      warnings.push(`Line ${n.line}: ${n.classification.uncertaintyNote}`);
    }
    if (n.classification.isLog) patternTags.add('Logarithmic Loop');
    else if (n.classification.term.sqrtPow > 0) patternTags.add('Square-Root Loop');
    else if (n.classification.term.nPow === 0) patternTags.add('Constant-Bound Loop');
    else if (n.depth > 0) patternTags.add('Nested Loops');
    else patternTags.add('Single Loop');
  }

  if (sequentialLoops >= 2) {
    patternTags.add('Sequential Loops');
  }

  if (conditionalCount > 0) {
    patternTags.add(`${conditionalCount} Conditional${conditionalCount > 1 ? 's' : ''}`);
  }

  // Recursive functions
  for (const rf of recAnalysis.recursiveFunctions) {
    dominantTerm = maxTerm(dominantTerm, rf.term);
    patternTags.add(capitalize(rf.patternLabel));
    findings.push({
      line: rf.line,
      text: rf.explanation
    });
    if (rf.hasMemoHint && rf.term.exp2 > 0) {
      warnings.push(`Possible memoization/caching detected in "${rf.name}". With memoization, exponential recursion often reduces to O(n) or O(n²).`);
    } else if (rf.uncertain) {
      warnings.push(`Recursive function "${rf.name}" has dynamic branching or stopping behavior; actual complexity may vary.`);
    }
  }

  if (recAnalysis.mutualPairs.length > 0) {
    const pairText = recAnalysis.mutualPairs.map(([a, b]) => `${a} ↔ ${b}`).join(', ');
    warnings.push(`Mutual recursion detected (${pairText}). Static estimation may not capture full call-graph depth.`);
    patternTags.add('Mutual Recursion');
  }

  // Early exit / break hint
  const hasBreak = /\bbreak\b/.test(sanitized);
  if (hasBreak && totalLoops > 0) {
    findings.push({
      line: getLineNumber(sanitized, sanitized.search(/\bbreak\b/)),
      text: 'Early exit ("break") detected. Best case may finish faster, while worst-case Big O remains unchanged.'
    });
  }

  // Check for language mismatch hint (helps user get accurate results!)
  if (language === 'python' &&
      !(/\bdef\s+\w+\s*\(/.test(sanitized)) &&
      (/;\s*$/m.test(sanitized) || /{\s*$/m.test(sanitized) || /\bfunction\s+\w+\s*\(/.test(sanitized) || /\bfor\s*\(\s*(?:let|var|const|int|long|size_t)\b/.test(sanitized))) {
    warnings.push('This snippet looks like a brace-based language (JS/Java/C/C++), but Python is selected. Switch the language selector for more accurate analysis.');
  } else if (language !== 'python' && /^\s*def\s+\w+\s*\(.*\)\s*:/m.test(sanitized)) {
    warnings.push('This snippet looks like Python, but another language is selected. Switch the language selector to Python for accurate indentation parsing.');
  }

  // Determine if code has any recognizable algorithmic structures
  const hasUnknownOnly = totalLoops === 0 && recCount === 0 && sortCount === 0 && parsed.functions.length === 0 && !/return|=/.test(sanitized);
  if (hasUnknownOnly) {
    warnings.push('Very few recognizable algorithmic statements were found. Ensure you pasted valid source code.');
  }

  // Compute Big O string, category, space estimate, and confidence score
  const bigO = formatTerm(dominantTerm);
  const category = getComplexityCategory(bigO);
  const spaceComplexity = estimateSpaceComplexity(sanitized, recAnalysis, dominantTerm, language);

  let confidenceScore = 93;
  if (warnings.length > 0) confidenceScore -= Math.min(38, warnings.length * 14);
  if (hasUnknownOnly) confidenceScore = 35;
  if (totalLoops === 0 && recCount === 0 && sortCount === 0 && !hasUnknownOnly) confidenceScore = Math.min(confidenceScore, 88);
  if (recCount > 0 && !recAnalysis.recursiveFunctions.some((r) => r.uncertain)) confidenceScore = Math.max(confidenceScore, 84);
  confidenceScore = Math.max(25, Math.min(96, confidenceScore));

  const confidenceLevel = confidenceScore >= 80 ? 'High' : confidenceScore >= 55 ? 'Medium' : 'Low';

  // Generate clear natural-language explanation & optimization tip
  const explanation = buildExplanation({
    bigO,
    dominantTerm,
    totalLoops,
    nestedLoops,
    maxDepth,
    sequentialLoops,
    logLoops,
    conditionalCount,
    sortCount,
    recAnalysis,
    rootLoops
  });

  const optimization = buildOptimizationTip(bigO, recAnalysis, totalLoops, maxDepth);

  if (findings.length === 0) {
    findings.push({
      line: 1,
      text: 'No loops, recursive calls, or built-in sorts were detected. Only direct statements and/or conditionals execute.'
    });
    patternTags.add('Constant Operations');
  }

  return {
    empty: false,
    language,
    bigO,
    graphKey: getGraphKey(dominantTerm),
    category,
    spaceComplexity,
    confidenceScore,
    confidenceLevel,
    metrics: {
      loops: totalLoops,
      nestedLoops,
      sequentialLoops,
      maxDepth,
      recursiveFunctions: recCount,
      conditionals: conditionalCount,
      logPatterns: logLoops + recAnalysis.recursiveFunctions.filter((r) => r.hasHalvingArg && r.effectiveBranching === 1).length,
      sorts: sortCount
    },
    patternTags: [...patternTags].slice(0, 6),
    findings: findings.sort((a, b) => a.line - b.line),
    warnings,
    explanation,
    summary: buildShortSummary(bigO, category, totalLoops, nestedLoops, recCount),
    optimization,
    code
  };
}

function estimateSpaceComplexity(sanitized, recAnalysis, dominantTerm, language) {
  const hasRecursion = recAnalysis.recursiveFunctions.length > 0;
  const createsGrowingArray =
    /\.push\s*\(|\.append\s*\(|\.concat\s*\(|\.slice\s*\(|new\s+[A-Za-z]+\s*\[|vector\s*<|ArrayList|HashMap|HashSet|new\s+Map|new\s+Set/.test(sanitized);

  if (hasRecursion) {
    const logOnly = recAnalysis.recursiveFunctions.every((r) => r.hasHalvingArg && r.effectiveBranching === 1);
    if (logOnly) return 'O(log n)';
    if (dominantTerm.nPow >= 1 && createsGrowingArray) return 'O(n)';
    return 'O(n) stack';
  }
  if (createsGrowingArray && dominantTerm.nPow >= 2 && /\[\s*\]\s*\[|result\[i\]\s*=\s*\[\]/.test(sanitized)) {
    return 'O(n²)';
  }
  if (createsGrowingArray && dominantTerm.nPow >= 1) {
    return 'O(n)';
  }
  if (language === 'python' && /\bfor\b.+\bin\b/.test(sanitized) && /\[.+\bfor\b/.test(sanitized)) {
    return 'O(n)';
  }
  return 'O(1)';
}

function buildShortSummary(bigO, category, loops, nested, rec) {
  if (rec > 0) {
    return `${category} driven by recursive function pattern (${rec} recursive function${rec > 1 ? 's' : ''} detected).`;
  }
  if (nested > 0) {
    return `${category} caused by nested loop execution (${loops} total loop${loops > 1 ? 's' : ''}, ${nested} nested).`;
  }
  if (loops > 0) {
    return `${category} from ${loops} non-nested loop${loops > 1 ? 's' : ''} scaling with input size n.`;
  }
  return `${category} — executes a fixed number of operations regardless of input size.`;
}

function buildExplanation(ctx) {
  const {
    bigO,
    totalLoops,
    nestedLoops,
    maxDepth,
    sequentialLoops,
    logLoops,
    conditionalCount,
    sortCount,
    recAnalysis
  } = ctx;

  const sentences = [];

  if (recAnalysis.recursiveFunctions.length > 0) {
    const primary = recAnalysis.recursiveFunctions[0];
    if (bigO === 'O(2ⁿ)') {
      sentences.push(`Your code contains a recursive function ("${primary.name}") that makes ${primary.callCount} recursive calls per invocation without halving the input size. Each level multiplies the number of calls, resulting in exponential ${bigO} time complexity.`);
    } else if (bigO === 'O(n log n)') {
      sentences.push(`Your code uses a divide-and-conquer recursive function ("${primary.name}") that splits the problem in half across ${primary.callCount} calls while performing linear work per level. By the Master Theorem (T(n) = 2T(n/2) + O(n)), the estimated time complexity is O(n log n).`);
    } else if (bigO === 'O(log n)') {
      sentences.push(`Your recursive function ("${primary.name}") executes only one branch per call and halves the input each step, so the depth grows logarithmically — giving O(log n) time complexity.`);
    } else {
      sentences.push(`Your code contains ${recAnalysis.recursiveFunctions.length} recursive function(s). Based on the branching factor, argument step, and inner work, the dominant estimated time complexity is ${bigO}.`);
    }
  } else if (nestedLoops > 0) {
    if (bigO === 'O(n log n)') {
      sentences.push(`Your code combines a linear loop with a logarithmic inner loop (${logLoops} logarithmic loop detected). The outer loop executes about n times while the inner loop runs about log n times per iteration, yielding O(n log n).`);
    } else if (maxDepth === 2) {
      sentences.push(`Your code contains two nested loops. For every iteration of the outer loop, the inner loop executes approximately n times. Therefore, the estimated time complexity is ${bigO}.`);
    } else if (maxDepth === 3) {
      sentences.push(`Your code contains three levels of nested loops. Each outer iteration triggers a quadratic inner pass, multiplying the work to roughly n × n × n operations — an estimated ${bigO} time complexity.`);
    } else {
      sentences.push(`Your code contains ${nestedLoops} nested loop(s) reaching a maximum nesting depth of ${maxDepth}. Multiplying the complexities of the nested loop chain produces an estimated time complexity of ${bigO}.`);
    }
  } else if (bigO === 'O(log n)' && logLoops > 0) {
    sentences.push(`Your code contains a loop that halves or scales its search space/control variable by a constant factor on each iteration. Because the problem size shrinks exponentially, the loop finishes in roughly log₂(n) steps — giving O(log n) time complexity.`);
  } else if (totalLoops === 1 && sortCount === 0) {
    if (bigO === 'O(1)') {
      sentences.push(`Your code contains a loop with fixed constant bounds. Because the number of iterations does not depend on input size n, the estimated time complexity is O(1).`);
    } else if (bigO === 'O(√n)') {
      sentences.push(`Your code contains a single loop whose termination condition grows as the square root of n (e.g., i * i <= n). This results in O(√n) time complexity.`);
    } else {
      sentences.push(`Your code contains a single loop that iterates linearly with the input size n. Doing constant work per iteration yields an estimated time complexity of O(n).`);
    }
  } else if (sequentialLoops >= 2 && bigO === 'O(n)') {
    sentences.push(`Your code contains ${sequentialLoops} sequential (non-nested) loops that run one after another. In Big O notation, sequential terms are added (O(n) + O(n) = O(2n)) and constant factors are dropped, leaving O(n).`);
  } else if (sortCount > 0) {
    sentences.push(`Your code calls a built-in sorting routine, which typically uses an O(n log n) comparison-based algorithm. Combined with any enclosing loops, the dominant estimated time complexity is ${bigO}.`);
  } else if (totalLoops === 0) {
    sentences.push(`Your code performs direct operations without loops, sorting calls, or recursion. The number of operations stays bounded regardless of input size, so the estimated time complexity is O(1).`);
  } else {
    sentences.push(`Based on the detected control flow and loop relationships, the dominant estimated time complexity is ${bigO}.`);
  }

  if (conditionalCount > 0) {
    sentences.push(`${conditionalCount} conditional statement${conditionalCount > 1 ? 's were' : ' was'} also detected; conditionals run in O(1) time on their own and decide which branch executes.`);
  }

  return sentences.join(' ');
}

function buildOptimizationTip(bigO, recAnalysis, totalLoops, maxDepth) {
  if (bigO === 'O(2ⁿ)' || bigO === 'O(n!)') {
    return 'Exponential growth becomes unusable quickly (n > 35). Consider memoization (top-down DP) or bottom-up tabulation to eliminate repeated subproblems.';
  }
  if (bigO === 'O(n³)' || maxDepth >= 3) {
    return 'Three or more nested loops scale aggressively. Look for ways to precompute prefix sums, use hash maps, or apply divide-and-conquer techniques.';
  }
  if (bigO === 'O(n²)') {
    return 'For large inputs, consider replacing nested scans with a hash map/set (O(n)), two pointers, or sorting + binary search (O(n log n)).';
  }
  if (bigO === 'O(n log n)') {
    return 'O(n log n) is optimal for general comparison-based sorting. Ensure extra memory allocations inside loops stay minimal.';
  }
  if (bigO === 'O(n)') {
    return totalLoops > 0
      ? 'Linear time is already very efficient! If the input is sorted, binary search can reduce lookup time further to O(log n).'
      : 'Good linear scaling. Watch out for hidden allocations inside the loop.';
  }
  if (bigO === 'O(log n)') {
    return 'Logarithmic scaling is extremely fast — even 1,000,000 items take only ~20 steps!';
  }
  return 'Constant time is the gold standard of efficiency. Your algorithm runs in fixed time as input grows.';
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

// ============================================================================
// 10. Lightweight Safe Syntax Highlighter
// ============================================================================

const LANG_KEYWORDS = {
  javascript: new Set(['function', 'return', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'new', 'class', 'extends', 'try', 'catch', 'finally', 'throw', 'async', 'await', 'of', 'in', 'true', 'false', 'null', 'undefined', 'typeof', 'import', 'export']),
  python: new Set(['def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or', 'is', 'break', 'continue', 'pass', 'class', 'import', 'from', 'as', 'try', 'except', 'finally', 'with', 'lambda', 'yield', 'True', 'False', 'None', 'match', 'case']),
  java: new Set(['public', 'private', 'protected', 'static', 'final', 'class', 'interface', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'new', 'try', 'catch', 'finally', 'throw', 'throws', 'true', 'false', 'null', 'this', 'import', 'package', 'extends', 'implements']),
  c: new Set(['return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'struct', 'typedef', 'const', 'static', 'extern', 'sizeof', 'NULL', 'true', 'false', 'include', 'define']),
  cpp: new Set(['return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'class', 'struct', 'using', 'namespace', 'const', 'static', 'auto', 'new', 'delete', 'template', 'typename', 'public', 'private', 'protected', 'true', 'false', 'nullptr', 'sizeof'])
};

const LANG_TYPES = new Set(['int', 'long', 'short', 'float', 'double', 'char', 'bool', 'boolean', 'void', 'String', 'string', 'vector', 'ArrayList', 'HashMap', 'HashSet', 'size_t', 'Math', 'System', 'Arrays', 'Collections', 'std']);

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlightCode(code, language) {
  if (!code) return '';
  const isPython = language === 'python';
  const keywords = LANG_KEYWORDS[language] || LANG_KEYWORDS.javascript;

  const pattern = isPython
    ? /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\s*\()|\b[A-Za-z_]\w*\b)/g
    : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#\s*(?:include|define)[^\n]*|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*(?=\s*\()|\b[A-Za-z_$][\w$]*\b)/gm;

  let result = '';
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(code)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(code.slice(lastIndex, match.index));
    }

    const tok = match[0];
    const escaped = escapeHtml(tok);

    if ((isPython && tok.startsWith('#')) || (!isPython && (tok.startsWith('//') || tok.startsWith('/*')))) {
      result += `<span class="hl-com">${escaped}</span>`;
    } else if (!isPython && /^\s*#\s*(?:include|define)/.test(tok)) {
      result += `<span class="hl-kw">${escaped}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      result += `<span class="hl-str">${escaped}</span>`;
    } else if (/^\d/.test(tok)) {
      result += `<span class="hl-num">${escaped}</span>`;
    } else if (keywords.has(tok)) {
      result += `<span class="hl-kw">${escaped}</span>`;
    } else if (LANG_TYPES.has(tok)) {
      result += `<span class="hl-type">${escaped}</span>`;
    } else if (code[match.index + tok.length] === '(' || /^\s*\(/.test(code.slice(match.index + tok.length, match.index + tok.length + 6))) {
      result += `<span class="hl-fn">${escaped}</span>`;
    } else {
      result += escaped;
    }

    lastIndex = match.index + tok.length;
  }

  if (lastIndex < code.length) {
    result += escapeHtml(code.slice(lastIndex));
  }

  // Ensure trailing newline renders properly inside <pre>
  return result + (code.endsWith('\n') ? ' ' : '');
}

// ============================================================================
// 11. Interactive Visual Complexity Graph (Canvas)
// ============================================================================

const CURVE_DEFS = [
  { key: 'O(1)',       label: 'O(1)',       color: '#10b981', fn: () => 1 },
  { key: 'O(log n)',   label: 'O(log n)',   color: '#06b6d4', fn: (n) => Math.log2(Math.max(1, n)) },
  { key: 'O(n)',       label: 'O(n)',       color: '#3b82f6', fn: (n) => n },
  { key: 'O(n log n)', label: 'O(n log n)', color: '#a855f7', fn: (n) => n * Math.log2(Math.max(1, n)) },
  { key: 'O(n²)',      label: 'O(n²)',      color: '#f59e0b', fn: (n) => n * n },
  { key: 'O(2ⁿ)',      label: 'O(2ⁿ)',      color: '#ef4444', fn: (n) => Math.pow(2, n) }
];

// Normalized visual curves (0..1) so every curve is crisp and distinguishable on one chart
function curveNormalized(key, t) {
  switch (key) {
    case 'O(1)':       return 0.04;
    case 'O(log n)':   return 0.04 + 0.16 * Math.log2(1 + t * 15) / 4;
    case 'O(n)':       return 0.04 + 0.42 * t;
    case 'O(n log n)': return 0.04 + 0.66 * (t * Math.log2(2 + t * 14) / Math.log2(16));
    case 'O(n²)':      return 0.04 + 0.88 * Math.pow(t, 1.85);
    case 'O(n³)':      return 0.04 + 0.92 * Math.pow(t, 2.65);
    case 'O(2ⁿ)':      return 0.04 + 0.94 * (Math.pow(2, t * 8) - 1) / (Math.pow(2, 8) - 1);
    default:           return 0.04 + 0.42 * t;
  }
}

function formatOps(val) {
  if (!Number.isFinite(val) || val > 1e15) return '∞';
  if (val >= 1e12) return `${(val / 1e12).toFixed(1)}T`;
  if (val >= 1e9)  return `${(val / 1e9).toFixed(1)}B`;
  if (val >= 1e6)  return `${(val / 1e6).toFixed(1)}M`;
  if (val >= 1e3)  return `${(val / 1e3).toFixed(1)}K`;
  return Math.round(val).toString();
}

let activeGraphKey = 'O(n)';
let activeMaxN = 20;
let hoverRatio = null;

function getActiveCurves() {
  const list = [...CURVE_DEFS];
  if (activeGraphKey === 'O(n³)') {
    list.splice(5, 0, { key: 'O(n³)', label: 'O(n³)', color: '#f97316', fn: (n) => n * n * n });
  }
  return list;
}

function renderLegend(curves) {
  const legend = document.getElementById('chartLegend');
  legend.innerHTML = curves.map((c) => `
    <span class="legend-item ${c.key === activeGraphKey ? 'active' : ''}">
      <span class="legend-swatch" style="background:${c.color}"></span>
      <span>${c.label}${c.key === activeGraphKey ? ' ★' : ''}</span>
    </span>
  `).join('');
}

function drawComplexityChart() {
  const canvas = document.getElementById('complexityChart');
  if (!canvas) return;

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const W = rect.width;
  const H = rect.height;
  const pad = { top: 22, right: 24, bottom: 38, left: 48 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  ctx.clearRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(148, 163, 184, 0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(pad.left + plotW, y);
    ctx.stroke();
  }
  for (let i = 0; i <= 4; i++) {
    const x = pad.left + (plotW * i) / 4;
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, pad.top + plotH);
    ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.25)' : 'rgba(148, 163, 184, 0.3)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  // Axis labels
  ctx.fillStyle = isLight ? '#475569' : '#94a3b8';
  ctx.font = '600 11px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Input Size (n = 1 … ${activeMaxN})`, pad.left + plotW / 2, H - 10);

  ctx.save();
  ctx.translate(16, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText('Operations (relative)', 0, 0);
  ctx.restore();

  // Tick numbers along X axis
  ctx.font = '500 10px JetBrains Mono, monospace';
  ctx.fillStyle = isLight ? '#64748b' : '#64748b';
  for (let i = 0; i <= 4; i++) {
    const x = pad.left + (plotW * i) / 4;
    const nTick = Math.max(1, Math.round((activeMaxN * i) / 4));
    ctx.fillText(String(nTick), x, pad.top + plotH + 15);
  }

  const curves = getActiveCurves();
  renderLegend(curves);

  const steps = 80;

  // Draw non-active curves first
  for (const c of curves) {
    if (c.key === activeGraphKey) continue;
    ctx.save();
    ctx.strokeStyle = c.color;
    ctx.globalAlpha = isLight ? 0.38 : 0.34;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = pad.left + t * plotW;
      const y = pad.top + plotH - curveNormalized(c.key, t) * plotH;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Draw highlighted active curve on top with glow + gradient fill
  const active = curves.find((c) => c.key === activeGraphKey) || curves[2];
  ctx.save();
  const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
  grad.addColorStop(0, hexToRgba(active.color, isLight ? 0.25 : 0.3));
  grad.addColorStop(1, hexToRgba(active.color, 0));

  ctx.beginPath();
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const x = pad.left + t * plotW;
    const y = pad.top + plotH - curveNormalized(active.key, t) * plotH;
    if (s === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = active.color;
  ctx.lineWidth = 3.2;
  ctx.shadowColor = active.color;
  ctx.shadowBlur = isLight ? 6 : 14;
  ctx.beginPath();
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const x = pad.left + t * plotW;
    const y = pad.top + plotH - curveNormalized(active.key, t) * plotH;
    if (s === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();

  // Badge on endpoint of active curve
  const endY = pad.top + plotH - curveNormalized(active.key, 1) * plotH;
  ctx.save();
  ctx.fillStyle = active.color;
  ctx.beginPath();
  ctx.arc(pad.left + plotW, endY, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '700 11px JetBrains Mono, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(active.label, pad.left + plotW - 10, Math.max(pad.top + 12, endY - 8));
  ctx.restore();

  // Hover crosshair
  if (hoverRatio !== null) {
    const hx = pad.left + hoverRatio * plotW;
    ctx.save();
    ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.28)' : 'rgba(226,232,240,0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(hx, pad.top);
    ctx.lineTo(hx, pad.top + plotH);
    ctx.stroke();
    ctx.restore();

    const activeY = pad.top + plotH - curveNormalized(active.key, hoverRatio) * plotH;
    ctx.save();
    ctx.fillStyle = active.color;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(hx, activeY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function hexToRgba(hex, alpha) {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ============================================================================
// 12. Application State, History & UI Wiring
// ============================================================================

const STORAGE_THEME_KEY = 'codex_analyzer_theme_v1';
const STORAGE_HISTORY_KEY = 'codex_analyzer_history_v1';

let lastAnalysis = null;

// DOM references (populated on DOMContentLoaded)
let els = {};

function bindDomElements() {
  els = {
    navbar: document.getElementById('navbar'),
    navLinks: document.getElementById('navLinks'),
    menuToggle: document.getElementById('menuToggle'),
    themeToggle: document.getElementById('themeToggle'),
    exploreExamplesBtn: document.getElementById('exploreExamplesBtn'),
    languageSelect: document.getElementById('languageSelect'),
    sampleSelect: document.getElementById('sampleSelect'),
    examplePills: document.querySelectorAll('.example-pill'),
    codeInput: document.getElementById('codeInput'),
    codeHighlight: document.getElementById('codeHighlight'),
    codeHighlightContent: document.getElementById('codeHighlightContent'),
    lineNumbers: document.getElementById('lineNumbers'),
    statusLang: document.getElementById('statusLang'),
    statusLines: document.getElementById('statusLines'),
    statusChars: document.getElementById('statusChars'),
    clearCodeBtn: document.getElementById('clearCodeBtn'),
    analyzeBtn: document.getElementById('analyzeBtn'),
    analysisLoader: document.getElementById('analysisLoader'),
    loaderStep: document.getElementById('loaderStep'),
    resultsSection: document.getElementById('resultsSection'),
    warningBanner: document.getElementById('warningBanner'),
    warningContent: document.getElementById('warningContent'),
    bigODisplay: document.getElementById('bigODisplay'),
    categoryBadge: document.getElementById('categoryBadge'),
    spaceBadge: document.getElementById('spaceBadge'),
    confidenceLabel: document.getElementById('confidenceLabel'),
    confidenceFill: document.getElementById('confidenceFill'),
    resultSummary: document.getElementById('resultSummary'),
    metricLoops: document.getElementById('metricLoops'),
    metricNested: document.getElementById('metricNested'),
    metricRecursion: document.getElementById('metricRecursion'),
    metricConditionals: document.getElementById('metricConditionals'),
    metaSequential: document.getElementById('metaSequential'),
    metaMaxDepth: document.getElementById('metaMaxDepth'),
    metaLog: document.getElementById('metaLog'),
    metaSorts: document.getElementById('metaSorts'),
    patternTags: document.getElementById('patternTags'),
    inputSizeSlider: document.getElementById('inputSizeSlider'),
    inputSizeValue: document.getElementById('inputSizeValue'),
    complexityChart: document.getElementById('complexityChart'),
    chartTooltip: document.getElementById('chartTooltip'),
    explanationText: document.getElementById('explanationText'),
    findingsList: document.getElementById('findingsList'),
    optimizationText: document.getElementById('optimizationText'),
    copyResultsBtn: document.getElementById('copyResultsBtn'),
    downloadReportBtn: document.getElementById('downloadReportBtn'),
    resetAnalysisBtn: document.getElementById('resetAnalysisBtn'),
    historyList: document.getElementById('historyList'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    toastContainer: document.getElementById('toastContainer'),
    yearNow: document.getElementById('yearNow')
  };
}

// Toast Helper
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
  els.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 260);
  }, 3000);
}

// Theme Management
function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME_KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(STORAGE_THEME_KEY, next);
  if (!els.resultsSection.classList.contains('hidden')) {
    drawComplexityChart();
  }
  showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} mode`, 'info');
}

// Editor Sync
function updateEditorView() {
  const code = els.codeInput.value;
  const lang = els.languageSelect.value;
  const lines = code.length === 0 ? 1 : code.split('\n').length;

  els.codeHighlightContent.innerHTML = highlightCode(code, lang);
  els.lineNumbers.textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
  els.statusLang.textContent = LANGUAGE_LABELS[lang] || lang;
  els.statusLines.textContent = `${code.length === 0 ? 0 : lines} line${lines === 1 ? '' : 's'}`;
  els.statusChars.textContent = `${code.length} char${code.length === 1 ? '' : 's'}`;
}

function syncEditorScroll() {
  els.codeHighlight.scrollTop = els.codeInput.scrollTop;
  els.codeHighlight.scrollLeft = els.codeInput.scrollLeft;
  els.lineNumbers.scrollTop = els.codeInput.scrollTop;
}

// Load Sample Code
function loadSample(sampleKey, silent = false) {
  const sample = SAMPLE_PROGRAMS[sampleKey];
  if (!sample) return;
  const lang = els.languageSelect.value;
  els.codeInput.value = sample[lang] || sample.javascript;
  els.sampleSelect.value = sampleKey;

  els.examplePills.forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.example === sampleKey);
  });

  updateEditorView();
  if (!silent) {
    showToast(`Loaded ${sample.label} (${LANGUAGE_LABELS[lang]})`, 'info');
  }
}

// Render Results
function renderResults(res) {
  lastAnalysis = res;
  activeGraphKey = res.graphKey;

  els.bigODisplay.textContent = res.bigO;
  els.categoryBadge.textContent = res.category;
  els.spaceBadge.textContent = `Space: ${res.spaceComplexity}`;
  els.confidenceLabel.textContent = `${res.confidenceLevel} (${res.confidenceScore}%)`;

  els.confidenceFill.style.width = `${res.confidenceScore}%`;
  els.confidenceFill.classList.remove('medium', 'low');
  if (res.confidenceLevel === 'Medium') els.confidenceFill.classList.add('medium');
  if (res.confidenceLevel === 'Low') els.confidenceFill.classList.add('low');

  els.resultSummary.textContent = res.summary;

  // Warnings
  if (res.warnings.length > 0) {
    els.warningContent.innerHTML = res.warnings.length === 1
      ? `<strong>Static Analysis Warning:</strong> ${escapeHtml(res.warnings[0])}`
      : `<strong>Static Analysis Warnings:</strong><ul style="margin:6px 0 0 18px;">${res.warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul>`;
    els.warningBanner.classList.remove('hidden');
  } else {
    els.warningBanner.classList.add('hidden');
  }

  // Breakdown Metrics
  els.metricLoops.textContent = String(res.metrics.loops);
  els.metricNested.textContent = String(res.metrics.nestedLoops);
  els.metricRecursion.textContent = String(res.metrics.recursiveFunctions);
  els.metricConditionals.textContent = String(res.metrics.conditionals);

  els.metaSequential.textContent = String(res.metrics.sequentialLoops);
  els.metaMaxDepth.textContent = String(res.metrics.maxDepth);
  els.metaLog.textContent = String(res.metrics.logPatterns);
  els.metaSorts.textContent = String(res.metrics.sorts);

  els.patternTags.innerHTML = res.patternTags
    .map((tag) => `<span class="pattern-tag">${escapeHtml(tag)}</span>`)
    .join('');

  // Explanation & findings
  els.explanationText.textContent = res.explanation;
  els.findingsList.innerHTML = res.findings
    .map((f) => `<li><span class="finding-line">L${f.line}</span><span>${escapeHtml(f.text)}</span></li>`)
    .join('');
  els.optimizationText.textContent = res.optimization;

  // Show dashboard & draw graph
  els.resultsSection.classList.remove('hidden');
  requestAnimationFrame(() => drawComplexityChart());
}

// Run Analysis with smooth loading feedback
function runAnalysis({ scrollToResults = true, saveHistory = true } = {}) {
  const code = els.codeInput.value;
  if (!code.trim()) {
    showToast('Please paste some code or choose a sample program first.', 'warning');
    els.codeInput.focus();
    return;
  }

  const lang = els.languageSelect.value;
  els.analyzeBtn.classList.add('loading');
  els.analyzeBtn.querySelector('.btn-label').textContent = 'Analyzing...';
  els.analysisLoader.classList.remove('hidden');
  els.resultsSection.classList.add('hidden');

  const steps = [
    'Stripping comments and tokenizing source code...',
    'Building loop scope tree and checking nesting...',
    'Detecting recursion and estimating Big O complexity...'
  ];
  let stepIdx = 0;
  els.loaderStep.textContent = steps[0];

  const stepTimer = setInterval(() => {
    stepIdx++;
    if (stepIdx < steps.length) {
      els.loaderStep.textContent = steps[stepIdx];
    }
  }, 130);

  setTimeout(() => {
    clearInterval(stepTimer);
    try {
      const result = analyzeCode(code, lang);
      els.analysisLoader.classList.add('hidden');
      els.analyzeBtn.classList.remove('loading');
      els.analyzeBtn.querySelector('.btn-label').textContent = 'Analyze Code';

      if (result.empty) {
        showToast('Editor is empty. Add code to analyze.', 'warning');
        return;
      }

      renderResults(result);
      if (saveHistory) saveToHistory(result);

      if (scrollToResults) {
        els.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      showToast(`Estimated complexity: ${result.bigO} (${result.category})`, 'success');
    } catch (err) {
      console.error('Analysis error:', err);
      els.analysisLoader.classList.add('hidden');
      els.analyzeBtn.classList.remove('loading');
      els.analyzeBtn.querySelector('.btn-label').textContent = 'Analyze Code';
      showToast('An unexpected error occurred during static analysis.', 'error');
    }
  }, 420);
}

// Report Formatting
function formatReportText(res) {
  const divider = '==================================================';
  const lines = [
    divider,
    'CodeX Analyzer — Static Time Complexity Report',
    divider,
    `Date: ${new Date().toLocaleString()}`,
    `Language: ${LANGUAGE_LABELS[res.language] || res.language}`,
    `Estimated Time Complexity: ${res.bigO}`,
    `Complexity Category: ${res.category}`,
    `Estimated Space Complexity: ${res.spaceComplexity}`,
    `Confidence: ${res.confidenceLevel} (${res.confidenceScore}%)`,
    '',
    '--- Analysis Breakdown ---',
    `Loops Detected: ${res.metrics.loops}`,
    `Nested Loops: ${res.metrics.nestedLoops}`,
    `Sequential Loops: ${res.metrics.sequentialLoops}`,
    `Max Nesting Depth: ${res.metrics.maxDepth}`,
    `Recursive Functions: ${res.metrics.recursiveFunctions}`,
    `Conditionals Detected: ${res.metrics.conditionals}`,
    `Logarithmic Patterns: ${res.metrics.logPatterns}`,
    `Built-in Sort Calls: ${res.metrics.sorts}`,
    '',
    '--- Explanation ---',
    res.explanation,
    '',
    '--- Detected Patterns & Evidence ---',
    ...res.findings.map((f) => `[Line ${f.line}] ${f.text}`),
    ''
  ];

  if (res.warnings.length > 0) {
    lines.push('--- Warnings ---', ...res.warnings.map((w) => `! ${w}`), '');
  }

  lines.push(
    '--- Performance Insight ---',
    res.optimization,
    '',
    '--- Disclaimer ---',
    'CodeX Analyzer is a static estimation tool, not a complete compiler or formal complexity proof.',
    '',
    '--- Analyzed Source Code ---',
    res.code
  );
  return lines.join('\n');
}

async function copyResults() {
  if (!lastAnalysis) {
    showToast('Run an analysis first to copy results.', 'warning');
    return;
  }
  const text = formatReportText(lastAnalysis);
  try {
    await navigator.clipboard.writeText(text);
    showToast('Analysis report copied to clipboard!', 'success');
  } catch {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    tmp.remove();
    showToast('Analysis report copied to clipboard!', 'success');
  }
}

function downloadReport() {
  if (!lastAnalysis) {
    showToast('Run an analysis first to download a report.', 'warning');
    return;
  }
  const content = formatReportText(lastAnalysis);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeO = lastAnalysis.bigO.replace(/[^a-zA-Z0-9]/g, '');
  a.href = url;
  a.download = `codex-complexity-report-${safeO || 'analysis'}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Report downloaded as TXT.', 'success');
}

function resetAnalysis() {
  lastAnalysis = null;
  els.resultsSection.classList.add('hidden');
  els.analysisLoader.classList.add('hidden');
  els.warningBanner.classList.add('hidden');
  els.examplePills.forEach((p) => p.classList.remove('active'));
  els.sampleSelect.value = '';
  showToast('Analysis results reset.', 'info');
}

// History (localStorage)
function getHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setHistory(items) {
  try {
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(items));
  } catch (err) {
    console.warn('Could not save history:', err);
  }
}

function saveToHistory(res) {
  const items = getHistory();
  const snippetLine = (res.code.split('\n').find((l) => l.trim().length > 0) || '').trim().slice(0, 64);
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
    language: res.language,
    bigO: res.bigO,
    category: res.category,
    snippet: snippetLine,
    code: res.code
  };

  // Deduplicate exact latest match
  const filtered = items.filter((it) => !(it.code === entry.code && it.language === entry.language));
  filtered.unshift(entry);
  setHistory(filtered.slice(0, 12));
  renderHistory();
}

function renderHistory() {
  const items = getHistory();
  if (items.length === 0) {
    els.historyList.innerHTML = '<div class="history-empty">No analyses saved yet. Run your first analysis above to build history.</div>';
    return;
  }

  els.historyList.innerHTML = items.map((item) => `
    <div class="history-item" data-id="${escapeHtml(item.id)}" role="button" tabindex="0">
      <div class="history-item-top">
        <span class="history-o">${escapeHtml(item.bigO)}</span>
        <span class="history-lang">${escapeHtml(LANGUAGE_LABELS[item.language] || item.language)}</span>
      </div>
      <div class="history-snippet">${escapeHtml(item.snippet || '(code snippet)')}</div>
      <div class="history-item-footer">
        <span>${escapeHtml(item.timestamp)}</span>
        <button type="button" class="history-delete" data-delete-id="${escapeHtml(item.id)}" aria-label="Delete history item">✕</button>
      </div>
    </div>
  `).join('');

  els.historyList.querySelectorAll('.history-item').forEach((card) => {
    const id = card.dataset.id;
    card.addEventListener('click', (e) => {
      if (e.target.closest('.history-delete')) return;
      const found = getHistory().find((it) => it.id === id);
      if (!found) return;
      els.languageSelect.value = found.language;
      els.codeInput.value = found.code;
      els.sampleSelect.value = '';
      els.examplePills.forEach((p) => p.classList.remove('active'));
      updateEditorView();
      const result = analyzeCode(found.code, found.language);
      renderResults(result);
      els.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`Restored ${found.bigO} analysis from history.`, 'info');
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  els.historyList.querySelectorAll('.history-delete').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const delId = btn.dataset.deleteId;
      setHistory(getHistory().filter((it) => it.id !== delId));
      renderHistory();
      showToast('Removed item from history.', 'info');
    });
  });
}

// Chart Hover Tooltip
function initChartInteractions() {
  const canvas = els.complexityChart;
  const tooltip = els.chartTooltip;

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const padLeft = 48;
    const padRight = 24;
    const plotW = rect.width - padLeft - padRight;
    const x = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, (x - padLeft) / plotW));
    hoverRatio = ratio;
    drawComplexityChart();

    const nVal = Math.max(1, Math.round(1 + ratio * (activeMaxN - 1)));
    const curves = getActiveCurves();
    tooltip.innerHTML = `
      <div class="tooltip-title">Input size n = ${nVal}</div>
      ${curves.map((c) => `
        <div class="tooltip-row ${c.key === activeGraphKey ? 'active-curve' : ''}">
          <span style="color:${c.color}">${c.label}</span>
          <span>${formatOps(c.fn(nVal))} ops</span>
        </div>
      `).join('')}
    `;

    tooltip.classList.remove('hidden');
    const tipX = x + 16 + tooltip.offsetWidth > rect.width ? x - tooltip.offsetWidth - 12 : x + 16;
    tooltip.style.left = `${Math.max(8, tipX)}px`;
    tooltip.style.top = '18px';
  });

  canvas.addEventListener('mouseleave', () => {
    hoverRatio = null;
    tooltip.classList.add('hidden');
    drawComplexityChart();
  });

  els.inputSizeSlider.addEventListener('input', () => {
    activeMaxN = parseInt(els.inputSizeSlider.value, 10);
    els.inputSizeValue.textContent = String(activeMaxN);
    drawComplexityChart();
  });
}

// Navigation & Scroll Spy
function initNavigation() {
  els.menuToggle.addEventListener('click', () => {
    const expanded = els.menuToggle.getAttribute('aria-expanded') === 'true';
    els.menuToggle.setAttribute('aria-expanded', String(!expanded));
    els.navLinks.classList.toggle('open', !expanded);
  });

  els.navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      els.navLinks.classList.remove('open');
      els.menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('scroll', () => {
    els.navbar.classList.toggle('scrolled', window.scrollY > 12);
    const sections = ['home', 'analyzer', 'documentation', 'about'];
    let current = 'home';
    for (const id of sections) {
      const sec = document.getElementById(id);
      if (sec && sec.getBoundingClientRect().top <= 140) {
        current = id;
      }
    }
    els.navLinks.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });
}

// ============================================================================
// 13. Initialize App
// ============================================================================

function init() {
  bindDomElements();
  initTheme();
  initNavigation();
  initChartInteractions();

  if (els.yearNow) {
    els.yearNow.textContent = String(new Date().getFullYear());
  }

  // Load initial default example (Binary Search) silently so editor looks alive
  loadSample('binary', true);
  renderHistory();

  // Events
  els.themeToggle.addEventListener('click', toggleTheme);

  els.exploreExamplesBtn.addEventListener('click', () => {
    document.getElementById('examplesStrip').scrollIntoView({ behavior: 'smooth', block: 'center' });
    els.sampleSelect.focus();
  });

  els.languageSelect.addEventListener('change', () => {
    const selectedSample = els.sampleSelect.value;
    if (selectedSample && SAMPLE_PROGRAMS[selectedSample]) {
      loadSample(selectedSample, false);
    } else {
      updateEditorView();
      showToast(`Language set to ${LANGUAGE_LABELS[els.languageSelect.value]}`, 'info');
    }
  });

  els.sampleSelect.addEventListener('change', () => {
    if (els.sampleSelect.value) {
      loadSample(els.sampleSelect.value, false);
    }
  });

  els.examplePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      loadSample(pill.dataset.example, false);
      runAnalysis({ scrollToResults: true, saveHistory: true });
    });
  });

  els.codeInput.addEventListener('input', () => {
    updateEditorView();
    // Clear active sample pill if user edits manually
    els.examplePills.forEach((p) => p.classList.remove('active'));
  });
  els.codeInput.addEventListener('scroll', syncEditorScroll);

  // Tab indentation & Ctrl/Cmd + Enter shortcut
  els.codeInput.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runAnalysis({ scrollToResults: true, saveHistory: true });
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = els.codeInput.selectionStart;
      const end = els.codeInput.selectionEnd;
      const indent = els.languageSelect.value === 'python' ? '    ' : '  ';
      els.codeInput.value = els.codeInput.value.slice(0, start) + indent + els.codeInput.value.slice(end);
      els.codeInput.selectionStart = els.codeInput.selectionEnd = start + indent.length;
      updateEditorView();
    }
  });

  els.clearCodeBtn.addEventListener('click', () => {
    els.codeInput.value = '';
    els.sampleSelect.value = '';
    els.examplePills.forEach((p) => p.classList.remove('active'));
    updateEditorView();
    els.codeInput.focus();
    showToast('Editor cleared.', 'info');
  });

  els.analyzeBtn.addEventListener('click', () => runAnalysis({ scrollToResults: true, saveHistory: true }));
  els.copyResultsBtn.addEventListener('click', copyResults);
  els.downloadReportBtn.addEventListener('click', downloadReport);
  els.resetAnalysisBtn.addEventListener('click', resetAnalysis);

  els.clearHistoryBtn.addEventListener('click', () => {
    setHistory([]);
    renderHistory();
    showToast('Analysis history cleared.', 'info');
  });

  window.addEventListener('resize', () => {
    if (!els.resultsSection.classList.contains('hidden')) {
      drawComplexityChart();
    }
  });
}

// Export analysis engine cleanly for automated testing if loaded in Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { analyzeCode, SAMPLE_PROGRAMS };
} else {
  document.addEventListener('DOMContentLoaded', init);
}
