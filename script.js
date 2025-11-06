class PDAValidator {
    constructor() {
        this.stack = [];
        this.errors = [];
        this.bracketMap = { ')': '(', ']': '[', '}': '{' };
        this.openBrackets = new Set(['(', '[', '{']);
        this.closeBrackets = new Set([')', ']', '}']);
    }

    validate(code) {
        this.stack = [];
        this.errors = [];
        let inLineComment = false;
        let inBlockComment = false;
        let inSingleQuote = false;
        let inDoubleQuote = false;
        let i = 0;

        while (i < code.length) {
            const char = code[i];
            const nextChar = i + 1 < code.length ? code[i + 1] : '';
            const prevChar = i > 0 ? code[i - 1] : '';

            // Handle line comments
            if (!inBlockComment && !inSingleQuote && !inDoubleQuote && char === '/' && nextChar === '/') {
                const lineEnd = code.indexOf('\n', i);
                i = lineEnd === -1 ? code.length : lineEnd;
                continue;
            }

            // Handle block comments
            if (!inLineComment && !inSingleQuote && !inDoubleQuote) {
                if (char === '/' && nextChar === '*') {
                    inBlockComment = true;
                    i += 2;
                    continue;
                }
                if (inBlockComment && char === '*' && nextChar === '/') {
                    inBlockComment = false;
                    i += 2;
                    continue;
                }
            }

            if (inBlockComment) {
                i++;
                continue;
            }

            // Handle quotes
            if (char === '"' && prevChar !== '\\') {
                inDoubleQuote = !inDoubleQuote;
            } else if (char === "'" && prevChar !== '\\') {
                inSingleQuote = !inSingleQuote;
            }

            // PDA Stack operations for brackets
            if (!inSingleQuote && !inDoubleQuote && !inBlockComment) {
                if (this.openBrackets.has(char)) {
                    this.stack.push({ char, index: i, line: this.getLineNumber(code, i) });
                } else if (this.closeBrackets.has(char)) {
                    if (this.stack.length === 0) {
                        this.errors.push({
                            type: 'Unmatched closing bracket',
                            char: char,
                            index: i,
                            line: this.getLineNumber(code, i)
                        });
                    } else {
                        const top = this.stack[this.stack.length - 1];
                        if (this.bracketMap[char] === top.char) {
                            this.stack.pop();
                        } else {
                            this.errors.push({
                                type: 'Mismatched brackets',
                                expected: this.bracketMap[char],
                                found: char,
                                line: this.getLineNumber(code, i)
                            });
                        }
                    }
                }
            }

            i++;
        }

        // Check for unclosed quotes
        if (inSingleQuote) {
            this.errors.push({ type: 'Unclosed single quote', line: this.getLineNumber(code, i) });
        }
        if (inDoubleQuote) {
            this.errors.push({ type: 'Unclosed double quote', line: this.getLineNumber(code, i) });
        }

        // Check for unclosed brackets
        while (this.stack.length > 0) {
            const unclosed = this.stack.pop();
            this.errors.push({
                type: 'Unclosed bracket',
                char: unclosed.char,
                line: unclosed.line
            });
        }

        return {
            valid: this.errors.length === 0,
            errors: this.errors,
            stackSize: this.stack.length
        };
    }

    getLineNumber(code, index) {
        return code.substring(0, index).split('\n').length;
    }
}

function validateCode() {
    const code = document.getElementById('codeInput').value;
    const feedbackDiv = document.getElementById('feedback');

    if (!code.trim()) {
        feedbackDiv.innerHTML = `
            <div class="empty-state">
                <div>⚠️ Please enter some code to validate</div>
            </div>
        `;
        return;
    }

    const validator = new PDAValidator();
    const result = validator.validate(code);

    if (result.valid) {
        feedbackDiv.innerHTML = `
            <div class="status success">
                <span class="status-icon">✓</span>
                <div class="status-message">
                    <strong>Syntax Valid!</strong><br>
                    All brackets are matched and properly nested.
                </div>
            </div>
        `;
    } else {
        let errorHTML = `
            <div class="status error">
                <span class="status-icon">✗</span>
                <div class="status-message">
                    <strong>Syntax Errors Found</strong><br>
                    ${result.errors.length} error${result.errors.length !== 1 ? 's' : ''} detected
                </div>
            </div>
            <div class="error-list">
        `;

        result.errors.forEach((error, idx) => {
            errorHTML += `<div class="error-item">
                <strong>Error ${idx + 1}:</strong> ${error.type}
                <div class="detail-row">
                    Line: <strong>${error.line}</strong>`;

            if (error.char) errorHTML += ` | Bracket: <strong>${error.char}</strong>`;
            if (error.expected) errorHTML += ` | Expected: <strong>${error.expected}</strong>`;
            if (error.found) errorHTML += ` | Found: <strong>${error.found}</strong>`;

            errorHTML += `</div>
            </div>`;
        });

        errorHTML += `</div>`;
        feedbackDiv.innerHTML = errorHTML;
    }
}

function clearCode() {
    document.getElementById('codeInput').value = '';
    document.getElementById('feedback').innerHTML = `
        <div class="empty-state">
            <div>👉 Paste your code and click "Validate Syntax"</div>
        </div>
    `;
}

// Allow Enter+Ctrl/Cmd to validate
document.getElementById('codeInput').addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        validateCode();
    }
});