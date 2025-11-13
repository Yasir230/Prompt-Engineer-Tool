import { useState, useEffect, useCallback } from "react";
import { Header } from "@/components/header";
import { InputPanel } from "@/components/input-panel";
import { OutputPanel } from "@/components/output-panel";
import { Footer } from "@/components/footer";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { type AIPlatform, type Template, type GenerateXMLRequest, type GenerateXMLResponse } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [selectedPlatform, setSelectedPlatform] = useState<AIPlatform>("claude");
  const [prompt, setPrompt] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<string | undefined>();
  const [xmlOutput, setXmlOutput] = useState("");
  const [error, setError] = useState<string>();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [templatePlaceholderText, setTemplatePlaceholderText] = useState<string>("");
  const { toast } = useToast();

  // Detect dark mode
  useEffect(() => {
    const checkDarkMode = () => {
      setIsDarkMode(document.documentElement.classList.contains("dark"));
    };
    checkDarkMode();
    
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    
    return () => observer.disconnect();
  }, []);

  // Fetch templates for selected platform
  const { data: templates = [] } = useQuery<Template[]>({
    queryKey: ["/api/templates", selectedPlatform],
  });

  // Generate XML mutation
  const generateMutation = useMutation({
    mutationFn: async (request: GenerateXMLRequest) => {
      const response = await apiRequest("POST", "/api/generate", request);
      return await response.json() as GenerateXMLResponse;
    },
    onSuccess: (data) => {
      setXmlOutput(data.xml);
      setError(undefined);
      toast({
        title: "XML Generated",
        description: "Your prompt has been converted to XML format",
      });
    },
    onError: (err: Error) => {
      setError(err.message || "Failed to generate XML");
      toast({
        title: "Generation Failed",
        description: err.message || "Failed to generate XML",
        variant: "destructive",
      });
    },
  });

  // Handle template selection
  const handleTemplateChange = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = templates.find(t => t.id === templateId);
    if (template) {
      // Pre-populate prompt with placeholder guidance
      const placeholderGuide = template.placeholders && template.placeholders.length > 0
        ? `Fill in the details:\n${template.placeholders.map(p => `- ${p}: [your input here]`).join('\n')}\n\nExample: ${template.description}`
        : `Describe your ${template.category} task here...`;
      setPrompt(placeholderGuide);
      setTemplatePlaceholderText(placeholderGuide);
    }
  };

  // Handle generate
  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    generateMutation.mutate({
      prompt: prompt.trim(),
      platform: selectedPlatform,
      templateId: selectedTemplate,
    });
  };

  // Handle reset
  const handleReset = () => {
    setPrompt("");
    setSelectedTemplate(undefined);
    setXmlOutput("");
    setError(undefined);
    setTemplatePlaceholderText("");
  };

  // Handle platform change
  const handlePlatformChange = (platform: AIPlatform) => {
    setSelectedPlatform(platform);
    setSelectedTemplate(undefined);
    setXmlOutput("");
    setError(undefined);
    setTemplatePlaceholderText("");
  };

  // Debounced auto-generation (800ms as per design guidelines)
  useEffect(() => {
    // Skip if: no prompt, no template, generation in progress, or prompt is unchanged placeholder text
    if (!prompt.trim() || !selectedTemplate || generateMutation.isPending || prompt === templatePlaceholderText) return;

    const timer = setTimeout(() => {
      handleGenerate();
    }, 800);

    return () => clearTimeout(timer);
  }, [prompt, selectedTemplate, selectedPlatform, generateMutation.isPending, templatePlaceholderText]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + Enter to generate
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        handleGenerate();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prompt, selectedPlatform, selectedTemplate]);

  return (
    <div className="h-screen flex flex-col">
      <Header 
        selectedPlatform={selectedPlatform}
        onPlatformChange={handlePlatformChange}
      />
      
      <main className="flex-1 overflow-hidden">
        {/* Desktop: Side-by-side */}
        <div className="hidden lg:block h-full">
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={50} minSize={30}>
              <InputPanel
                prompt={prompt}
                onPromptChange={setPrompt}
                selectedTemplate={selectedTemplate}
                onTemplateChange={handleTemplateChange}
                templates={templates}
                onGenerate={handleGenerate}
                onReset={handleReset}
                isGenerating={generateMutation.isPending}
              />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50} minSize={30}>
              <OutputPanel
                xmlOutput={xmlOutput}
                isGenerating={generateMutation.isPending}
                error={error}
                isDarkMode={isDarkMode}
              />
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>

        {/* Tablet/Mobile: Stacked */}
        <div className="lg:hidden h-full flex flex-col">
          <div className="flex-1 overflow-auto">
            <InputPanel
              prompt={prompt}
              onPromptChange={setPrompt}
              selectedTemplate={selectedTemplate}
              onTemplateChange={handleTemplateChange}
              templates={templates}
              onGenerate={handleGenerate}
              onReset={handleReset}
              isGenerating={generateMutation.isPending}
            />
          </div>
          <div className="flex-1 overflow-auto border-t">
            <OutputPanel
              xmlOutput={xmlOutput}
              isGenerating={generateMutation.isPending}
              error={error}
              isDarkMode={isDarkMode}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
