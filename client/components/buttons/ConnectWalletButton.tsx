import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { walletAPI } from "@/lib/api";
import {
  Wallet,
  CheckCircle,
  AlertCircle,
  Loader2,
  ExternalLink,
  Zap,
  Shield,
  LogOut,
} from "lucide-react";

interface ConnectWalletButtonProps {
  onConnect?: (walletInfo: { address: string; chainId: number }) => void;
  onDisconnect?: () => void;
  className?: string;
  size?: "sm" | "default" | "lg";
  variant?: "default" | "outline" | "ghost";
  showStatus?: boolean;
  showTooltip?: boolean;
}

export function ConnectWalletButton({
  onConnect,
  onDisconnect,
  className = "",
  size = "default",
  variant = "default",
  showStatus = true,
  showTooltip = true,
}: ConnectWalletButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [walletType, setWalletType] = useState<
    "metamask" | "walletconnect" | null
  >(null);

  const handleConnect = async (type: "metamask" | "walletconnect") => {
    setIsConnecting(true);
    setError(null);

    try {
      // Check if MetaMask is available
      if (
        type === "metamask" &&
        typeof window !== "undefined" &&
        !window.ethereum
      ) {
        throw new Error(
          "MetaMask is not installed. Please install MetaMask to continue.",
        );
      }

      const result = await walletAPI.connectWallet(type);

      if (result.success && result.data) {
        setIsConnected(true);
        setWalletAddress(result.data.address);
        setWalletType(type);
        onConnect?.(result.data);
      } else {
        throw new Error(result.error || "Failed to connect wallet");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to connect wallet";
      setError(errorMessage);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWalletAddress("");
    setWalletType(null);
    setError(null);
    onDisconnect?.();
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const getWalletIcon = () => {
    if (walletType === "metamask") {
      return (
        <img
          src="/metamask-icon.svg"
          alt="MetaMask"
          className="w-4 h-4"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.nextElementSibling?.removeAttribute("style");
          }}
        />
      );
    }
    return <Wallet className="h-4 w-4" />;
  };

  // Connected state
  if (isConnected && walletAddress) {
    const content = (
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-2">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <div className="flex flex-col">
            <div className="flex items-center space-x-1">
              {getWalletIcon()}
              <span className="font-mono text-sm">
                {formatAddress(walletAddress)}
              </span>
            </div>
            {showStatus && (
              <Badge
                variant="outline"
                className="text-xs bg-green-50 text-green-700 border-green-200"
              >
                Connected
              </Badge>
            )}
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDisconnect}
          className="h-6 w-6 p-0 hover:bg-red-50 hover:text-red-600"
          aria-label="Disconnect wallet"
        >
          <LogOut className="h-3 w-3" />
        </Button>
      </div>
    );

    if (showTooltip) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={`flex items-center p-2 border rounded-lg bg-green-50 border-green-200 ${className}`}
            >
              {content}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-sm">
              <p className="font-medium">Wallet Connected</p>
              <p className="text-xs text-gray-600">Address: {walletAddress}</p>
              <p className="text-xs text-gray-600">Network: Ethereum Mainnet</p>
            </div>
          </TooltipContent>
        </Tooltip>
      );
    }

    return (
      <div
        className={`flex items-center p-2 border rounded-lg bg-green-50 border-green-200 ${className}`}
      >
        {content}
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={className}>
        <Alert variant="destructive" className="mb-2">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-sm">{error}</AlertDescription>
        </Alert>
        <div className="flex space-x-2">
          <Button
            onClick={() => handleConnect("metamask")}
            disabled={isConnecting}
            size={size}
            variant="outline"
            className="flex items-center space-x-2"
          >
            <Wallet className="h-4 w-4" />
            <span>Try Again</span>
          </Button>
        </div>
      </div>
    );
  }

  // Connecting state
  if (isConnecting) {
    return (
      <Button disabled size={size} variant={variant} className={className}>
        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
        Connecting...
      </Button>
    );
  }

  // Initial state - show connect options
  const connectButton = (
    <div className={`flex flex-col space-y-2 ${className}`}>
      <div className="flex space-x-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              onClick={() => handleConnect("metamask")}
              size={size}
              variant={variant}
              className="flex items-center space-x-2"
            >
              <Wallet className="h-4 w-4" />
              <span>MetaMask</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-sm max-w-64">
              <p className="font-medium mb-1">Connect with MetaMask</p>
              <p className="text-xs text-gray-600">
                Secure wallet connection to access your health records on the
                blockchain
              </p>
              <div className="flex items-center mt-2 text-xs text-green-600">
                <Shield className="h-3 w-3 mr-1" />
                <span>Your private keys never leave your device</span>
              </div>
            </div>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              onClick={() => handleConnect("walletconnect")}
              size={size}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <Zap className="h-4 w-4" />
              <span>WalletConnect</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-sm max-w-64">
              <p className="font-medium mb-1">Connect with WalletConnect</p>
              <p className="text-xs text-gray-600">
                Connect with 100+ supported wallets including mobile wallets
              </p>
              <div className="flex items-center mt-2 text-xs text-blue-600">
                <ExternalLink className="h-3 w-3 mr-1" />
                <span>Scan QR code with your mobile wallet</span>
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </div>

      {showStatus && (
        <p className="text-xs text-gray-500 text-center">
          Connect your wallet to access health records
        </p>
      )}
    </div>
  );

  return connectButton;
}

// Global declaration for MetaMask
declare global {
  interface Window {
    ethereum?: any;
  }
}
