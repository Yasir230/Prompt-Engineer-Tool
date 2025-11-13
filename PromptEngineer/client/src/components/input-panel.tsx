import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Wand2, RotateCcw } from "lucide-react";
import { type Template, categoryDisplayNames } from "@shared/schema";

interface InputPanelProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  selectedTemplate: string | undefined;
  onTemplateChange: (value: string) => void;
  templates: Template[];
  onGenerate: () => void;
  onReset: () => void;
  isGenerating: boolean;
}

export function InputPanel({
  prompt,
  onPromptChange,
  selectedTemplate,
  onTemplateChange,
  templates,
  onGenerate,
  onReset,
  isGenerating,
}: InputPanelProps) {
  const characterCount = prompt.length;

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="p-4 md:p-6 border-b">
        <div className="flex items-center justify-between gap-4 mb-4">
          <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Template
          </label>
          {selectedTemplate && (
            <Badge variant="secondary" className="text-xs" data-testid="badge-template-selected">
              {categoryDisplayNames[templates.find(t => t.id === selectedTemplate)?.category || "coding"]}
            </Badge>
          )}
        </div>
        <Select value={selectedTemplate} onValueChange={onTemplateChange}>
          <SelectTrigger data-testid="select-template">
            <SelectValue placeholder="Choose a template..." />
          </SelectTrigger>
          <SelectContent>
            {templates.map((template) => (
              <SelectItem key={template.id} value={template.id} data-testid={`option-template-${template.id}`}>
                <div className="flex flex-col gap-1">
                  <span className="font-medium">{template.name}</span>
                  <span className="text-xs text-muted-foreground">{template.description}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 p-4 md:p-6 flex flex-col">
        <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-3">
          Your Prompt
        </label>
        <Textarea
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          placeholder="Enter your prompt here... For example: 'Create a function to calculate fibonacci numbers' or 'Analyze the sentiment of user reviews'"
          className="flex-1 resize-none font-sans text-sm min-h-[300px] focus-visible:ring-2"
          data-testid="textarea-prompt-input"
        />
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-muted-foreground" data-testid="text-character-count">
            {characterCount} characters
          </span>
        </div>
      </div>

      <div className="p-4 md:p-6 border-t bg-card flex gap-3">
        <Button
          onClick={onGenerate}
          disabled={!prompt.trim() || isGenerating}
          className="flex-1 min-h-11"
          data-testid="button-generate"
        >
          <Wand2 className="w-4 h-4 mr-2" />
          <span className="text-sm sm:text-base">{isGenerating ? "Generating..." : "Generate XML"}</span>
        </Button>
        <Button
          onClick={onReset}
          variant="outline"
          disabled={!prompt && !selectedTemplate}
          data-testid="button-reset"
          className="min-w-11 min-h-11"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
