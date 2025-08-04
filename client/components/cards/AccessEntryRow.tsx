import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AccessLog } from "@shared/types";
import {
  User,
  Clock,
  Shield,
  AlertTriangle,
  CheckCircle,
  Eye,
  MoreVertical,
  Globe,
  Monitor,
  Smartphone,
} from "lucide-react";

interface AccessEntryRowProps {
  accessLog: AccessLog;
  onViewDetails?: (log: AccessLog) => void;
  onRevokeAccess?: (log: AccessLog) => void;
  isLoading?: boolean;
  className?: string;
}

export function AccessEntryRow({
  accessLog,
  onViewDetails,
  onRevokeAccess,
  isLoading = false,
  className = "",
}: AccessEntryRowProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Granted":
        return "bg-green-100 text-green-800 border-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Denied":
        return "bg-red-100 text-red-800 border-red-200";
      case "Expired":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "Revoked":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Granted":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "Pending":
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case "Denied":
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case "Expired":
        return <Clock className="h-4 w-4 text-gray-600" />;
      case "Revoked":
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default:
        return <Shield className="h-4 w-4 text-gray-600" />;
    }
  };

  const getAccessLevelColor = (level: string) => {
    switch (level) {
      case "Full Access":
        return "bg-blue-100 text-blue-800";
      case "Read Only":
        return "bg-gray-100 text-gray-800";
      case "Emergency Only":
        return "bg-red-100 text-red-800";
      case "Specific Records":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getDeviceIcon = (browserInfo?: string) => {
    if (!browserInfo) return <Monitor className="h-3 w-3" />;

    const isMobile = /mobile|android|iphone|ipad/i.test(browserInfo);
    return isMobile ? (
      <Smartphone className="h-3 w-3" />
    ) : (
      <Monitor className="h-3 w-3" />
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatWalletAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (isLoading) {
    return (
      <article className={`border rounded-lg p-4 animate-pulse ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <div className="h-4 w-4 bg-gray-200 rounded"></div>
              <div className="h-4 w-32 bg-gray-200 rounded"></div>
              <div className="h-4 w-20 bg-gray-200 rounded"></div>
            </div>
            <div className="h-4 w-40 bg-gray-200 rounded mb-1"></div>
            <div className="h-4 w-28 bg-gray-200 rounded"></div>
          </div>
          <div className="h-6 w-16 bg-gray-200 rounded"></div>
        </div>
      </article>
    );
  }

  const isRecentAccess =
    new Date(accessLog.accessTime) > new Date(Date.now() - 24 * 60 * 60 * 1000);

  return (
    <article
      className={`border rounded-lg p-4 transition-colors hover:bg-gray-50 ${
        isRecentAccess ? "border-blue-200 bg-blue-50/30" : ""
      } ${className}`}
      role="article"
      aria-labelledby={`access-${accessLog.id}-title`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <header className="flex items-center space-x-3 mb-2 flex-wrap">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center">
                  {getStatusIcon(accessLog.status)}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Status: {accessLog.status}</p>
              </TooltipContent>
            </Tooltip>

            <h3
              id={`access-${accessLog.id}-title`}
              className="font-semibold text-gray-900 truncate"
            >
              {accessLog.accessor}
            </h3>

            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="text-xs font-mono">
                  {formatWalletAddress(accessLog.walletAddress)}
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Wallet: {accessLog.walletAddress}</p>
              </TooltipContent>
            </Tooltip>

            {isRecentAccess && (
              <Badge
                variant="outline"
                className="text-xs bg-blue-50 text-blue-700 border-blue-200"
              >
                Recent
              </Badge>
            )}
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600 mb-2">
            <div className="flex items-center space-x-1">
              <span className="font-medium">Purpose:</span>
              <span className="truncate">{accessLog.purpose}</span>
            </div>

            <div className="flex items-center space-x-1">
              <Badge
                className={getAccessLevelColor(accessLog.accessLevel)}
                variant="secondary"
              >
                {accessLog.accessLevel}
              </Badge>
            </div>

            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" aria-hidden="true" />
              <span>Duration: {accessLog.duration}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <time
                dateTime={accessLog.accessTime}
                className="flex items-center space-x-1"
              >
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>{formatDate(accessLog.accessTime)}</span>
              </time>

              {accessLog.recordsAccessed && (
                <span className="flex items-center space-x-1">
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  <span>{accessLog.recordsAccessed.length} record(s)</span>
                </span>
              )}

              {accessLog.ipAddress && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="flex items-center space-x-1">
                      <Globe className="h-3 w-3" aria-hidden="true" />
                      <span>{accessLog.ipAddress}</span>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>IP Address: {accessLog.ipAddress}</p>
                  </TooltipContent>
                </Tooltip>
              )}

              {accessLog.browserInfo && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="flex items-center space-x-1">
                      {getDeviceIcon(accessLog.browserInfo)}
                      <span className="truncate max-w-20">
                        {accessLog.browserInfo}
                      </span>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Browser: {accessLog.browserInfo}</p>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <Badge className={getStatusColor(accessLog.status)}>
            {accessLog.status}
          </Badge>

          <div className="flex items-center">
            {onViewDetails && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewDetails(accessLog)}
                    aria-label={`View details for ${accessLog.accessor}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>View details</p>
                </TooltipContent>
              </Tooltip>
            )}

            {(onRevokeAccess || onViewDetails) && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="sm" aria-label="More options">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>More options</p>
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
