import { toast as sonnerToast } from "sonner";
import {
  CheckCircle,
  AlertTriangle,
  Info,
  XCircle,
  Loader2,
} from "lucide-react";
import React from "react";

export interface ToastOptions {
  title?: string;
  description?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

class ToastManager {
  success(message: string, options?: ToastOptions) {
    return sonnerToast.success(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      action: options?.action
        ? {
            label: options.action.label,
            onClick: options.action.onClick,
          }
        : undefined,
    });
  }

  error(message: string, options?: ToastOptions) {
    return sonnerToast.error(message, {
      description: options?.description,
      duration: options?.duration || 6000,
      action: options?.action
        ? {
            label: options.action.label,
            onClick: options.action.onClick,
          }
        : undefined,
    });
  }

  warning(message: string, options?: ToastOptions) {
    return sonnerToast.warning(message, {
      description: options?.description,
      duration: options?.duration || 5000,
      action: options?.action
        ? {
            label: options.action.label,
            onClick: options.action.onClick,
          }
        : undefined,
    });
  }

  info(message: string, options?: ToastOptions) {
    return sonnerToast.info(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      action: options?.action
        ? {
            label: options.action.label,
            onClick: options.action.onClick,
          }
        : undefined,
    });
  }

  loading(message: string, options?: Omit<ToastOptions, "duration">) {
    return sonnerToast.loading(message, {
      description: options?.description,
    });
  }

  promise<T>(
    promise: Promise<T>,
    {
      loading,
      success,
      error,
    }: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    },
  ) {
    return sonnerToast.promise(promise, {
      loading,
      success,
      error,
    });
  }

  dismiss(id?: string | number) {
    return sonnerToast.dismiss(id);
  }
}

export const toast = new ToastManager();

// Specific toast functions for healthcare app
export const healthcareToasts = {
  // Access Management
  accessGranted: (providerName: string) =>
    toast.success("Access Granted Successfully", {
      description: `${providerName} now has access to your medical records`,
      action: {
        label: "View Access Log",
        onClick: () => (window.location.href = "/dashboard"),
      },
    }),

  accessRevoked: (providerName: string) =>
    toast.success("Access Revoked", {
      description: `${providerName} no longer has access to your records`,
    }),

  accessDenied: (reason: string) =>
    toast.error("Access Request Denied", {
      description: reason,
    }),

  // Wallet Connection
  walletConnected: (address: string) =>
    toast.success("Wallet Connected", {
      description: `Connected to ${address.slice(0, 6)}...${address.slice(-4)}`,
    }),

  walletDisconnected: () =>
    toast.info("Wallet Disconnected", {
      description: "You have been safely disconnected from your wallet",
    }),

  walletError: (error: string) =>
    toast.error("Wallet Connection Failed", {
      description: error,
      action: {
        label: "Try Again",
        onClick: () => window.location.reload(),
      },
    }),

  // AI Analysis
  aiAnalysisStarted: () =>
    toast.info("AI Analysis Started", {
      description: "Analyzing your health data... This may take a few moments",
    }),

  aiAnalysisComplete: (insightsCount: number) =>
    toast.success("AI Analysis Complete", {
      description: `Generated ${insightsCount} new health insights`,
      action: {
        label: "View Insights",
        onClick: () => (window.location.href = "/insights"),
      },
    }),

  aiAnalysisError: () =>
    toast.error("AI Analysis Failed", {
      description: "Unable to analyze your health data at this time",
    }),

  // Data Operations
  recordUploaded: (recordType: string) =>
    toast.success("Record Uploaded", {
      description: `Your ${recordType.toLowerCase()} has been securely stored`,
    }),

  recordDeleted: (recordType: string) =>
    toast.success("Record Deleted", {
      description: `${recordType} has been permanently removed`,
    }),

  dataLoadError: () =>
    toast.error("Failed to Load Data", {
      description:
        "Unable to fetch your health records. Please try refreshing the page.",
      action: {
        label: "Refresh",
        onClick: () => window.location.reload(),
      },
    }),

  // Blockchain Transactions
  transactionPending: (type: string) =>
    toast.loading(`${type} Transaction Pending`, {
      description:
        "Please wait while your transaction is processed on the blockchain",
    }),

  transactionSuccess: (type: string, hash: string) =>
    toast.success(`${type} Transaction Successful`, {
      description: `Transaction hash: ${hash.slice(0, 10)}...`,
      action: {
        label: "View on Etherscan",
        onClick: () => window.open(`https://etherscan.io/tx/${hash}`, "_blank"),
      },
    }),

  transactionFailed: (type: string, reason: string) =>
    toast.error(`${type} Transaction Failed`, {
      description: reason,
    }),

  // Privacy & Consent
  consentGranted: (type: string) =>
    toast.success("Consent Granted", {
      description: `You have granted consent for ${type.toLowerCase()}`,
    }),

  consentRevoked: (type: string) =>
    toast.warning("Consent Revoked", {
      description: `You have revoked consent for ${type.toLowerCase()}`,
    }),

  // System Messages
  maintenanceMode: () =>
    toast.warning("Maintenance Mode", {
      description: "Some features may be temporarily unavailable",
      duration: 8000,
    }),

  networkError: () =>
    toast.error("Network Error", {
      description: "Please check your internet connection and try again",
    }),

  sessionExpired: () =>
    toast.warning("Session Expired", {
      description: "Please reconnect your wallet to continue",
      action: {
        label: "Reconnect",
        onClick: () => (window.location.href = "/connect-wallet"),
      },
    }),
};
