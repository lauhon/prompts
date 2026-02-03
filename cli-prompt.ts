#!/usr/bin/env bun
/**
 * CLI Prompt Tool for VS Code Agent Mode
 *
 * This script enables the VS Code agent to ask questions via the terminal
 * instead of in the chat interface.
 *
 * Usage: bun .github/scripts/cli-prompt.ts "Your question here"
 */

const args = Bun.argv.slice(2);
const question = args.join(" ") || "Please provide input:";

// ANSI color codes for better visibility
const CYAN = "\x1b[36m";
const YELLOW = "\x1b[33m";
const GREEN = "\x1b[32m";
const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";

// Print a visual separator and the question
console.log(`\n${CYAN}${"─".repeat(60)}${RESET}`);
console.log(`${BOLD}${YELLOW}🤖 AGENT QUESTION:${RESET}`);
console.log(`${CYAN}${question}${RESET}`);
console.log(`${CYAN}${"─".repeat(60)}${RESET}`);
console.log(`${GREEN}▶ Your answer:${RESET}`);

// Read user input from stdin
const prompt = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

const answer = await new Promise<string>((resolve) => {
  prompt.question("", (input: string) => {
    prompt.close();
    resolve(input.trim());
  });
});

// Output the answer in a parseable format
console.log(`\n${CYAN}${"─".repeat(60)}${RESET}`);
console.log(`${BOLD}${GREEN}✓ USER RESPONSE:${RESET} ${answer}`);
console.log(`${CYAN}${"─".repeat(60)}${RESET}\n`);

// Exit cleanly
process.exit(0);
