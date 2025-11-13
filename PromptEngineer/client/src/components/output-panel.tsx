import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Download, Check } from "lucide-react";
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import xml from "react-syntax-highlighter/dist/esm/languages/hljs/xml";
import { atomOneDark, atomOneLight } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";

SyntaxHighlighter.registerLanguage("xml", xml);

interface OutputPanelProps {
  xmlOutput: string;
  isGenerating: boolean;
  error?: string;
  isDarkMode?: boolean;
}

export function OutputPanel({ xmlOutput, isGenerating, error, isDarkMode = false }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (xmlOutput) {
      await navigator.clipboard.writeText(xmlOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (xmlOutput) {
      const blob = new Blob([xmlOutput], { type: "text/xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `prompt-${Date.now()}.xml`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      <div className="p-4 md:p-6 border-b flex items-center justify-between">
        <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Generated XML
        </label>
        <div className="flex gap-2">
          <Button
            onClick={handleCopy}
            variant="outline"
            size="sm"
            disabled={!xmlOutput || isGenerating}
            data-testid="button-copy"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </>
            )}
          </Button>
          <Button
            onClick={handleDownload}
            variant="outline"
            size="sm"
            disabled={!xmlOutput || isGenerating}
            data-testid="button-download"
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto relative">
        {isGenerating ? (
          <div className="p-4 md:p-6 space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ) : error ? (
          <div className="p-4 md:p-6">
            <Alert variant="destructive" data-testid="alert-error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </div>
        ) : xmlOutput ? (
          <div className="transition-opacity duration-200" data-testid="container-xml-output">
            <SyntaxHighlighter
              language="xml"
              style={isDarkMode ? atomOneDark : atomOneLight}
              showLineNumbers
              customStyle={{
                margin: 0,
                padding: "1.5rem",
                background: "transparent",
                fontSize: "0.875rem",
                fontFamily: "var(--font-mono)",
              }}
              lineNumberStyle={{
                minWidth: "3em",
                paddingRight: "1em",
                color: "hsl(var(--muted-foreground))",
                userSelect: "none",
              }}
            >
              {xmlOutput}
            </SyntaxHighlighter>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground p-8 text-center">
            <div data-testid="text-empty-state">
              <p className="text-sm">Your generated XML will appear here</p>
              <p className="text-xs mt-2">Enter a prompt and click "Generate XML" to get started</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
