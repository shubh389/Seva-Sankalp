import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  ChevronDown,
  Copy,
  Globe,
} from "lucide-react";

interface UnifiedWalletButtonProps {
  onConnect?: (walletInfo: { address: string; chainId: number }) => void;
  onDisconnect?: () => void;
  className?: string;
  size?: "sm" | "default" | "lg";
  variant?: "default" | "outline" | "ghost";
  showStatus?: boolean;
}

export function UnifiedWalletButton({
  onConnect,
  onDisconnect,
  className = "",
  size = "default",
  variant = "default",
  showStatus = true,
}: UnifiedWalletButtonProps) {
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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getWalletIcon = () => {
    if (walletType === "metamask") {
      return <Wallet className="h-4 w-4 text-orange-500" />;
    }
    if (walletType === "walletconnect") {
      return <Zap className="h-4 w-4 text-blue-500" />;
    }
    return <Wallet className="h-4 w-4" />;
  };

  const getWalletName = () => {
    if (walletType === "metamask") return "MetaMask";
    if (walletType === "walletconnect") return "WalletConnect";
    return "Wallet";
  };

  // Connected state
  if (isConnected && walletAddress) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size={size}
            className={`${className} bg-green-50 border-green-200 hover:bg-green-100 text-green-700`}
          >
            <div className="flex items-center space-x-2">
              {getWalletIcon()}
              <span className="font-mono text-sm hidden sm:inline">
                {formatAddress(walletAddress)}
              </span>
              <CheckCircle className="h-3 w-3 text-green-600" />
              <ChevronDown className="h-3 w-3" />
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2">
                {getWalletIcon()}
                <span className="font-medium">{getWalletName()}</span>
                <Badge
                  variant="outline"
                  className="text-xs bg-green-50 text-green-700"
                >
                  Connected
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-mono text-sm text-gray-600">
                  {walletAddress}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(walletAddress)}
                  className="h-6 w-6 p-0"
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="flex items-center space-x-2 text-gray-600">
            <Globe className="h-4 w-4" />
            <span>Network: Ethereum Mainnet</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex items-center space-x-2 text-gray-600">
            <Shield className="h-4 w-4" />
            <span>Your keys, your control</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={handleDisconnect}
            className="text-red-600 focus:text-red-600 focus:bg-red-50"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Disconnect Wallet
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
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
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size={size}
              className="flex items-center space-x-2"
            >
              <AlertCircle className="h-4 w-4 text-red-500" />
              <span>Try Again</span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            <DropdownMenuLabel>Choose Wallet</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => handleConnect("metamask")}>
              <div className="flex items-center space-x-3 w-full">
                <Wallet className="h-5 w-5 text-orange-500" />
                <div className="flex-1">
                  <div className="font-medium">MetaMask</div>
                  <div className="text-xs text-gray-500">
                    Browser extension wallet
                  </div>
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleConnect("walletconnect")}>
              <div className="flex items-center space-x-3 w-full">
                <Zap className="h-5 w-5 text-blue-500" />
                <div className="flex-1">
                  <div className="font-medium">WalletConnect</div>
                  <div className="text-xs text-gray-500">
                    100+ mobile & desktop wallets
                  </div>
                </div>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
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

  // Initial state - unified dropdown
  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button
              variant={variant}
              size={size}
              className={`${className} flex items-center space-x-2`}
            >
              <Wallet className="h-4 w-4" />
              <span className="hidden sm:inline">Connect Wallet</span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <div className="text-sm max-w-64">
            <p className="font-medium mb-1">Connect Your Wallet</p>
            <p className="text-xs text-gray-600">
              Secure access to your health records on the blockchain
            </p>
          </div>
        </TooltipContent>
      </Tooltip>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>
          <div className="flex items-center space-x-2">
            <Shield className="h-4 w-4 text-blue-600" />
            <span>Connect Your Wallet</span>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() => handleConnect("metamask")}
          className="p-4"
        >
          <div className="flex items-center space-x-3 w-full">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Wallet className="h-5 w-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-900">MetaMask</div>
              <div className="text-xs text-gray-500 mt-1">
                Popular browser extension wallet with robust security
              </div>
              <div className="flex items-center mt-2 text-xs text-orange-600">
                <Shield className="h-3 w-3 mr-1" />
                <span>Your keys never leave your device</span>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-gray-400" />
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleConnect("walletconnect")}
          className="p-4"
        >
          <div className="flex items-center space-x-3 w-full">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Zap className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-900">WalletConnect</div>
              <div className="text-xs text-gray-500 mt-1">
                Connect with 100+ supported mobile & desktop wallets
              </div>
              <div className="flex items-center mt-2 text-xs text-blue-600">
                <ExternalLink className="h-3 w-3 mr-1" />
                <span>Scan QR code with your mobile wallet</span>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-gray-400" />
          </div>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {showStatus && (
          <div className="p-3 bg-gray-50 rounded-b-lg">
            <p className="text-xs text-gray-600 text-center">
              Connect your wallet to access health records securely
            </p>
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Global declaration for MetaMask
declare global {
  interface Window {
    ethereum?: any;
  }
}
