import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HealthRecord } from "@shared/types";
import {
  FileText,
  Calendar,
  User,
  Eye,
  Share2,
  Download,
  Shield,
} from "lucide-react";

interface RecordCardProps {
  record: HealthRecord;
  onClick?: (record: HealthRecord) => void;
  onShare?: (record: HealthRecord) => void;
  onDownload?: (record: HealthRecord) => void;
  isLoading?: boolean;
  className?: string;
}

export function RecordCard({
  record,
  onClick,
  onShare,
  onDownload,
  isLoading = false,
  className = "",
}: RecordCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Normal":
        return "bg-green-100 text-green-800 border-green-200";
      case "Abnormal":
        return "bg-red-100 text-red-800 border-red-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Active":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Complete":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getAccessLevelIcon = (level: string) => {
    switch (level) {
      case "private":
        return <Shield className="h-3 w-3 text-red-500" />;
      case "emergency":
        return <Shield className="h-3 w-3 text-orange-500" />;
      case "public":
        return <Shield className="h-3 w-3 text-green-500" />;
      default:
        return <Shield className="h-3 w-3 text-gray-500" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <article className={`border rounded-lg p-4 animate-pulse ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <div className="h-6 w-20 bg-gray-200 rounded"></div>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-4 w-16 bg-gray-200 rounded"></div>
            </div>
            <div className="h-5 w-48 bg-gray-200 rounded mb-1"></div>
            <div className="h-4 w-36 bg-gray-200 rounded"></div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-6 w-16 bg-gray-200 rounded"></div>
            <div className="h-8 w-8 bg-gray-200 rounded"></div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`border rounded-lg p-4 hover:bg-gray-50 transition-colors ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
      onClick={() => onClick?.(record)}
      role="button"
      tabIndex={onClick ? 0 : -1}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && onClick) {
          e.preventDefault();
          onClick(record);
        }
      }}
      aria-label={`Medical record: ${record.description} from ${record.provider}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <header className="flex items-center space-x-3 mb-2 flex-wrap">
            <Badge variant="secondary" className="flex items-center space-x-1">
              <FileText className="h-3 w-3" />
              <span>{record.type}</span>
            </Badge>

            <time className="text-sm text-gray-500 flex items-center">
              <Calendar className="h-4 w-4 mr-1" aria-hidden="true" />
              {formatDate(record.date)}
            </time>

            {record.confidenceLevel && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge variant="outline" className="text-xs">
                    AI: {record.confidenceLevel}%
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>
                  <p>AI confidence level for this record</p>
                </TooltipContent>
              </Tooltip>
            )}

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center">
                  {getAccessLevelIcon(record.accessLevel)}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Access level: {record.accessLevel}</p>
              </TooltipContent>
            </Tooltip>
          </header>

          <h3 className="font-semibold mb-1 text-gray-900">
            {record.description}
          </h3>

          <div className="flex items-center text-sm text-gray-600">
            <User className="h-4 w-4 mr-1" aria-hidden="true" />
            <span>Provider: {record.provider}</span>
          </div>

          {record.details?.notes && (
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">
              {record.details.notes}
            </p>
          )}
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <Badge className={getStatusColor(record.status)}>
            {record.status}
          </Badge>

          <div className="flex items-center space-x-1">
            {onDownload && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDownload(record);
                    }}
                    aria-label={`Download ${record.description}`}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Download record</p>
                </TooltipContent>
              </Tooltip>
            )}

            {onShare && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onShare(record);
                    }}
                    aria-label={`Share ${record.description}`}
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Share record</p>
                </TooltipContent>
              </Tooltip>
            )}

            {onClick && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClick(record);
                    }}
                    aria-label={`View details for ${record.description}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>View details</p>
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
