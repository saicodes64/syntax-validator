# TOC Syntax Validator - PDA-Based Context-Free Grammar Validator

## 📚 Academic Project Overview

This project implements a **Theory of Computation (TOC)** based syntax validator that demonstrates practical applications of:
- **Pushdown Automata (PDA)**
- **Context-Free Grammar (CFG)**
- **Stack-based parsing algorithms**
- **Compiler design principles**

The tool provides a real-time syntax validation system similar to modern IDE compilers and online coding platforms like LeetCode.

---

## 🎯 Project Objectives

1. **Demonstrate PDA Implementation**: Show how pushdown automata work in practice using stack operations
2. **Apply CFG Rules**: Implement context-free grammar rules for bracket matching and nesting
3. **Real-world Application**: Build a practical tool that mimics compiler syntax checking
4. **User-Friendly Interface**: Create an interactive frontend for immediate feedback

---

## 🔧 Technical Architecture

### Core Components

#### 1. **Pushdown Automata (PDA) Engine**
```
Stack-based validation system:
- Push: When opening brackets are encountered
- Pop: When matching closing brackets are found
- Error: When mismatches or imbalances occur
```

#### 2. **Context-Free Grammar Rules**
The validator implements the following CFG productions:

```
S → { S } | [ S ] | ( S ) | SS | ε

Where:
- S = Valid syntax
- Terminals: {, }, [, ], (, )
- Nonterminal: S
- ε = empty string
```

#### 3. **State Machine**
Tracks multiple states during parsing:
- `inSingleQuote`: Inside single-quoted string
- `inDoubleQuote`: Inside double-quoted string
- `inBlockComment`: Inside block comment
- `inLineComment`: Inside line comment

---

## ✨ Features

### Syntax Validation Rules

| Rule | Description | Example |
|------|-------------|---------|
| **Bracket Matching** | All opening brackets must have corresponding closing brackets | `{ }`, `[ ]`, `( )` |
| **Proper Nesting** | Brackets must be correctly nested, no crossing | `{[()]}` ✓ `{[(])}` ✗ |
| **Quote Balance** | Single and double quotes must be balanced | `"text"` ✓ `"text` ✗ |
| **Comment Syntax** | Correctly formatted line and block comments | `//` and `/* */` |
| **String Handling** | Escaped characters in strings handled properly | `"He said \"Hi\""` |

### Error Detection

The validator detects and reports:
- **Unclosed brackets** with line numbers
- **Unmatched closing brackets**
- **Mismatched bracket types** (e.g., opening `{` but closing `]`)
- **Unclosed quotes** (single or double)
- **Line-by-line error tracking**

---

## 🚀 How to Use

### Running the Application

1. **Open the HTML file** in any modern web browser (Chrome, Firefox, Safari, Edge)
2. **Paste or type code** in the left editor panel
3. **Click "Validate Syntax"** or press `Ctrl/Cmd + Enter`
4. **View results** in the right feedback panel

### Example Test Cases

#### ✅ Valid Code
```javascript
function test() {
  let x = [1, 2, 3];
  return {a: x};
}
```

#### ❌ Invalid Code - Unclosed Bracket
```javascript
function test() {
  let x = [1, 2, 3;
  return {a: x};
}
// Error: Unclosed bracket '[' on line 2
```

#### ❌ Invalid Code - Mismatched Brackets
```javascript
function test() {
  let x = [1, 2, 3};
  return {a: x];
}
// Error: Mismatched brackets on line 2
```

#### ❌ Invalid Code - Unclosed String
```javascript
let message = "Hello World;
console.log(message);
// Error: Unclosed double quote on line 1
```

---

## 🧠 Theory of Computation Concepts

### 1. Pushdown Automata (PDA)

The validator implements a **Deterministic PDA (DPDA)** with:

