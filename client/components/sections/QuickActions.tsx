import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { LoadingSpinner } from "@/components/ui/loading";
import { toast, healthcareToasts } from "@/lib/toast";
import {
  Brain,
  FileDown,
  Target,
  Calendar,
  CheckCircle,
  ExternalLink,
  Loader2,
} from "lucide-react";

interface QuickAction {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  action: () => void | Promise<void>;
  variant?: "default" | "primary" | "success" | "warning";
  disabled?: boolean;
  badge?: string;
  externalLink?: boolean;
}

interface QuickActionsProps {
  title?: string;
  className?: string;
  actions?: QuickAction[];
  variant?: "sidebar" | "grid";
}

export function QuickActions({
  title = "Quick Actions",
  className = "",
  actions,
  variant = "sidebar",
}: QuickActionsProps) {
  const [loadingActions, setLoadingActions] = useState<Set<string>>(new Set());

  // Default healthcare-specific actions
  const defaultActions: QuickAction[] = [
    {
      id: "generate-analysis",
      icon: Brain,
      title: "Generate New Analysis",
      description:
        "Run a fresh AI-based health analysis using your latest medical records",
      action: async () => {
        // Placeholder function - ready for integration
        await generateAnalysis();
      },
      variant: "primary",
      badge: "AI Powered",
    },
    {
      id: "export-report",
      icon: FileDown,
      title: "Export Health Report",
      description: "Download your complete health summary as a PDF document",
      action: async () => {
        // Placeholder function - ready for integration
        await exportReport();
      },
      variant: "default",
    },
    {
      id: "set-goals",
      icon: Target,
      title: "Set New Goals",
      description:
        "Define personal health improvement goals and track progress",
      action: async () => {
        // Placeholder function - ready for integration
        await openGoalModal();
      },
      variant: "success",
    },
    {
      id: "schedule-checkup",
      icon: Calendar,
      title: "Schedule Checkup",
      description:
        "Book a follow-up consultation with your healthcare provider",
      action: async () => {
        // Placeholder function - ready for integration
        await openScheduleDialog();
      },
      variant: "warning",
      externalLink: true,
    },
  ];

  const actionList = actions || defaultActions;

  const handleActionClick = async (action: QuickAction) => {
    if (action.disabled || loadingActions.has(action.id)) return;

    setLoadingActions((prev) => new Set(prev).add(action.id));

    try {
      await action.action();
    } catch (error) {
      toast.error("Action failed", {
        description:
          error instanceof Error ? error.message : "Please try again",
      });
    } finally {
      setLoadingActions((prev) => {
        const newSet = new Set(prev);
        newSet.delete(action.id);
        return newSet;
      });
    }
  };

  const getActionVariantStyles = (variant?: string) => {
    switch (variant) {
      case "primary":
        return "border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900";
      case "success":
        return "border-green-200 bg-green-50 hover:bg-green-100 text-green-900";
      case "warning":
        return "border-orange-200 bg-orange-50 hover:bg-orange-100 text-orange-900";
      default:
        return "border-gray-200 bg-white hover:bg-blue-50 text-gray-900";
    }
  };

  const getIconVariantStyles = (variant?: string) => {
    switch (variant) {
      case "primary":
        return "bg-blue-100 text-blue-600";
      case "success":
        return "bg-green-100 text-green-600";
      case "warning":
        return "bg-orange-100 text-orange-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <Card className={`${className} shadow-sm`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actionList.map((action) => {
          const Icon = action.icon;
          const isLoading = loadingActions.has(action.id);

          return (
            <Tooltip key={action.id}>
              <TooltipTrigger asChild>
                <div className="group">
                  <Button
                    variant="ghost"
                    className={`w-full h-auto p-4 justify-start text-left transition-all duration-200 border ${getActionVariantStyles(
                      action.variant,
                    )} ${action.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    onClick={() => handleActionClick(action)}
                    disabled={action.disabled || isLoading}
                    aria-label={`${action.title}: ${action.description}`}
                  >
                    <div className="flex items-start space-x-4 w-full">
                      {/* Icon Section */}
                      <div
                        className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${getIconVariantStyles(
                          action.variant,
                        )}`}
                      >
                        {isLoading ? (
                          <LoadingSpinner size="sm" />
                        ) : (
                          <Icon className="h-5 w-5" />
                        )}
                      </div>

                      {/* Content Section */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-sm truncate pr-2">
                            {action.title}
                          </h4>
                          <div className="flex items-center space-x-1 flex-shrink-0">
                            {action.badge && (
                              <Badge variant="outline" className="text-xs">
                                {action.badge}
                              </Badge>
                            )}
                            {action.externalLink && (
                              <ExternalLink className="h-3 w-3 text-gray-400" />
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </Button>
                </div>
              </TooltipTrigger>
              <TooltipContent side="left" className="max-w-64">
                <div className="text-sm">
                  <p className="font-medium mb-1">{action.title}</p>
                  <p className="text-xs text-gray-300">{action.description}</p>
                  {action.externalLink && (
                    <p className="text-xs text-blue-300 mt-1">
                      Opens in new window
                    </p>
                  )}
                </div>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </CardContent>
    </Card>
  );
}

// Integration-ready placeholder functions
// These functions are ready to be connected with real APIs, smart contracts, and UI modals

/**
 * INTEGRATION POINT: AI Analysis
 * Connect with AI API endpoints or smart contracts
 * Replace with actual Ethers.js contract calls or AI service APIs
 */
async function generateAnalysis(): Promise<void> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // TODO: Replace with actual implementation
  // Example integration points:
  // - const contract = new ethers.Contract(contractAddress, abi, signer);
  // - const result = await contract.requestAIAnalysis(patientId);
  // - const aiResponse = await fetch('/api/ai/analyze', { method: 'POST', body: healthData });

  healthcareToasts.aiAnalysisComplete(3);

  // Mock: Trigger UI updates
  window.dispatchEvent(
    new CustomEvent("ai-analysis-complete", {
      detail: { newInsights: 3, timestamp: new Date().toISOString() },
    }),
  );
}

/**
 * INTEGRATION POINT: Report Export
 * Connect with PDF generation APIs or blockchain document storage
 */
async function exportReport(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // TODO: Replace with actual implementation
  // Example integration points:
  // - const reportData = await fetch('/api/reports/generate', { method: 'POST' });
  // - const pdfBuffer = await generatePDF(healthData);
  // - const ipfsHash = await uploadToIPFS(reportBuffer);

  toast.success("Health report exported", {
    description: "Your complete health summary has been downloaded",
    action: {
      label: "View Downloads",
      onClick: () => console.log("Open downloads folder"),
    },
  });

  // Mock: Trigger download
  const mockPdfBlob = new Blob(["Mock PDF content"], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(mockPdfBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `health-report-${new Date().toISOString().split("T")[0]}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * INTEGRATION POINT: Goal Setting
 * Connect with UI modals and blockchain goal tracking contracts
 */
async function openGoalModal(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  // TODO: Replace with actual implementation
  // Example integration points:
  // - setShowGoalModal(true);
  // - const goalContract = new ethers.Contract(goalContractAddress, goalAbi, signer);
  // - await goalContract.setHealthGoal(goalType, targetValue, deadline);

  toast.info("Goal setting feature", {
    description: "Goal setting modal will open here in production",
    action: {
      label: "Learn More",
      onClick: () => console.log("Open goal setting documentation"),
    },
  });
}

/**
 * INTEGRATION POINT: Appointment Scheduling
 * Connect with healthcare provider APIs or scheduling smart contracts
 */
async function openScheduleDialog(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  // TODO: Replace with actual implementation
  // Example integration points:
  // - window.open('https://healthcare-provider.com/schedule', '_blank');
  // - const schedulingAPI = await fetch('/api/providers/availability');
  // - const appointmentContract = new ethers.Contract(scheduleContractAddress, scheduleAbi, signer);

  toast.info("Scheduling integration", {
    description:
      "This will connect with your healthcare provider's scheduling system",
    action: {
      label: "Setup Integration",
      onClick: () => console.log("Open provider integration settings"),
    },
  });
}

// Export individual action creators for reusability
export const quickActionCreators = {
  generateAnalysis,
  exportReport,
  openGoalModal,
  openScheduleDialog,
};
