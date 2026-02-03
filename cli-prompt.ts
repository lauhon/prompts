#!/usr/bin/env bun
/**
 * CLI Prompt Tool for VS Code Agent Mode
 *
 * This script enables the VS Code agent to ask questions via the terminal
 * instead of in the chat interface.
 *
 * Features:
 * - Single-line input: Type your response and press Enter
 * - Multi-line input: Press Enter twice (empty line) to submit
 *
 * Usage: bun cli-prompt.ts "Your question here"
 */

const args = Bun.argv.slice(2);
const question = args.join(" ") || "Please provide input:";

// ANSI color codes for better visibility
const CYAN = "\x1b[36m";
const YELLOW = "\x1b[33m";
const GREEN = "\x1b[32m";
const DIM = "\x1b[2m";
const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";

// Print a visual separator and the question
console.log(`\n${CYAN}${"─".repeat(60)}${RESET}`);
console.log(`${BOLD}${YELLOW}🤖 AGENT QUESTION:${RESET}`);
console.log(`${CYAN}${question}${RESET}`);
console.log(`${CYAN}${"─".repeat(60)}${RESET}`);
console.log(`${GREEN}▶ Your answer ${DIM}(press Enter twice for multi-line):${RESET}`);

// Read user input from stdin - supports multi-line
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const lines: string[] = [];
let emptyLineCount = 0;

const answer = await new Promise<string>((resolve) => {
  rl.on("line", (line: string) => {
    if (line === "") {
      emptyLineCount++;
      if (emptyLineCount >= 1 && lines.length > 0) {
        // Empty line after content = submit
        rl.close();
        resolve(lines.join("\n").trim());
        return;
      }
      // First empty line with no content yet - ignore
      return;
    }
    
    emptyLineCount = 0;
    lines.push(line);
  });

  rl.on("close", () => {
    resolve(lines.join("\n").trim());
  });
});

// Output the answer in a parseable format
console.log(`\n${CYAN}${"─".repeat(60)}${RESET}`);
console.log(`${BOLD}${GREEN}✓ USER RESPONSE:${RESET} ${answer.replace(/\n/g, "\n  ")}`);
console.log(`${CYAN}${"─".repeat(60)}${RESET}\n`);

// Exit cleanly
process.exit(0);
