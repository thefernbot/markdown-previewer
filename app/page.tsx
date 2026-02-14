"use client";

import { useState, useCallback, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Button } from "@/components/ui/button";
import {
  Copy,
  Check,
  FileText,
  Code,
  BookOpen,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const TEMPLATES = {
  readme: `# Project Name

A brief description of what this project does and who it's for.

## Features

- Feature one
- Feature two
- Feature three

## Installation

\`\`\`bash
npm install my-project
cd my-project
npm start
\`\`\`

## Usage

\`\`\`javascript
import { myFunction } from 'my-project';

const result = myFunction('hello');
console.log(result);
\`\`\`

## API Reference

### myFunction(input)

| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| \`input\`   | \`string\` | **Required**. The input value |

Returns: \`string\`

## License

MIT
`,
  blogPost: `# Blog Post Title

*Published on February 14, 2026*

## Introduction

Start with a hook that captures attention. Explain what readers will learn.

## Main Point One

Elaborate on your first key point. Use examples:

> "A great quote that supports your argument."

### Supporting Details

- Detail one
- Detail two
- Detail three

## Code Example

Here's a practical example:

\`\`\`typescript
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

console.log(greet("World"));
\`\`\`

## Conclusion

Summarize the key takeaways. Include a call to action.

---

*Thanks for reading!*
`,
  notes: `# Meeting Notes

**Date:** February 14, 2026  
**Attendees:** Alice, Bob, Charlie

## Agenda

1. Project status update
2. Technical decisions
3. Next steps

## Discussion

### Project Status

- [x] Backend API complete
- [x] Database schema finalized
- [ ] Frontend integration
- [ ] Testing

### Technical Decisions

Made the following decisions:

| Topic | Decision | Owner |
|-------|----------|-------|
| Auth | Use JWT tokens | Alice |
| Database | PostgreSQL | Bob |
| Hosting | Vercel | Charlie |

### Blockers

> Waiting on API documentation from external team

## Action Items

1. **Alice** - Complete auth implementation by Monday
2. **Bob** - Set up database migrations
3. **Charlie** - Configure deployment pipeline

## Next Meeting

February 21, 2026 at 2:00 PM
`,
};

const CHEATSHEET = [
  { syntax: "# Heading 1", description: "Large heading" },
  { syntax: "## Heading 2", description: "Medium heading" },
  { syntax: "**bold**", description: "Bold text" },
  { syntax: "*italic*", description: "Italic text" },
  { syntax: "~~strikethrough~~", description: "Strikethrough" },
  { syntax: "[link](url)", description: "Hyperlink" },
  { syntax: "![alt](url)", description: "Image" },
  { syntax: "`code`", description: "Inline code" },
  { syntax: "```lang", description: "Code block" },
  { syntax: "> quote", description: "Blockquote" },
  { syntax: "- item", description: "Unordered list" },
  { syntax: "1. item", description: "Ordered list" },
  { syntax: "- [ ] task", description: "Task list" },
  { syntax: "| a | b |", description: "Table" },
  { syntax: "---", description: "Horizontal rule" },
];

const DEFAULT_CONTENT = `# Welcome to Markdown Previewer

Start typing on the left to see your markdown rendered in real-time.

## Features

- **Live Preview** - See changes instantly as you type
- **Syntax Highlighting** - Code blocks are beautifully highlighted
- **GitHub Flavored Markdown** - Tables, task lists, and more
- **Copy HTML** - Export rendered HTML with one click

## Try Some Markdown

Here's some **bold text** and *italic text*. You can also use ~~strikethrough~~.

### Code Blocks

Inline code: \`const x = 42;\`

Multi-line with syntax highlighting:

\`\`\`javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // 55
\`\`\`

### Lists

- Item one
- Item two
  - Nested item
- Item three

Task list:

- [x] Write markdown
- [x] Preview output
- [ ] Copy HTML

### Tables

| Name | Type | Default |
|------|------|---------|
| size | string | "md" |
| color | string | "blue" |
| disabled | boolean | false |

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

### Links and Images

Check out [GitHub](https://github.com) for more.

---

*Happy writing!*
`;

export default function Home() {
  const [markdown, setMarkdown] = useState(DEFAULT_CONTENT);
  const [copied, setCopied] = useState(false);
  const [showCheatsheet, setShowCheatsheet] = useState(false);

  const handleCopyHtml = useCallback(async () => {
    const previewElement = document.getElementById("preview-content");
    if (previewElement) {
      await navigator.clipboard.writeText(previewElement.innerHTML);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  const handleCopyMarkdown = useCallback(async () => {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [markdown]);

  const loadTemplate = useCallback((templateKey: keyof typeof TEMPLATES) => {
    setMarkdown(TEMPLATES[templateKey]);
  }, []);

  const wordCount = useMemo(() => {
    const words = markdown.trim().split(/\s+/).filter(Boolean).length;
    const chars = markdown.length;
    return { words, chars };
  }, [markdown]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6" />
            <h1 className="text-xl font-semibold">Markdown Previewer</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground mr-4">
              {wordCount.words} words, {wordCount.chars} chars
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCheatsheet(!showCheatsheet)}
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Reference
              {showCheatsheet ? (
                <ChevronUp className="w-4 h-4 ml-2" />
              ) : (
                <ChevronDown className="w-4 h-4 ml-2" />
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Cheatsheet */}
      {showCheatsheet && (
        <div className="border-b border-border bg-muted/50 px-6 py-4">
          <div className="max-w-[1800px] mx-auto">
            <div className="flex flex-wrap gap-4">
              {CHEATSHEET.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <code className="bg-muted px-2 py-0.5 rounded font-mono text-xs">
                    {item.syntax}
                  </code>
                  <span className="text-muted-foreground">
                    {item.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="border-b border-border px-6 py-3 bg-muted/30">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground mr-2">
              Templates:
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadTemplate("readme")}
            >
              README
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadTemplate("blogPost")}
            >
              Blog Post
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadTemplate("notes")}
            >
              Meeting Notes
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleCopyMarkdown}>
              <Code className="w-4 h-4 mr-2" />
              Copy MD
            </Button>
            <Button variant="default" size="sm" onClick={handleCopyHtml}>
              {copied ? (
                <Check className="w-4 h-4 mr-2" />
              ) : (
                <Copy className="w-4 h-4 mr-2" />
              )}
              {copied ? "Copied!" : "Copy HTML"}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex min-h-0">
        {/* Editor */}
        <div className="w-1/2 border-r border-border flex flex-col">
          <div className="px-4 py-2 border-b border-border bg-muted/30">
            <span className="text-sm font-medium text-muted-foreground">
              Markdown
            </span>
          </div>
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="flex-1 p-6 font-mono text-sm bg-background resize-none focus:outline-none"
            placeholder="Type your markdown here..."
            spellCheck={false}
          />
        </div>

        {/* Preview */}
        <div className="w-1/2 flex flex-col">
          <div className="px-4 py-2 border-b border-border bg-muted/30">
            <span className="text-sm font-medium text-muted-foreground">
              Preview
            </span>
          </div>
          <div
            id="preview-content"
            className="flex-1 p-6 overflow-auto prose prose-neutral dark:prose-invert max-w-none"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code(props) {
                  const { children, className, ...rest } = props;
                  const match = /language-(\w+)/.exec(className || "");
                  const isInline = !match && !className;
                  return isInline ? (
                    <code
                      className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono"
                      {...rest}
                    >
                      {children}
                    </code>
                  ) : (
                    <SyntaxHighlighter
                      style={oneDark}
                      language={match ? match[1] : "text"}
                      PreTag="div"
                      className="rounded-lg !my-4"
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  );
                },
                a: ({ children, href }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-4 hover:text-primary/80"
                  >
                    {children}
                  </a>
                ),
                table: ({ children }) => (
                  <div className="overflow-x-auto my-4">
                    <table className="w-full border-collapse border border-border">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="border border-border bg-muted px-4 py-2 text-left font-semibold">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border border-border px-4 py-2">{children}</td>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-primary/50 pl-4 italic text-muted-foreground my-4">
                    {children}
                  </blockquote>
                ),
                ul: ({ children }) => {
                  // Check if it's a task list
                  const isTaskList = children?.toString().includes("checkbox");
                  return (
                    <ul
                      className={`my-4 ${isTaskList ? "list-none pl-0" : "list-disc pl-6"}`}
                    >
                      {children}
                    </ul>
                  );
                },
                li: ({ children, ...props }) => {
                  // Check for task list items
                  const childArray = Array.isArray(children)
                    ? children
                    : [children];
                  const hasCheckbox = childArray.some(
                    (child) =>
                      typeof child === "object" &&
                      child !== null &&
                      "type" in child &&
                      child.type === "input"
                  );
                  return (
                    <li
                      className={hasCheckbox ? "flex items-start gap-2" : ""}
                      {...props}
                    >
                      {children}
                    </li>
                  );
                },
                input: (props) => {
                  if (props.type === "checkbox") {
                    return (
                      <input
                        type="checkbox"
                        checked={props.checked}
                        disabled
                        className="mt-1 h-4 w-4 rounded border-border"
                      />
                    );
                  }
                  return <input {...props} />;
                },
                hr: () => <hr className="my-8 border-border" />,
              }}
            >
              {markdown}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
