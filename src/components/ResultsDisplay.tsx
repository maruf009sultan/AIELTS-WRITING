import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, 
  Target, 
  BookOpen, 
  Lightbulb, 
  RotateCcw, 
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Brain,
  FileText,
  Award,
  Sparkles
} from "lucide-react";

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

interface ResultsDisplayProps {
  result: ApiResponse;
  onNewSubmission: () => void;
}

export const ResultsDisplay = ({ result, onNewSubmission }: ResultsDisplayProps) => {
  const { submission, progress } = result;

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-success";
    if (score >= 6) return "text-warning";
    return "text-destructive";
  };

  const getScoreBackground = (score: number) => {
    if (score >= 8) return "bg-success/10";
    if (score >= 6) return "bg-warning/10";
    return "bg-destructive/10";
  };

  const formatCorrections = (corrections: string) => {
    return corrections.split('❌').filter(part => part.trim()).map((part, index) => {
      const [wrong, correct] = part.split('→');
      if (wrong && correct) {
        return (
          <div key={index} className="flex flex-wrap items-center gap-2 p-2 rounded-lg bg-muted/30">
            <span className="text-destructive">❌ {wrong.trim()}</span>
            <span className="text-muted-foreground">→</span>
            <span className="text-success">✓ {correct.replace(/✅/g, '').trim()}</span>
          </div>
        );
      }
      return null;
    }).filter(Boolean);
  };

  return (
    <div className="space-y-6">
      {/* Header with Overall Score */}
      <div className="text-center">
        <Card className="mx-auto max-w-md bg-gradient-card p-6 shadow-glow border-border/50">
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Trophy className="h-6 w-6 text-primary" />
              <h2 className="text-xl font-semibold">Overall Score</h2>
            </div>
            <div className={`text-6xl font-bold ${getScoreColor(submission.score.overallBandScore)}`}>
              {submission.score.overallBandScore}
            </div>
            <Badge variant="secondary" className="bg-gradient-primary text-primary-foreground">
              {progress.writingLevel} Level
            </Badge>
          </div>
        </Card>
      </div>

      {/* Detailed Scores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-accent" />
              <h3 className="font-medium text-sm">Task Achievement</h3>
            </div>
            <div className={`text-2xl font-bold ${getScoreColor(submission.score.taskAchievement)}`}>
              {submission.score.taskAchievement}
            </div>
            <Progress value={submission.score.taskAchievement * 10} className="h-2" />
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <h3 className="font-medium text-sm">Coherence & Cohesion</h3>
            </div>
            <div className={`text-2xl font-bold ${getScoreColor(submission.score.coherenceAndCohesion)}`}>
              {submission.score.coherenceAndCohesion}
            </div>
            <Progress value={submission.score.coherenceAndCohesion * 10} className="h-2" />
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-success" />
              <h3 className="font-medium text-sm">Lexical Resource</h3>
            </div>
            <div className={`text-2xl font-bold ${getScoreColor(submission.score.lexicalResource)}`}>
              {submission.score.lexicalResource}
            </div>
            <Progress value={submission.score.lexicalResource * 10} className="h-2" />
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-warning" />
              <h3 className="font-medium text-sm">Grammar & Accuracy</h3>
            </div>
            <div className={`text-2xl font-bold ${getScoreColor(submission.score.grammaticalRangeAndAccuracy)}`}>
              {submission.score.grammaticalRangeAndAccuracy}
            </div>
            <Progress value={submission.score.grammaticalRangeAndAccuracy * 10} className="h-2" />
          </div>
        </Card>
      </div>

      {/* AI Detection & Error Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <span className="font-medium">AI Detection</span>
            </div>
            <Badge variant={submission.isAIWriting ? "destructive" : "default"}>
              {submission.isAIWriting ? "AI Generated" : "Human Written"}
            </Badge>
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span className="font-medium">AI Generation</span>
            </div>
            <span className="text-2xl font-bold text-accent">{submission.AiGenerateWriting}</span>
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              <span className="font-medium">Grammar Errors</span>
            </div>
            <span className="text-2xl font-bold text-destructive">{submission.TotalGrammerError}</span>
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-warning" />
              <span className="font-medium">Vocabulary Errors</span>
            </div>
            <span className="text-2xl font-bold text-warning">{submission.TotalVocabularyError}</span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-accent" />
              <span className="font-medium">Sentence Errors</span>
            </div>
            <span className="text-2xl font-bold text-accent">{submission.TotalSentenceError}</span>
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <span className="font-medium">Task Type</span>
            </div>
            <Badge variant="secondary">{submission.taskType}</Badge>
          </div>
        </Card>
      </div>

      {/* Progress Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span className="font-medium text-sm">Writing Level</span>
            </div>
            <Badge variant="outline" className="text-lg">{progress.writingLevel}</Badge>
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-accent" />
              <span className="font-medium text-sm">Question Index</span>
            </div>
            <span className="text-2xl font-bold text-accent">{progress.currentQuestionIndex}</span>
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-success" />
              <span className="font-medium text-sm">Average Score</span>
            </div>
            <span className="text-2xl font-bold text-success">{progress.averageScore}</span>
          </div>
        </Card>

        <Card className="bg-gradient-card p-4 shadow-card border-border/50">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span className="font-medium text-sm">Completed</span>
            </div>
            <span className="text-2xl font-bold text-primary">{progress.completedQuestions}</span>
          </div>
        </Card>
      </div>

      {/* Submission Metadata */}
      <Card className="bg-gradient-card p-6 shadow-card border-border/50 mb-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-muted-foreground" />
            <h3 className="text-lg font-semibold">Submission Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Topic:</span>
              <p className="font-medium">{submission.topic}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Evaluator:</span>
              <p className="font-medium">{submission.evaluator}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Status:</span>
              <Badge variant="default">{submission.status}</Badge>
            </div>
            <div>
              <span className="text-muted-foreground">Submission Date:</span>
              <p className="font-medium">{new Date(submission.submissionDate).toLocaleString()}</p>
            </div>
            <div>
              <span className="text-muted-foreground">User ID:</span>
              <p className="font-medium font-mono text-xs">{submission.userId}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Question ID:</span>
              <p className="font-medium">{submission.questionId}</p>
            </div>
          </div>
        </div>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gradient-card p-6 shadow-card border-border/50">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">AI Suggestions</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">{submission.AiSuggestions}</p>
          </div>
        </Card>

        <Card className="bg-gradient-card p-6 shadow-card border-border/50">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              <h3 className="text-lg font-semibold">Motivation</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">{submission.AiMotivation}</p>
          </div>
        </Card>
      </div>

      {/* Word Corrections */}
      {submission.ReWriteCorrectWords && (
        <Card className="bg-gradient-card p-6 shadow-card border-border/50">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success" />
              <h3 className="text-lg font-semibold">Word Corrections</h3>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {formatCorrections(submission.ReWriteCorrectWords)}
            </div>
          </div>
        </Card>
      )}

      {/* Sentence Corrections */}
      {submission.ReWriteCorrectSentences && (
        <Card className="bg-gradient-card p-6 shadow-card border-border/50">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-accent" />
              <h3 className="text-lg font-semibold">Sentence Corrections</h3>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {formatCorrections(submission.ReWriteCorrectSentences)}
            </div>
          </div>
        </Card>
      )}

      {/* Improved Version */}
      {submission.ReWriteImprovementVersion && (
        <Card className="bg-gradient-card p-6 shadow-card border-border/50">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Improved Version</h3>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="text-foreground leading-relaxed">{submission.ReWriteImprovementVersion}</p>
            </div>
          </div>
        </Card>
      )}

      {/* General Feedback */}
      <Card className="bg-gradient-card p-6 shadow-card border-border/50">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Overall Feedback</h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">{submission.feedback}</p>
        </div>
      </Card>

      {/* Action Button */}
      <div className="text-center pt-6">
        <Button
          onClick={onNewSubmission}
          className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
          size="lg"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Analyze New Writing
        </Button>
      </div>
    </div>
  );
};