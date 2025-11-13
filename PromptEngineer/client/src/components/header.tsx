import { Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type AIPlatform, platformDisplayNames } from "@shared/schema";

interface HeaderProps {
  selectedPlatform: AIPlatform;
  onPlatformChange: (platform: AIPlatform) => void;
}

export function Header({ selectedPlatform, onPlatformChange }: HeaderProps) {
  return (
    <header className="min-h-16 border-b bg-background flex flex-col sm:flex-row items-center justify-between px-4 py-3 sm:px-6 md:px-8 gap-3 sm:gap-4">
      <div className="flex items-center gap-2 sm:gap-3">
        <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" data-testid="icon-logo" />
        <h1 className="text-base sm:text-lg font-semibold whitespace-nowrap" data-testid="text-app-title">XML Prompt Generator</h1>
      </div>

      <Tabs value={selectedPlatform} onValueChange={(value) => onPlatformChange(value as AIPlatform)} className="w-full sm:w-auto">
        <TabsList data-testid="tabs-platform-selector" className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex">
          <TabsTrigger value="chatgpt" data-testid="tab-platform-chatgpt" className="text-xs sm:text-sm min-h-11 px-4">
            {platformDisplayNames.chatgpt}
          </TabsTrigger>
          <TabsTrigger value="claude" data-testid="tab-platform-claude" className="text-xs sm:text-sm min-h-11 px-4">
            {platformDisplayNames.claude}
          </TabsTrigger>
          <TabsTrigger value="replit" data-testid="tab-platform-replit" className="text-xs sm:text-sm min-h-11 px-4">
            {platformDisplayNames.replit}
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </header>
  );
}
