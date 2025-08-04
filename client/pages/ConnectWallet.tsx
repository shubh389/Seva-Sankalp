import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Wallet,
  Shield,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Zap,
  Lock,
  Globe,
} from "lucide-react";

export default function ConnectWallet() {
  const [isConnecting, setIsConnecting] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");

  const handleConnectMetaMask = async () => {
    setIsConnecting(true);

    // Simulate MetaMask connection
    setTimeout(() => {
      setWalletConnected(true);
      setWalletAddress("0x742d35Cc6451C8742d35Cc6451C8742d35Cc7bc2");
      setIsConnecting(false);
    }, 2000);
  };

  const handleConnectWalletConnect = () => {
    // Placeholder for WalletConnect integration
    alert("WalletConnect integration coming soon!");
  };

  if (walletConnected) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="border-green-200 bg-green-50">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-green-900">
                  Wallet Connected Successfully!
                </CardTitle>
                <CardDescription className="text-green-700">
                  Your wallet is now connected and verified. You can access your
                  health records.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div className="p-4 bg-white rounded-lg border">
                  <p className="text-sm text-gray-600 mb-2">
                    Connected Wallet Address:
                  </p>
                  <Badge variant="outline" className="font-mono text-sm">
                    {walletAddress}
                  </Badge>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Access Dashboard
                  </Button>
                  <Button variant="outline" size="lg">
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Wallet className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Connect Your Wallet
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Securely connect your cryptocurrency wallet to access your
              decentralized health records
            </p>
          </div>

          {/* Security Notice */}
          <Alert className="mb-8 border-blue-200 bg-blue-50">
            <Shield className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              <strong>Your privacy is protected:</strong> We never store your
              private keys or personal wallet information. All data remains
              under your complete control.
            </AlertDescription>
          </Alert>

          {/* Wallet Options */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* MetaMask */}
            <Card
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={handleConnectMetaMask}
            >
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <img
                      src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTI5LjMzMyAyLjY2N0wyMS4zMzMgOS4zMzNMMjIuNjY3IDYuNjY3TDI5LjMzMyAyLjY2N1oiIGZpbGw9IiNFMjc2MjYiLz4KPC9zdmc+"
                      alt="MetaMask"
                      className="w-6 h-6"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-lg">MetaMask</CardTitle>
                    <CardDescription>
                      Connect using MetaMask browser extension
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Most popular wallet</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Easy setup and use</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Secure and trusted</span>
                  </div>
                </div>
                <Button
                  className="w-full"
                  onClick={handleConnectMetaMask}
                  disabled={isConnecting}
                >
                  {isConnecting ? (
                    <>
                      <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Wallet className="h-4 w-4 mr-2" />
                      Connect MetaMask
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* WalletConnect */}
            <Card
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={handleConnectWalletConnect}
            >
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Globe className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">WalletConnect</CardTitle>
                    <CardDescription>
                      Connect with 100+ supported wallets
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Mobile-friendly</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Multiple wallet support</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>QR code connection</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleConnectWalletConnect}
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Connect WalletConnect
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5" />
                <span>First time connecting?</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">For MetaMask users:</h3>
                  <ol className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start space-x-2">
                      <span className="font-semibold text-primary">1.</span>
                      <span>Install MetaMask browser extension</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="font-semibold text-primary">2.</span>
                      <span>Create or import your wallet</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="font-semibold text-primary">3.</span>
                      <span>Click "Connect MetaMask" above</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="font-semibold text-primary">4.</span>
                      <span>Approve the connection request</span>
                    </li>
                  </ol>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Security features:</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center space-x-2">
                      <Lock className="h-4 w-4 text-green-500" />
                      <span>End-to-end encryption</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Lock className="h-4 w-4 text-green-500" />
                      <span>No private key storage</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Lock className="h-4 w-4 text-green-500" />
                      <span>Blockchain-verified identity</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Lock className="h-4 w-4 text-green-500" />
                      <span>Decentralized data control</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Need help?</strong> Visit our{" "}
                  <a
                    href="#"
                    className="text-primary hover:underline inline-flex items-center"
                  >
                    setup guide <ExternalLink className="h-3 w-3 ml-1" />
                  </a>{" "}
                  for detailed instructions on setting up your wallet.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
