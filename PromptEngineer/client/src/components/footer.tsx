import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";

export function Footer() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <footer className="border-t bg-background px-4 py-3" data-testid="footer-info">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm font-medium text-foreground text-center sm:text-left" data-testid="text-creator-bottom">
            Created by Yaris Akbar
          </p>
          
          <Button
            variant="ghost"
            onClick={() => setIsExpanded(!isExpanded)}
            data-testid="button-toggle-limits"
            className="w-full sm:w-auto !min-h-11 px-4"
          >
            {isExpanded ? (
              <>
                Hide Limits <ChevronUp className="w-4 h-4 ml-2" />
              </>
            ) : (
              <>
                Show Limits <ChevronDown className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>

        {isExpanded && (
          <Card className="mt-3">
            <div className="p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="text-center space-y-1">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Prompt Input Limit
                  </h3>
                  <p className="text-base sm:text-lg font-bold text-primary" data-testid="text-prompt-limit">
                    128K - 200K tokens
                  </p>
                  <p className="text-xs text-muted-foreground">
                    (~96K - 150K words)
                  </p>
                </div>
                
                <div className="text-center space-y-1">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Generated XML Limit
                  </h3>
                  <p className="text-base sm:text-lg font-bold text-primary" data-testid="text-xml-limit">
                    16K - 64K tokens
                  </p>
                  <p className="text-xs text-muted-foreground">
                    (~12K - 48K words)
                  </p>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </footer>
  );
}
