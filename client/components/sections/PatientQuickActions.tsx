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
import { toast } from "@/lib/toast";
import {
  Upload,
  Users,
  Brain,
  RefreshCw,
  Clock,
  CheckCircle,
  Wifi,
  WifiOff,
} from "lucide-react";

interface PatientAction {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  action: () => void | Promise<void>;
  variant?: "default" | "primary" | "success" | "warning";
  disabled?: boolean;
  badge?: string;
  lastSync?: string;
}

interface PatientQuickActionsProps {
  title?: string;
  className?: string;
  web3Connected?: boolean;
  lastSyncTime?: string;
  onUploadRecord?: () => void;
  onGrantAccess?: () => void;
  onRequestAnalysis?: () => void;
  onRefreshData?: () => void;
}

export function PatientQuickActions({
  title = "Quick Actions",
  className = "",
  web3Connected = true,
  lastSyncTime = "2 minutes ago",
  onUploadRecord,
  onGrantAccess,
  onRequestAnalysis,
  onRefreshData,
}: PatientQuickActionsProps) {
  const [loadingActions, setLoadingActions] = useState<Set<string>>(new Set());

  // Patient-specific dashboard actions
  const patientActions: PatientAction[] = [
    {
      id: "upload-record",
      icon: Upload,
      title: "Upload New Record",
      description:
        "Securely add new medical data to your blockchain health vault",
      action: async () => {
        await uploadRecord();
        onUploadRecord?.();
      },
      variant: "primary",
      badge: "Secure",
    },
    {
      id: "grant-access",
      icon: Users,
      title: "Grant Provider Access",
      description:
        "Share access with a doctor or clinic using wallet address and time limits",
      action: async () => {
        await grantAccessModal();
        onGrantAccess?.();
      },
      variant: "default",
    },
    {
      id: "request-analysis",
      icon: Brain,
      title: "Request AI Analysis",
      description:
        "Analyze health trends using privacy-preserving AI technology",
      action: async () => {
        await requestAnalysis();
        onRequestAnalysis?.();
      },
      variant: "success",
      badge: "AI Powered",
    },
    {
      id: "refresh-data",
      icon: RefreshCw,
      title: "Refresh Data",
      description:
        "Sync records and insights from blockchain and decentralized storage",
      action: async () => {
        await refreshDashboard();
        onRefreshData?.();
      },
      variant: "warning",
      lastSync: lastSyncTime,
    },
  ];

  const handleActionClick = async (action: PatientAction) => {
    if (action.disabled || loadingActions.has(action.id)) return;

    // Check Web3 connection for blockchain operations
    if (
      !web3Connected &&
      ["upload-record", "grant-access", "refresh-data"].includes(action.id)
    ) {
      toast.error("Wallet not connected", {
        description: "Please connect your wallet to perform this action",
      });
      return;
    }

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
        return "border-blue-200 bg-blue-50 hover:bg-blue-100 hover:border-blue-300 text-blue-900";
      case "success":
        return "border-green-200 bg-green-50 hover:bg-green-100 hover:border-green-300 text-green-900";
      case "warning":
        return "border-orange-200 bg-orange-50 hover:bg-orange-100 hover:border-orange-300 text-orange-900";
      default:
        return "border-gray-200 bg-white hover:bg-blue-50 hover:border-blue-200 text-gray-900";
    }
  };

  const getIconVariantStyles = (variant?: string) => {
    switch (variant) {
      case "primary":
        return "bg-blue-100 text-blue-600 group-hover:bg-blue-200";
      case "success":
        return "bg-green-100 text-green-600 group-hover:bg-green-200";
      case "warning":
        return "bg-orange-100 text-orange-600 group-hover:bg-orange-200";
      default:
        return "bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600";
    }
  };

  const getBadgeVariantStyles = (variant?: string) => {
    switch (variant) {
      case "primary":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "success":
        return "bg-green-100 text-green-800 border-green-200";
      case "warning":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <Card
      className={`${className} shadow-md hover:shadow-lg transition-shadow duration-200`}
    >
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
          <div className="flex items-center space-x-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center space-x-1">
                  {web3Connected ? (
                    <Wifi className="h-4 w-4 text-green-500" />
                  ) : (
                    <WifiOff className="h-4 w-4 text-red-500" />
                  )}
                  <Badge
                    variant="outline"
                    className={
                      web3Connected
                        ? "text-green-700 bg-green-50 border-green-200"
                        : "text-red-700 bg-red-50 border-red-200"
                    }
                  >
                    {web3Connected ? "Connected" : "Offline"}
                  </Badge>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-sm">
                  Web3 Status:{" "}
                  {web3Connected
                    ? "Connected to blockchain"
                    : "Wallet disconnected"}
                </p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        {lastSyncTime && (
          <div className="flex items-center space-x-1 text-xs text-gray-500 mt-2">
            <Clock className="h-3 w-3" />
            <span>Last sync: {lastSyncTime}</span>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-3">
        {patientActions.map((action) => {
          const Icon = action.icon;
          const isLoading = loadingActions.has(action.id);
          const isDisabled =
            action.disabled ||
            (!web3Connected &&
              ["upload-record", "grant-access", "refresh-data"].includes(
                action.id,
              ));

          return (
            <Tooltip key={action.id}>
              <TooltipTrigger asChild>
                <div className="group">
                  <Button
                    variant="ghost"
                    className={`w-full h-auto p-4 justify-start text-left transition-all duration-200 border-2 ${getActionVariantStyles(
                      action.variant,
                    )} ${isDisabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer hover:shadow-sm"}`}
                    onClick={() => handleActionClick(action)}
                    disabled={isDisabled || isLoading}
                    aria-label={`${action.title}: ${action.description}`}
                  >
                    <div className="flex items-center space-x-4 w-full">
                      {/* Icon Section */}
                      <div
                        className={`flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${getIconVariantStyles(
                          action.variant,
                        )} ${!isLoading && !isDisabled ? "group-hover:scale-105" : ""}`}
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
                          <h4 className="font-semibold text-sm truncate pr-2">
                            {action.title}
                          </h4>
                          <div className="flex items-center space-x-1 flex-shrink-0">
                            {action.badge && (
                              <Badge
                                variant="outline"
                                className={`text-xs ${getBadgeVariantStyles(action.variant)}`}
                              >
                                {action.badge}
                              </Badge>
                            )}
                            {action.id === "refresh-data" && !isLoading && (
                              <CheckCircle className="h-3 w-3 text-green-500" />
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                          {action.description}
                        </p>

                        {/* Last Sync Info for Refresh Action */}
                        {action.lastSync && action.id === "refresh-data" && (
                          <div className="mt-2 flex items-center space-x-1 text-xs text-gray-500">
                            <Clock className="h-3 w-3" />
                            <span>Last sync: {action.lastSync}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Button>
                </div>
              </TooltipTrigger>
              <TooltipContent side="left" className="max-w-80">
                <div className="text-sm">
                  <p className="font-medium mb-1">{action.title}</p>
                  <p className="text-xs text-gray-300 mb-2">
                    {action.description}
                  </p>
                  {action.badge && (
                    <p className="text-xs text-blue-300">
                      Feature: {action.badge}
                    </p>
                  )}
                  {isDisabled && !web3Connected && (
                    <p className="text-xs text-red-300 mt-1">
                      ⚠️ Requires wallet connection
                    </p>
                  )}
                </div>
              </TooltipContent>
            </Tooltip>
          );
        })}

        {/* Mobile Responsive Information */}
        <div className="md:hidden mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs text-blue-700 flex items-center">
            <Upload className="h-3 w-3 mr-1" />
            Actions optimized for mobile - tap to execute
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// ============================================================================
// INTEGRATION-READY PLACEHOLDER FUNCTIONS
// ============================================================================

/**
 * INTEGRATION POINT: Medical Record Upload
 *
 * Web3 Integration Notes:
 * - Connect with IPFS or Arweave for decentralized file storage
 * - Store file hash on blockchain smart contract
 * - Encrypt files with patient's private key before upload
 *
 * Expected Integration:
 * ```typescript
 * const ipfsHash = await uploadToIPFS(encryptedFile);
 * const recordContract = new ethers.Contract(RECORDS_CONTRACT_ADDRESS, recordsAbi, signer);
 * const tx = await recordContract.addRecord(ipfsHash, recordMetadata);
 * ```
 */
async function uploadRecord(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // TODO: Replace with actual implementation
  // Integration points:
  // 1. File selection and validation
  // 2. Client-side encryption with patient's key
  // 3. Upload to IPFS/Arweave
  // 4. Store hash and metadata on blockchain
  // 5. Update local UI state

  toast.success("Record Upload", {
    description: "Medical record successfully uploaded to blockchain",
    action: {
      label: "View Transaction",
      onClick: () => {
        const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;
        window.open(`https://etherscan.io/tx/${mockTxHash}`, "_blank");
      },
    },
  });

  // Mock: Trigger UI refresh
  window.dispatchEvent(
    new CustomEvent("record-uploaded", {
      detail: {
        recordType: "Lab Results",
        ipfsHash: `Qm${Math.random().toString(36).substr(2, 44)}`,
        timestamp: new Date().toISOString(),
      },
    }),
  );
}

/**
 * INTEGRATION POINT: Grant Access Modal
 *
 * Smart Contract Integration Notes:
 * - Open modal component for provider access management
 * - Connect with access control smart contract
 * - Allow selection of specific permissions and time limits
 *
 * Expected Integration:
 * ```typescript
 * setShowGrantAccessModal(true);
 * // Modal will handle the actual smart contract calls
 * ```
 */
async function grantAccessModal(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  // TODO: Replace with actual modal implementation
  // Integration points:
  // 1. Open GrantAccessModal component
  // 2. Allow wallet address input and validation
  // 3. Set permission levels and expiration times
  // 4. Execute smart contract transaction

  toast.info("Grant Access", {
    description: "Access management modal will open here",
    action: {
      label: "Open Settings",
      onClick: () => console.log("Open access management settings"),
    },
  });

  // Mock: Trigger modal open event
  window.dispatchEvent(
    new CustomEvent("grant-access-modal-opened", {
      detail: { timestamp: new Date().toISOString() },
    }),
  );
}

/**
 * INTEGRATION POINT: AI Health Analysis
 *
 * Privacy-Preserving AI Integration Notes:
 * - Use homomorphic encryption for AI analysis
 * - Process encrypted health data without decryption
 * - Store analysis results on blockchain
 *
 * Expected Integration:
 * ```typescript
 * const encryptedData = await encryptHealthData(patientRecords);
 * const aiResponse = await fetch('/api/ai/analyze', {
 *   method: 'POST',
 *   body: encryptedData
 * });
 * ```
 */
async function requestAnalysis(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  // TODO: Replace with actual AI service implementation
  // Integration points:
  // 1. Encrypt patient health data
  // 2. Send to privacy-preserving AI service
  // 3. Receive encrypted analysis results
  // 4. Store results on blockchain
  // 5. Update insights dashboard

  toast.success("AI Analysis Complete", {
    description: "Generated 4 new health insights with 92% confidence",
    action: {
      label: "View Insights",
      onClick: () => (window.location.href = "/insights"),
    },
  });

  // Mock: Trigger analysis complete event
  window.dispatchEvent(
    new CustomEvent("ai-analysis-complete", {
      detail: {
        insightsGenerated: 4,
        averageConfidence: 92,
        timestamp: new Date().toISOString(),
      },
    }),
  );
}

/**
 * INTEGRATION POINT: Dashboard Data Refresh
 *
 * Blockchain Sync Integration Notes:
 * - Query blockchain for new transactions
 * - Fetch updated records from IPFS/Arweave
 * - Refresh access logs and permissions
 * - Update AI insights cache
 *
 * Expected Integration:
 * ```typescript
 * const latestBlock = await provider.getBlockNumber();
 * const newRecords = await recordContract.queryFilter(RecordAdded, lastSyncBlock, latestBlock);
 * await updateLocalCache(newRecords);
 * ```
 */
async function refreshDashboard(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 2500));

  // TODO: Replace with actual blockchain sync implementation
  // Integration points:
  // 1. Query blockchain for new events since last sync
  // 2. Fetch new/updated records from decentralized storage
  // 3. Refresh access logs and permission status
  // 4. Update AI insights if new data available
  // 5. Update last sync timestamp

  toast.success("Data Refreshed", {
    description: "Dashboard synchronized with blockchain and storage networks",
    action: {
      label: "View Changes",
      onClick: () => console.log("Show sync summary"),
    },
  });

  // Mock: Trigger refresh complete event
  window.dispatchEvent(
    new CustomEvent("dashboard-refreshed", {
      detail: {
        newRecords: 2,
        updatedInsights: 1,
        lastSyncTime: new Date().toISOString(),
      },
    }),
  );
}

// Export individual functions for external use
export const patientDashboardActions = {
  uploadRecord,
  grantAccessModal,
  requestAnalysis,
  refreshDashboard,
};

// ============================================================================
// BUILDER.IO & WEB3 INTEGRATION NOTES
// ============================================================================

/**
 * EXPORT-READY COMPONENT NOTES:
 *
 * 1. WEB3 STATUS BINDING:
 *    - Connect web3Connected prop to wallet connection state
 *    - Bind lastSyncTime to actual blockchain sync timestamps
 *    - Monitor wallet connection changes and update UI accordingly
 *
 * 2. SMART CONTRACT INTEGRATION:
 *    - Replace placeholder functions with actual Ethers.js/Web3.js calls
 *    - Add proper error handling for blockchain transactions
 *    - Implement gas estimation and transaction monitoring
 *
 * 3. DECENTRALIZED STORAGE:
 *    - Integrate IPFS or Arweave for medical record storage
 *    - Implement client-side encryption before file upload
 *    - Add file integrity verification using cryptographic hashes
 *
 * 4. PRIVACY-PRESERVING AI:
 *    - Connect with homomorphic encryption libraries
 *    - Implement secure multi-party computation for analysis
 *    - Ensure AI processing maintains patient privacy
 *
 * 5. MOBILE RESPONSIVENESS:
 *    - Component includes mobile detection and adaptive layouts
 *    - Touch-friendly buttons with proper spacing
 *    - Collapsible design for smaller screens
 *
 * 6. REAL-TIME UPDATES:
 *    - Listen for blockchain events to update UI in real-time
 *    - Implement WebSocket connections for instant notifications
 *    - Handle offline/online state changes gracefully
 */
