import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AIInsight } from "@shared/types";
import {
  Heart,
  TrendingUp,
  Activity,
  Brain,
  Target,
  AlertTriangle,
  CheckCircle,
  Info,
  Clock,
} from "lucide-react";

interface AIInsightCardProps {
  insight: AIInsight;
  onActionClick?: (insight: AIInsight) => void;
  onDismiss?: (insight: AIInsight) => void;
  isLoading?: boolean;
  className?: string;
  showRecommendations?: boolean;
}

export function AIInsightCard({
  insight,
  onActionClick,
  onDismiss,
  isLoading = false,
  className = "",
  showRecommendations = true,
}: AIInsightCardProps) {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case "Risk Assessment":
        return Heart;
      case "Health Trend":
        return TrendingUp;
      case "Preventive Care":
        return Activity;
      case "Medication Alert":
        return AlertTriangle;
      case "Lifestyle Recommendation":
        return Target;
      default:
        return Brain;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-50 border-red-200 text-red-900";
      case "high":
        return "bg-orange-50 border-orange-200 text-orange-900";
      case "medium":
        return "bg-yellow-50 border-yellow-200 text-yellow-900";
      case "low":
        return "bg-green-50 border-green-200 text-green-900";
      default:
        return "bg-blue-50 border-blue-200 text-blue-900";
    }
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

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-600 bg-green-50 border-green-200";
    if (confidence >= 70) return "text-blue-600 bg-blue-50 border-blue-200";
    if (confidence >= 50)
      return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-red-600 bg-red-50 border-red-200";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const isExpired =
    insight.expiresAt && new Date(insight.expiresAt) < new Date();

  if (isLoading) {
    return (
      <article className={`p-4 rounded-lg border animate-pulse ${className}`}>
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-gray-200 rounded-lg mt-1"></div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-4 w-16 bg-gray-200 rounded"></div>
            </div>
            <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
            <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
          </div>
        </div>
      </article>
    );
  }

  const Icon = getInsightIcon(insight.type);

  return (
    <article
      className={`p-4 rounded-lg border transition-colors ${getSeverityColor(insight.severity)} ${
        isExpired ? "opacity-60" : ""
      } ${className}`}
      role="article"
      aria-labelledby={`insight-${insight.id}-title`}
    >
      <div className="flex items-start space-x-3">
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mt-1">
              <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{insight.type}</p>
          </TooltipContent>
        </Tooltip>

        <div className="flex-1 min-w-0">
          <header className="flex items-center justify-between mb-2 flex-wrap gap-2">
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-xs">
                {insight.type}
              </Badge>

              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center">
                    {getSeverityIcon(insight.severity)}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Severity: {insight.severity}</p>
                </TooltipContent>
              </Tooltip>

              {isExpired && (
                <Badge
                  variant="outline"
                  className="text-xs bg-gray-100 text-gray-600"
                >
                  Expired
                </Badge>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge
                    variant="outline"
                    className={`text-xs ${getConfidenceColor(insight.confidence)}`}
                  >
                    {insight.confidence}%
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>
                  <p>AI confidence level</p>
                </TooltipContent>
              </Tooltip>

              {onDismiss && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDismiss(insight)}
                  aria-label="Dismiss insight"
                  className="h-6 w-6 p-0"
                >
                  ×
                </Button>
              )}
            </div>
          </header>

          <h3
            id={`insight-${insight.id}-title`}
            className="font-medium mb-2 text-sm leading-relaxed"
          >
            {insight.message}
          </h3>

          {showRecommendations &&
            insight.recommendations &&
            insight.recommendations.length > 0 && (
              <section
                className="mt-3"
                aria-labelledby={`recommendations-${insight.id}`}
              >
                <h4
                  id={`recommendations-${insight.id}`}
                  className="text-xs font-semibold mb-2 flex items-center"
                >
                  <Target className="h-3 w-3 mr-1" aria-hidden="true" />
                  Recommendations:
                </h4>
                <ul className="text-xs space-y-1" role="list">
                  {insight.recommendations.slice(0, 3).map((rec, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-primary mt-1" aria-hidden="true">
                        •
                      </span>
                      <span>{rec}</span>
                    </li>
                  ))}
                  {insight.recommendations.length > 3 && (
                    <li className="text-gray-500 text-xs">
                      +{insight.recommendations.length - 3} more recommendations
                    </li>
                  )}
                </ul>
              </section>
            )}

          <footer className="flex items-center justify-between mt-3 pt-2 border-t border-current/10">
            <div className="flex items-center text-xs text-gray-600">
              <Clock className="h-3 w-3 mr-1" aria-hidden="true" />
              <time dateTime={insight.generatedAt}>
                Generated {formatDate(insight.generatedAt)}
              </time>
            </div>

            {onActionClick && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onActionClick(insight)}
                className="h-6 text-xs px-2"
              >
                <Info className="h-3 w-3 mr-1" />
                Details
              </Button>
            )}
          </footer>
        </div>
      </div>
    </article>
  );
}
