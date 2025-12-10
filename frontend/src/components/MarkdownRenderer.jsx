import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useState } from "react";
// UPDATED: Imported Copy and Check icons
import { Loader, Download, Copy, Check } from "lucide-react";
import { downloadMarkdownAsPDF } from "../utils/MarkdownToPdf";

// MarkdownRenderer.jsx - Enhanced version with better styling
const MarkdownRenderer = ({
  content,
  description,
  resourceName = "document",
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  // NEW: State to track copy status for each code block
  const [copiedStates, setCopiedStates] = useState({}); 

  const handleDownloadPDF = async () => {
    try {
      setIsDownloading(true);
      await downloadMarkdownAsPDF("markdown-content", `${resourceName}.pdf`);
    } catch (error) {
      alert("Failed to generate PDF. Please try again. Check console for details.");
    } finally {
      setIsDownloading(false);
    }
  };
  
  // NEW: Function to handle copying and state update
  const handleCopyCode = (codeContent, codeId) => {
    navigator.clipboard.writeText(codeContent).then(() => {
      setCopiedStates(prev => ({ ...prev, [codeId]: true }));
      setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [codeId]: false }));
      }, 2000); // Reset after 2 seconds
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header with Download Button */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex-1">
          {description && (
            <p className="text-gray-700 text-base leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {/* <button
          onClick={handleDownloadPDF}
          disabled={isDownloading}
          className="ml-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 whitespace-nowrap"
          title="Download as PDF"
        >
          {isDownloading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </>
          )}
        </button> */}
      </div>

      {/* Markdown Content */}
      <div id="markdown-content" className="markdown-content p-8">
        <style>{`
          /* Base Typography */
          .markdown-content {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
            font-size: 16px;
            line-height: 1.7;
            color: #24292e;
            max-width: 100%;
            word-wrap: break-word;
          }

          /* Headings */
          .markdown-content h1,
          .markdown-content h2,
          .markdown-content h3,
          .markdown-content h4,
          .markdown-content h5,
          .markdown-content h6 {
            margin-top: 24px;
            margin-bottom: 16px;
            font-weight: 600;
            line-height: 1.25;
            color: #1a202c;
          }

          .markdown-content h1 {
            font-size: 2em;
            padding-bottom: 0.3em;
            border-bottom: 2px solid #e2e8f0;
            margin-top: 0;
          }

          .markdown-content h2 {
            font-size: 1.5em;
            padding-bottom: 0.3em;
            border-bottom: 1px solid #e2e8f0;
          }

          .markdown-content h3 {
            font-size: 1.25em;
          }

          .markdown-content h4 {
            font-size: 1em;
          }

          .markdown-content h5 {
            font-size: 0.875em;
          }

          .markdown-content h6 {
            font-size: 0.85em;
            color: #6b7280;
          }

          /* Paragraphs */
          .markdown-content p {
            margin-top: 0;
            margin-bottom: 16px;
            line-height: 1.7;
          }

          /* Links */
          .markdown-content a {
            color: #3b82f6;
            text-decoration: none;
            transition: color 0.2s ease;
          }

          .markdown-content a:hover {
            color: #2563eb;
            text-decoration: underline;
          }

          /* Lists */
          .markdown-content ul,
          .markdown-content ol {
            margin-top: 0;
            margin-bottom: 16px;
            padding-left: 2em;
          }

          .markdown-content li {
            margin-top: 0.25em;
            margin-bottom: 0.25em;
            line-height: 1.7;
          }

          .markdown-content li > p {
            margin-bottom: 0.5em;
          }

          .markdown-content ul ul,
          .markdown-content ul ol,
          .markdown-content ol ol,
          .markdown-content ol ul {
            margin-top: 0.5em;
            margin-bottom: 0.5em;
          }

          /* Blockquotes */
          .markdown-content blockquote {
            margin: 16px 0;
            padding: 0 1em;
            color: #6b7280;
            border-left: 4px solid #3b82f6;
            background-color: #f8fafc;
            border-radius: 0 4px 4px 0;
          }

          .markdown-content blockquote > :first-child {
            margin-top: 0.5em;
          }

          .markdown-content blockquote > :last-child {
            margin-bottom: 0.5em;
          }

          /* Code */
          .markdown-content code {
            padding: 0.2em 0.4em;
            margin: 0;
            font-size: 85%;
            background-color: #f3f4f6;
            border-radius: 4px;
            font-family: 'SFMono-Regular', 'Consolas', 'Liberation Mono', 'Menlo', 'Courier', monospace;
            color: #e83e8c;
          }

          .markdown-content pre {
            padding: 16px;
            overflow: auto;
            font-size: 85%;
            line-height: 1.45;
            background-color: #1e293b;
            border-radius: 8px;
            margin-bottom: 16px;
          }

          /* FIX: Ensure block code text color is visible and background is correct */
          .markdown-content pre code {
            display: block;
            padding: 0;
            margin: 0;
            overflow: visible;
            word-wrap: normal;
            background-color: transparent !important; /* Prevents clash with highlighter */
            border: 0;
            color: #f8f8f2 !important; /* Explicit light color for dark theme */
            font-size: 100%;
          }

          /* Tables */
          .markdown-content table {
            border-spacing: 0;
            border-collapse: collapse;
            display: block;
            width: 100%;
            overflow: auto;
            margin-top: 0;
            margin-bottom: 16px;
          }

          .markdown-content table th {
            font-weight: 600;
            background-color: #f8fafc;
            padding: 12px 16px;
            text-align: left;
            border: 1px solid #e2e8f0;
          }

          .markdown-content table td {
            padding: 12px 16px;
            border: 1px solid #e2e8f0;
          }

          .markdown-content table tr {
            background-color: #fff;
            border-top: 1px solid #e2e8f0;
          }

          .markdown-content table tr:nth-child(even) {
            background-color: #f8fafc;
          }

          /* Horizontal Rules */
          .markdown-content hr {
            height: 2px;
            padding: 0;
            margin: 24px 0;
            background-color: #e2e8f0;
            border: 0;
          }

          /* Images */
          .markdown-content img {
            max-width: 100%;
            height: auto;
            border-radius: 8px;
            margin: 16px 0;
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
          }

          /* Task Lists */
          .markdown-content input[type="checkbox"] {
            margin-right: 8px;
            vertical-align: middle;
          }

          /* Strong and Emphasis */
          .markdown-content strong {
            font-weight: 600;
            color: #1a202c;
          }

          .markdown-content em {
            font-style: italic;
          }

          /* Delete/Strikethrough */
          .markdown-content del {
            text-decoration: line-through;
            color: #6b7280;
          }

          /* Responsive adjustments */
          @media (max-width: 768px) {
            .markdown-content {
              font-size: 14px;
              padding: 16px;
            }

            .markdown-content h1 {
              font-size: 1.75em;
            }

            .markdown-content h2 {
              font-size: 1.4em;
            }

            .markdown-content h3 {
              font-size: 1.2em;
            }

            .markdown-content pre {
              padding: 12px;
            }

            .markdown-content table {
              font-size: 14px;
            }

            .markdown-content table th,
            .markdown-content table td {
              padding: 8px 12px;
            }
          }
        `}</style>
        <div className="markdown-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={{
              code({ node, inline, className, children, ...props }) {
                const codeContent = String(children).replace(/\n$/, "");
                const match = /language-(\w+)/.exec(className || "");
                
                // NEW: Create a unique ID for this code block
                const codeId = `${match ? match[1] : 'plain'}-${Math.random().toString(36).substring(7)}`; 
                const isCopied = copiedStates[codeId];

                return !inline && match ? (
                  <div className="relative group">
                    <button
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition bg-gray-700 text-white text-xs px-2 py-1 rounded flex items-center space-x-1 whitespace-nowrap"
                      onClick={() => handleCopyCode(codeContent, codeId)} // Use the new handler
                    >
                      {/* NEW: Use Check/Copy icons for visual feedback */}
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={match[1]}
                      customStyle={{
                        marginTop: "16px",
                        borderRadius: "10px",
                        padding: "18px",
                        fontSize: "14px",
                      }}
                    >
                      {codeContent}
                    </SyntaxHighlighter>
                  </div>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default MarkdownRenderer;