**Components:**
- **Q (States)**: Normal, InString, InComment
- **Σ (Input Alphabet)**: All characters in source code
- **Γ (Stack Alphabet)**: `{`, `}`, `[`, `]`, `(`, `)`
- **δ (Transition Function)**: Implemented in the validation logic
- **q₀ (Initial State)**: Normal parsing state
- **Z₀ (Initial Stack Symbol)**: Empty stack
- **F (Final States)**: Valid syntax (empty stack + no errors)

**Stack Operations:**
```
Push(symbol):  stack.push({char, index, line})
Pop():         stack.pop()
Peek():        stack[stack.length - 1]
IsEmpty():     stack.length === 0
```

### 2. Context-Free Grammar (CFG)

The bracket matching follows CFG rules:

```
Grammar G = (V, Σ, R, S)

V = {S}           // Non-terminals
Σ = {(, ), [, ], {, }}  // Terminals
S = Start symbol

Rules (R):
S → { S }
S → [ S ]
S → ( S )
S → S S
S → ε
```

**Why CFG?**
- Bracket matching requires a stack (cannot be done with FSM)
- Nested structures are context-free
- PDA is the automaton that recognizes CFG languages

### 3. Compiler Design Connection

This validator simulates the **Lexical Analysis** and **Syntax Analysis** phases:

```
Source Code
    ↓
[Lexical Analysis] ← Tokenization
    ↓
[Syntax Analysis] ← This validator (PDA)
    ↓
[Semantic Analysis]
    ↓
Code Generation
```

---

## 📊 Algorithm Explanation

### Validation Algorithm (Pseudocode)

```
Algorithm: PDA_Validate(code)
Input: Source code string
Output: Validation result {valid, errors}

1. Initialize:
   - stack ← empty
   - errors ← empty list
   - state flags ← all false

2. For each character c in code:
   
   a. Handle Comments:
      - Skip line comments (//)
      - Track block comments (/* */)
   
   b. Handle Strings:
      - Toggle quote state for " and '
      - Respect escape sequences (\")
   
   c. Process Brackets (if not in string/comment):
      - If c is opening bracket:
          * PUSH(stack, {c, position, line})
      
      - If c is closing bracket:
          * If stack.isEmpty():
              → Add "unmatched closing" error
          * Else:
              → top ← POP(stack)
              → If top.bracket ≠ matching(c):
                  → Add "mismatched" error

3. After processing all characters:
   - If stack not empty:
       → Add "unclosed bracket" errors for each
   - If in quote state:
       → Add "unclosed quote" error

4. Return {valid: errors.isEmpty(), errors}
```

### Time Complexity
- **O(n)** where n = length of source code
- Single pass through the input
- Constant time stack operations

### Space Complexity
- **O(d)** where d = maximum nesting depth
- Stack size bounded by deepest nesting level

---

## 🎨 User Interface

### Design Principles

- **Modern IDE Aesthetic**: Dark theme with cyan/blue accents
- **Split Layout**: Editor on left, feedback on right (like LeetCode)
- **Real-time Feedback**: Immediate error reporting with line numbers
- **Responsive Design**: Works on desktop, tablet, and mobile

### Color Scheme

| Variable | Color | Usage |
|----------|-------|-------|
| `--primary-cyan` | #00f5ff | Main accents, headings |
| `--secondary-cyan` | #00d4ff | Secondary elements |
| `--primary-blue` | #0066cc | Borders, buttons |
| `--dark-blue` | #003d7a | Gradients, backgrounds |
| `--neon-cyan` | #00ffff | Glowing effects |

---

## 🧪 Test Cases for Demonstration

### Test Case 1: Balanced Brackets
```javascript
// Input
let arr = [[1, 2], [3, 4]];

// Expected: ✅ Valid
// PDA Stack: Empty at end
```

### Test Case 2: Nested Structures
```javascript
// Input
function outer() {
  function inner() {
    return {data: [1, 2, 3]};
  }
}

// Expected: ✅ Valid
// PDA Stack: Properly pushed and popped
```

### Test Case 3: Unmatched Bracket
```javascript
// Input
let x = [1, 2,