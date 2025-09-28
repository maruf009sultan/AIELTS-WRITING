import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, Key, Globe, Save, Cpu, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import OpenAIService from "@/lib/openai-service";

interface ApiConfigProps {
  onConfigSaved: () => void;
}

export const ApiConfig = ({ onConfigSaved }: ApiConfigProps) => {
  const [apiBaseUrl, setApiBaseUrl] = useState("https://api.openai.com/v1");
  const [apiKey, setApiKey] = useState("");
  const [selectedModel, setSelectedModel] = useState("gpt-4o-mini");
  const [customModel, setCustomModel] = useState("");
  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [isLoadingModels, setIsLoadingModels] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Load saved config from localStorage
    const savedBaseUrl = localStorage.getItem("writing_api_base_url");
    const savedApiKey = localStorage.getItem("writing_api_key");
    const savedModel = localStorage.getItem("writing_selected_model");
    
    if (savedBaseUrl) setApiBaseUrl(savedBaseUrl);
    if (savedApiKey) setApiKey(savedApiKey);
    if (savedModel) setSelectedModel(savedModel);
    
    // If no config is saved, show the config panel
    if (!savedApiKey) {
      setIsExpanded(true);
    }

    // Load default models
    setAvailableModels(["gpt-4o-mini", "gpt-4o", "gpt-3.5-turbo", "custom"]);
  }, []);

  const loadModelsFromApi = async () => {
    setIsLoadingModels(true);
    try {
      const models = await OpenAIService.fetchModels();
      setAvailableModels([...models, "custom"]);
      toast({
        title: "Models Loaded",
        description: `Found ${models.length} available models.`,
      });
    } catch (error) {
      toast({
        title: "Failed to Load Models",
        description: "Using default model list.",
        variant: "destructive",
      });
    } finally {
      setIsLoadingModels(false);
    }
  };

  const saveConfig = () => {
    if (!apiKey.trim()) {
      toast({
        title: "API Key Required",
        description: "Please enter your OpenAI-compatible API key.",
        variant: "destructive",
      });
      return;
    }

    if (!apiBaseUrl.trim()) {
      toast({
        title: "API Base URL Required",
        description: "Please enter a valid API base URL.",
        variant: "destructive",
      });
      return;
    }

    const modelToSave = selectedModel === "custom" ? customModel : selectedModel;
    
    if (!modelToSave && selectedModel === "custom") {
      toast({
        title: "Custom Model Required",
        description: "Please enter a custom model name.",
        variant: "destructive",
      });
      return;
    }

    localStorage.setItem("writing_api_base_url", apiBaseUrl);
    localStorage.setItem("writing_api_key", apiKey);
    localStorage.setItem("writing_selected_model", modelToSave);
    
    toast({
      title: "Configuration Saved",
      description: "Your API settings have been saved successfully.",
    });
    
    setIsExpanded(false);
    onConfigSaved();
  };

  const resetConfig = () => {
    localStorage.removeItem("writing_api_base_url");
    localStorage.removeItem("writing_api_key");
    localStorage.removeItem("writing_selected_model");
    setApiBaseUrl("https://api.openai.com/v1");
    setApiKey("");
    setSelectedModel("gpt-4o-mini");
    setCustomModel("");
    setIsExpanded(true);
  };

  return (
    <Card className="bg-gradient-card border-border/50 shadow-card">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            <h3 className="font-medium">API Configuration</h3>
            {apiKey && (
              <span className="text-xs text-success bg-success/10 px-2 py-1 rounded">
                Configured
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "Hide" : "Show"}
            </Button>
            {apiKey && (
              <Button variant="outline" size="sm" onClick={resetConfig}>
                Reset
              </Button>
            )}
          </div>
        </div>

        {isExpanded && (
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="api-base-url" className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  API Base URL
                </Label>
                <Input
                  id="api-base-url"
                  placeholder="https://g4fapi.onrender.com/v1"
                  value={apiBaseUrl}
                  onChange={(e) => setApiBaseUrl(e.target.value)}
                  className="bg-background/50"
                />
                <p className="text-xs text-muted-foreground">
                  Your OpenAI-compatible API endpoint (will use /chat/completions endpoint)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="api-key" className="flex items-center gap-2">
                  <Key className="h-4 w-4" />
                  API Key
                </Label>
                <Input
                  id="api-key"
                  type="password"
                  placeholder="sk-..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="bg-background/50"
                />
                <p className="text-xs text-muted-foreground">
                  Your API key will be stored locally in your browser
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="model-select" className="flex items-center gap-2">
                  <Cpu className="h-4 w-4" />
                  Model Selection
                </Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadModelsFromApi}
                  disabled={isLoadingModels}
                  className="text-xs"
                >
                  {isLoadingModels ? (
                    <RefreshCw className="h-3 w-3 animate-spin mr-1" />
                  ) : (
                    <RefreshCw className="h-3 w-3 mr-1" />
                  )}
                  Fetch Models
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <Select value={selectedModel} onValueChange={setSelectedModel}>
                  <SelectTrigger className="bg-background/50">
                    <SelectValue placeholder="Select a model" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableModels.map((model) => (
                      <SelectItem key={model} value={model}>
                        {model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedModel === "custom" && (
                  <Input
                    placeholder="Enter custom model name"
                    value={customModel}
                    onChange={(e) => setCustomModel(e.target.value)}
                    className="bg-background/50"
                  />
                )}
              </div>
              
              <p className="text-xs text-muted-foreground">
                Select from available models or choose "custom" to enter a model name manually
              </p>
            </div>

            <div className="flex justify-end">
              <Button onClick={saveConfig} className="bg-gradient-primary">
                <Save className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};