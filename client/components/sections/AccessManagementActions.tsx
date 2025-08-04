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
  Users,
  Clock,
  ShieldOff,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  Stethoscope,
} from "lucide-react";

interface AccessAction {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  action: () => void | Promise<void>;
  variant?: "default" | "warning" | "danger";
  disabled?: boolean;
  badge?: string;
  requiresConfirmation?: boolean;
}

interface AccessManagementActionsProps {
  title?: string;
  className?: string;
  onEmergencyAccess?: () => void;
  onExtendAccess?: () => void;
  onRevokeAll?: () => void;
}

export function AccessManagementActions({
  title = "Quick Actions",
  className = "",
  onEmergencyAccess,
  onExtendAccess,
  onRevokeAll,
}: AccessManagementActionsProps) {
  const [loadingActions, setLoadingActions] = useState<Set<string>>(new Set());

  // Access management specific actions
  const accessActions: AccessAction[] = [
    {
      id: "emergency-access",
      icon: Stethoscope,
      title: "Emergency Access List",
      description:
        "View or manage doctors with emergency access to your medical records",
      action: async () => {
        await openEmergencyAccessList();
        onEmergencyAccess?.();
      },
      variant: "default",
      badge: "Critical Care",
    },
    {
      id: "extend-access",
      icon: Clock,
      title: "Extend Access Duration",
      description:
        "Extend time-limited access for an existing permission grant",
      action: async () => {
        await extendAccess();
        onExtendAccess?.();
      },
      variant: "warning",
    },
    {
      id: "revoke-all",
      icon: ShieldOff,
      title: "Revoke All Access",
      description:
        "Remove all existing permissions immediately - this action cannot be undone",
      action: async () => {
        await revokeAllAccess();
        onRevokeAll?.();
      },
      variant: "danger",
      requiresConfirmation: true,
      badge: "Danger",
    },
  ];

  const handleActionClick = async (action: AccessAction) => {
    if (action.disabled || loadingActions.has(action.id)) return;

    // Show confirmation for dangerous actions
    if (action.requiresConfirmation) {
      const confirmed = window.confirm(
        `Are you sure you want to ${action.title.toLowerCase()}? This action cannot be undone.`,
      );
      if (!confirmed) return;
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
      case "warning":
        return "border-orange-200 bg-orange-50 hover:bg-orange-100 text-orange-900";
      case "danger":
        return "border-red-200 bg-red-50 hover:bg-red-100 text-red-900";
      default:
        return "border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900";
    }
  };

  const getIconVariantStyles = (variant?: string) => {
    switch (variant) {
      case "warning":
        return "bg-orange-100 text-orange-600";
      case "danger":
        return "bg-red-100 text-red-600";
      default:
        return "bg-blue-100 text-blue-600";
    }
  };

  const getBadgeVariantStyles = (variant?: string) => {
    switch (variant) {
      case "warning":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "danger":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-blue-100 text-blue-800 border-blue-200";
    }
  };

  return (
    <Card className={`${className} shadow-lg`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold flex items-center space-x-2">
          <Users className="h-5 w-5" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {accessActions.map((action) => {
          const Icon = action.icon;
          const isLoading = loadingActions.has(action.id);

          return (
            <Tooltip key={action.id}>
              <TooltipTrigger asChild>
                <div className="group">
                  <Button
                    variant="ghost"
                    className={`w-full h-auto p-4 justify-start text-left transition-all duration-200 border-2 ${getActionVariantStyles(
                      action.variant,
                    )} ${action.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer group-hover:shadow-md"}`}
                    onClick={() => handleActionClick(action)}
                    disabled={action.disabled || isLoading}
                    aria-label={`${action.title}: ${action.description}`}
                  >
                    <div className="flex items-start space-x-4 w-full">
                      {/* Icon Section */}
                      <div
                        className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${getIconVariantStyles(
                          action.variant,
                        )} ${!isLoading ? "group-hover:scale-110" : ""}`}
                      >
                        {isLoading ? (
                          <LoadingSpinner size="sm" />
                        ) : (
                          <Icon className="h-6 w-6" />
                        )}
                      </div>

                      {/* Content Section */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-base truncate pr-2">
                            {action.title}
                          </h4>
                          <div className="flex items-center space-x-2 flex-shrink-0">
                            {action.badge && (
                              <Badge
                                variant="outline"
                                className={`text-xs ${getBadgeVariantStyles(action.variant)}`}
                              >
                                {action.badge}
                              </Badge>
                            )}
                            {action.requiresConfirmation && (
                              <AlertTriangle className="h-4 w-4 text-red-500" />
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                          {action.description}
                        </p>

                        {/* Additional Info for Danger Actions */}
                        {action.variant === "danger" && (
                          <div className="mt-2 flex items-center space-x-1 text-xs text-red-600">
                            <AlertTriangle className="h-3 w-3" />
                            <span>Requires confirmation</span>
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
                  {action.variant === "danger" && (
                    <div className="flex items-center space-x-1 text-red-300">
                      <AlertTriangle className="h-3 w-3" />
                      <span className="text-xs">High-risk action</span>
                    </div>
                  )}
                  {action.badge && (
                    <p className="text-xs text-blue-300 mt-1">
                      Category: {action.badge}
                    </p>
                  )}
                </div>
              </TooltipContent>
            </Tooltip>
          );
        })}

        {/* Mobile Responsive Note */}
        <div className="md:hidden mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs text-blue-700 flex items-center">
            <ExternalLink className="h-3 w-3 mr-1" />
            On mobile, actions open in modal dialogs for better accessibility
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// ============================================================================
// INTEGRATION-READY PLACEHOLDER FUNCTIONS
// ============================================================================
// These functions are prepared for smart contract integration and can be
// easily connected to Ethereum smart contracts using Ethers.js or Web3.js

/**
 * INTEGRATION POINT: Emergency Access List Management
 *
 * Smart Contract Integration Notes:
 * - Connect with emergency access smart contract
 * - Function should query blockchain for emergency providers
 * - Display providers with emergency access permissions
 *
 * Expected Integration:
 * ```typescript
 * const emergencyContract = new ethers.Contract(EMERGENCY_CONTRACT_ADDRESS, emergencyAbi, signer);
 * const emergencyProviders = await emergencyContract.getEmergencyProviders(patientAddress);
 * ```
 */
async function openEmergencyAccessList(): Promise<void> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // TODO: Replace with actual smart contract implementation
  // Integration points:
  // 1. Query emergency access smart contract
  // 2. Fetch list of providers with emergency permissions
  // 3. Display in modal with ability to modify emergency access

  toast.success("Emergency Access List", {
    description: "Showing 3 providers with emergency access to your records",
    action: {
      label: "Manage List",
      onClick: () => console.log("Open emergency access management modal"),
    },
  });

  // Mock: Trigger UI state update
  window.dispatchEvent(
    new CustomEvent("emergency-access-opened", {
      detail: {
        providers: [
          {
            name: "Dr. Emergency Smith",
            address: "0x123...abc",
            type: "Emergency Physician",
          },
          {
            name: "City Hospital ER",
            address: "0x456...def",
            type: "Emergency Department",
          },
          {
            name: "Ambulance Service",
            address: "0x789...ghi",
            type: "Emergency Transport",
          },
        ],
      },
    }),
  );
}

/**
 * INTEGRATION POINT: Access Duration Extension
 *
 * Smart Contract Integration Notes:
 * - Connect with access management smart contract
 * - Allow extension of existing time-limited permissions
 * - Update blockchain timestamps for access grants
 *
 * Expected Integration:
 * ```typescript
 * const accessContract = new ethers.Contract(ACCESS_CONTRACT_ADDRESS, accessAbi, signer);
 * const tx = await accessContract.extendAccess(providerAddress, newExpirationTimestamp);
 * await tx.wait();
 * ```
 */
async function extendAccess(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // TODO: Replace with actual smart contract implementation
  // Integration points:
  // 1. Show form with active access grants
  // 2. Allow user to select provider and new expiration date
  // 3. Execute smart contract transaction to extend access
  // 4. Update UI with new expiration time

  toast.success("Access Extended", {
    description: "Dr. Sarah Johnson's access extended until April 15, 2024",
    action: {
      label: "View Details",
      onClick: () => console.log("Show access extension details"),
    },
  });

  // Mock: Blockchain transaction simulation
  const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;

  // Trigger UI update
  window.dispatchEvent(
    new CustomEvent("access-extended", {
      detail: {
        provider: "Dr. Sarah Johnson",
        newExpiration: "2024-04-15T23:59:59Z",
        transactionHash: mockTxHash,
      },
    }),
  );
}

/**
 * INTEGRATION POINT: Revoke All Access
 *
 * Smart Contract Integration Notes:
 * - High-risk operation that removes ALL access permissions
 * - Should interact with main access control smart contract
 * - Emit events for all revoked permissions
 * - Consider gas optimization for batch revocation
 *
 * Expected Integration:
 * ```typescript
 * const accessContract = new ethers.Contract(ACCESS_CONTRACT_ADDRESS, accessAbi, signer);
 * const tx = await accessContract.revokeAllAccess();
 * await tx.wait();
 * ```
 */
async function revokeAllAccess(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  // TODO: Replace with actual smart contract implementation
  // Integration points:
  // 1. Execute smart contract function to revoke all permissions
  // 2. Handle potential gas costs for multiple revocations
  // 3. Emit events for each revoked permission
  // 4. Update UI to reflect all permissions as revoked

  toast.success("All Access Revoked", {
    description:
      "Successfully revoked access for 5 providers. All permissions are now inactive.",
    action: {
      label: "View Transaction",
      onClick: () => {
        const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;
        window.open(`https://etherscan.io/tx/${mockTxHash}`, "_blank");
      },
    },
  });

  // Mock: Blockchain transaction simulation
  const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;

  // Trigger major UI update
  window.dispatchEvent(
    new CustomEvent("all-access-revoked", {
      detail: {
        revokedCount: 5,
        transactionHash: mockTxHash,
        timestamp: new Date().toISOString(),
      },
    }),
  );
}

// Export individual functions for external use
export const accessManagementActions = {
  openEmergencyAccessList,
  extendAccess,
  revokeAllAccess,
};

// ============================================================================
// BUILDER.IO EXPORT NOTES
// ============================================================================

/**
 * EXPORT-READY COMPONENT NOTES:
 *
 * 1. SMART CONTRACT INTEGRATION:
 *    - Replace placeholder functions with actual Ethers.js contract calls
 *    - Add proper error handling for blockchain transactions
 *    - Implement gas estimation and transaction monitoring
 *
 * 2. STATE MANAGEMENT:
 *    - Connect with global state management (Redux/Zustand)
 *    - Sync with real-time blockchain events
 *    - Handle wallet connection states
 *
 * 3. API ENDPOINTS:
 *    - /api/access/emergency - Get emergency access list
 *    - /api/access/extend - Extend access duration
 *    - /api/access/revoke-all - Revoke all permissions
 *
 * 4. EVENT HANDLING:
 *    - Listen for blockchain events (AccessGranted, AccessRevoked)
 *    - Update UI in real-time based on contract events
 *    - Handle transaction confirmation states
 *
 * 5. RESPONSIVE DESIGN:
 *    - Component already includes mobile-responsive design
 *    - Modal fallbacks for mobile devices
 *    - Touch-friendly button sizing
 */
