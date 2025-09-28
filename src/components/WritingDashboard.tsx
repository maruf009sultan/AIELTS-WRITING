import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send, Brain, Target, Lightbulb, BookOpen } from "lucide-react";
import { SubmissionForm } from "./SubmissionForm";
import { ResultsDisplay } from "./ResultsDisplay";
import { ApiConfig } from "./ApiConfig";
import OpenAIService from "@/lib/openai-service";

interface ApiResponse {
  submission: {
    userId: string;
    questionId: string;
    taskType: string;
    isAIWriting: boolean;
    topic: string;
    content: string;
    AiMotivation: string;
    AiSuggestions: string;
    AiGenerateWriting: string;
    ReWriteImprovementVersion: string;
    TotalGrammerError: string;
    TotalVocabularyError: string;
    TotalSentenceError: string;
    ReWriteCorrectWords: string;
    ReWriteCorrectSentences: string;
    score: {
      taskAchievement: number;
      coherenceAndCohesion: number;
      lexicalResource: number;
      grammaticalRangeAndAccuracy: number;
      overallBandScore: number;
    };
    feedback: string;
    detailedFeedback: {
      taskAchievement: { score: number };
      coherenceAndCohesion: { score: number };
      lexicalResource: { score: number };
      grammaticalRangeAndAccuracy: { score: number };
    };
    evaluator: string;
    status: string;
    submissionDate: string;
    _id: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
  progress: {
    writingLevel: string;
    currentQuestionIndex: number;
    averageScore: number;
    completedQuestions: number;
  };
}

export const WritingDashboard = () => {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [isConfigured, setIsConfigured] = useState(OpenAIService.isConfigured());
  const { toast } = useToast();

  const submitWriting = async (text: string, retryCount = 0): Promise<void> => {
    if (!OpenAIService.isConfigured()) {
      toast({
        title: "API Not Configured",
        description: "Please configure your API settings first.",
        variant: "destructive",
      });
      return;
    }
    
    try {
      const data: ApiResponse = await OpenAIService.evaluateWriting(text);
      setResult(data);
      
      toast({
        title: "Success!",
        description: "Your writing has been analyzed successfully.",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      
      if (retryCount < 2 && errorMessage.includes("API Error")) {
        toast({
          title: "Retrying...",
          description: `Request failed, retrying... (attempt ${retryCount + 2})`,
        });
        await new Promise(resolve => setTimeout(resolve, 1000));
        await submitWriting(text, retryCount + 1);
      } else {
        toast({
          title: "Analysis Failed",
          description: errorMessage,
          variant: "destructive",
        });
      }
    }
  };

  const handleSubmit = async () => {
    if (!message.trim()) {
      toast({
        title: "Please enter your writing",
        description: "The message field cannot be empty.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);
    
    try {
      await submitWriting(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSubmission = () => {
    setResult(null);
    setMessage("");
  };

  const handleConfigSaved = () => {
    setIsConfigured(OpenAIService.isConfigured());
  };

  return (
    <div className="min-h-screen bg-gradient-hero p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <Brain className="h-8 w-8 text-primary" />
            <h1 className="bg-gradient-primary bg-clip-text text-4xl font-bold text-transparent">
              AI Writing Evaluator
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Submit any writing content for detailed AI analysis and feedback
          </p>
        </div>

        {/* API Configuration */}
        <div className="mb-6">
          <ApiConfig onConfigSaved={handleConfigSaved} />
        </div>

        {!result ? (
          <SubmissionForm
            message={message}
            setMessage={setMessage}
            isLoading={isLoading}
            onSubmit={handleSubmit}
            isConfigured={isConfigured}
          />
        ) : (
          <ResultsDisplay
            result={result}
            onNewSubmission={handleNewSubmission}
          />
        )}

        {/* Debug Footer */}
        <div className="mt-12 pt-8 border-t border-border/30">
          <div className="text-center text-xs text-muted-foreground space-y-2">
            <p className="font-mono">Debug Info:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <div className="bg-muted/20 p-3 rounded">
                <p><strong>API Base URL:</strong></p>
                <p className="font-mono break-all">{localStorage.getItem("writing_api_base_url") || "Not configured"}</p>
              </div>
              <div className="bg-muted/20 p-3 rounded">
                <p><strong>Model:</strong></p>
                <p className="font-mono">{localStorage.getItem("writing_selected_model") || "Not configured"}</p>
              </div>
              <div className="bg-muted/20 p-3 rounded">
                <p><strong>API Key Status:</strong></p>
                <p className="font-mono">{localStorage.getItem("writing_api_key") ? "✅ Configured" : "❌ Missing"}</p>
              </div>
            </div>
            <div className="bg-muted/20 p-3 rounded max-w-4xl mx-auto">
              <p><strong>Endpoint being used:</strong></p>
              <p className="font-mono break-all">
                {localStorage.getItem("writing_api_base_url") || "https://api.openai.com/v1"}/chat/completions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};