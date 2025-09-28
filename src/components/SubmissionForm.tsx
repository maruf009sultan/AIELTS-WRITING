import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Send, FileText, Sparkles } from "lucide-react";

interface SubmissionFormProps {
  message: string;
  setMessage: (message: string) => void;
  isLoading: boolean;
  onSubmit: () => void;
  isConfigured: boolean;
}

export const SubmissionForm = ({ message, setMessage, isLoading, onSubmit, isConfigured }: SubmissionFormProps) => {
  return (
    <Card className="mx-auto max-w-4xl bg-gradient-card p-8 shadow-card backdrop-blur-sm border-border/50">
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="rounded-full bg-gradient-primary p-2">
            <FileText className="h-5 w-5 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-semibold">Submit Your Writing</h2>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="writing-input" className="text-sm font-medium text-foreground">
              Your Writing Content
            </label>
            <Textarea
              id="writing-input"
              placeholder="Enter your essay, paragraph, or any writing content here for detailed AI analysis and feedback..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-[300px] resize-none bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
              disabled={isLoading}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span>
                  {isConfigured 
                    ? "AI will analyze grammar, vocabulary, coherence, and provide detailed feedback"
                    : "Please configure your API settings above to enable analysis"
                  }
                </span>
              </div>
            </div>
            
            <Button
              onClick={onSubmit}
              disabled={isLoading || !message.trim() || !isConfigured}
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 min-w-[140px] disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Analyze Writing
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="border-t border-border/30 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="space-y-2">
              <div className="rounded-full bg-success/10 p-3 w-fit mx-auto">
                <FileText className="h-5 w-5 text-success" />
              </div>
              <h3 className="font-medium">Any Content</h3>
              <p className="text-sm text-muted-foreground">
                Essays, paragraphs, stories, or any writing
              </p>
            </div>
            <div className="space-y-2">
              <div className="rounded-full bg-accent/10 p-3 w-fit mx-auto">
                <Sparkles className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-medium">AI Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive feedback and scoring
              </p>
            </div>
            <div className="space-y-2">
              <div className="rounded-full bg-warning/10 p-3 w-fit mx-auto">
                <Send className="h-5 w-5 text-warning" />
              </div>
              <h3 className="font-medium">Instant Results</h3>
              <p className="text-sm text-muted-foreground">
                Get detailed feedback in seconds
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};