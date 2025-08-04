import { Loader2, Heart, Brain, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  variant?: "default" | "healthcare" | "ai" | "security";
}

export function LoadingSpinner({
  size = "md",
  className = "",
  variant = "default",
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  };

  const getIcon = () => {
    switch (variant) {
      case "healthcare":
        return (
          <Heart
            className={cn(sizeClasses[size], "animate-pulse text-red-500")}
          />
        );
      case "ai":
        return (
          <Brain
            className={cn(sizeClasses[size], "animate-pulse text-purple-500")}
          />
        );
      case "security":
        return (
          <Shield
            className={cn(sizeClasses[size], "animate-pulse text-blue-500")}
          />
        );
      default:
        return <Loader2 className={cn(sizeClasses[size], "animate-spin")} />;
    }
  };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      {getIcon()}
    </div>
  );
}

interface LoadingCardProps {
  title?: string;
  description?: string;
  variant?: "default" | "healthcare" | "ai" | "security";
  className?: string;
}

export function LoadingCard({
  title = "Loading...",
  description,
  variant = "default",
  className = "",
}: LoadingCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-8 text-center space-y-4 bg-white border rounded-lg",
        className,
      )}
    >
      <LoadingSpinner size="lg" variant={variant} />
      <div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        {description && (
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        )}
      </div>
    </div>
  );
}

interface LoadingOverlayProps {
  isVisible: boolean;
  title?: string;
  description?: string;
  variant?: "default" | "healthcare" | "ai" | "security";
}

export function LoadingOverlay({
  isVisible,
  title = "Processing...",
  description,
  variant = "default",
}: LoadingOverlayProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-sm mx-4">
        <LoadingCard
          title={title}
          description={description}
          variant={variant}
          className="border-0 shadow-none"
        />
      </div>
    </div>
  );
}

// Skeleton loading components
export function RecordSkeleton() {
  return (
    <div className="border rounded-lg p-4 animate-pulse">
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
    </div>
  );
}

export function InsightSkeleton() {
  return (
    <div className="p-4 bg-blue-50 rounded-lg animate-pulse">
      <div className="flex items-start space-x-3">
        <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div className="h-4 w-24 bg-gray-200 rounded"></div>
            <div className="h-4 w-16 bg-gray-200 rounded"></div>
          </div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  );
}

export function AccessLogSkeleton() {
  return (
    <div className="border rounded-lg p-4 animate-pulse">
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
    </div>
  );
}

// Loading states for specific sections
export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
            {[1, 2, 3].map((i) => (
              <RecordSkeleton key={i} />
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="h-6 w-32 bg-gray-200 rounded animate-pulse"></div>
            {[1, 2].map((i) => (
              <InsightSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
