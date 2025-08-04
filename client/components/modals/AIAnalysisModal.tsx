import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { aiInsightsAPI } from "@/lib/api";
import { AIInsight } from "@shared/types";
import {
  Brain,
  Loader2,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Target,
} from "lucide-react";

interface AIAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAnalysisComplete?: (insights: AIInsight[]) => void;
}

export function AIAnalysisModal({
  isOpen,
  onClose,
  onAnalysisComplete,
}: AIAnalysisModalProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleStartAnalysis = async () => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await aiInsightsAPI.generateNewInsights();

      if (result.success && result.data) {
        setInsights(result.data);
        setAnalysisComplete(true);
        onAnalysisComplete?.(result.data);
      } else {
        throw new Error(result.error || "Failed to generate insights");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClose = () => {
    setIsAnalyzing(false);
    setAnalysisComplete(false);
    setInsights([]);
    setError(null);
    onClose();
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case "high":
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case "medium":
        return <TrendingUp className="h-4 w-4 text-yellow-500" />;
      case "low":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return <Brain className="h-4 w-4 text-blue-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-blue-100 text-blue-800 border-blue-200";
    }
  };

  const renderAnalysisStage = () => (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center space-x-2">
          <Brain className="h-5 w-5" />
          <span>AI Health Analysis</span>
        </DialogTitle>
        <DialogDescription>
          Generate comprehensive AI insights based on your medical records
        </DialogDescription>
      </DialogHeader>

      <div className="py-8">
        {!isAnalyzing && !analysisComplete && (
          <div className="text-center space-y-6">
            <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Brain className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">
                Ready to Analyze Your Health Data
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Our AI will analyze your medical records, identify patterns, and
                provide personalized health insights and recommendations.
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg max-w-md mx-auto">
              <h4 className="font-semibold text-blue-900 mb-2">
                Analysis Includes:
              </h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-3 w-3" />
                  <span>Risk assessments and predictions</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-3 w-3" />
                  <span>Health trend analysis</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-3 w-3" />
                  <span>Preventive care recommendations</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-3 w-3" />
                  <span>Lifestyle optimization suggestions</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {isAnalyzing && (
          <div className="text-center space-y-6">
            <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">
                Analyzing Your Health Data
              </h3>
              <p className="text-gray-600">
                Please wait while our AI processes your medical records...
              </p>
            </div>
            <div className="max-w-md mx-auto">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full animate-pulse"
                  style={{ width: "75%" }}
                ></div>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                This may take up to 30 seconds
              </p>
            </div>
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={handleClose}>
          Cancel
        </Button>
        {!isAnalyzing && !analysisComplete && (
          <Button onClick={handleStartAnalysis}>
            <Brain className="h-4 w-4 mr-2" />
            Start Analysis
          </Button>
        )}
      </DialogFooter>
    </>
  );

  const renderResultsStage = () => (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <span>Analysis Complete</span>
        </DialogTitle>
        <DialogDescription>Your AI health insights are ready</DialogDescription>
      </DialogHeader>

      <div className="py-4 max-h-96 overflow-y-auto">
        <div className="space-y-4">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className={`p-4 rounded-lg border ${getSeverityColor(insight.severity)}`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-1">{getSeverityIcon(insight.severity)}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {insight.type}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {insight.confidence}% confidence
                    </Badge>
                  </div>
                  <p className="font-medium mb-2">{insight.message}</p>

                  {insight.recommendations &&
                    insight.recommendations.length > 0 && (
                      <div className="mt-3">
                        <h5 className="text-sm font-semibold mb-2 flex items-center">
                          <Target className="h-3 w-3 mr-1" />
                          Recommendations:
                        </h5>
                        <ul className="text-sm space-y-1">
                          {insight.recommendations.map((rec, index) => (
                            <li
                              key={index}
                              className="flex items-start space-x-2"
                            >
                              <span className="text-primary">•</span>
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <DialogFooter>
        <Button onClick={handleClose} className="w-full">
          <CheckCircle className="h-4 w-4 mr-2" />
          View in Dashboard
        </Button>
      </DialogFooter>
    </>
  );

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[700px]">
        {!analysisComplete ? renderAnalysisStage() : renderResultsStage()}
      </DialogContent>
    </Dialog>
  );
}
