import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Shield,
  Lock,
  Database,
  Globe,
  Eye,
  FileText,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept?: () => void;
  showAcceptButton?: boolean;
}

export function PrivacyPolicyModal({
  isOpen,
  onClose,
  onAccept,
  showAcceptButton = false,
}: PrivacyPolicyModalProps) {
  const handleAccept = () => {
    onAccept?.();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-primary" />
            <span>Privacy Policy & Terms of Use</span>
          </DialogTitle>
          <DialogDescription>
            Your privacy and data security are our top priorities. Learn how we
            protect your health information.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="privacy" className="h-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger
              value="privacy"
              className="flex items-center space-x-1"
            >
              <Eye className="h-4 w-4" />
              <span>Privacy</span>
            </TabsTrigger>
            <TabsTrigger value="terms" className="flex items-center space-x-1">
              <FileText className="h-4 w-4" />
              <span>Terms</span>
            </TabsTrigger>
            <TabsTrigger
              value="blockchain"
              className="flex items-center space-x-1"
            >
              <Database className="h-4 w-4" />
              <span>Blockchain</span>
            </TabsTrigger>
          </TabsList>

          <div className="overflow-y-auto max-h-[50vh] mt-4">
            <TabsContent value="privacy" className="space-y-6 text-sm">
              <section aria-labelledby="data-collection">
                <h3
                  id="data-collection"
                  className="font-semibold text-base mb-3 flex items-center"
                >
                  <Database className="h-4 w-4 mr-2 text-blue-600" />
                  Data Collection & Storage
                </h3>
                <div className="space-y-3 pl-6 border-l-2 border-blue-200">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Zero-Knowledge Architecture</p>
                      <p className="text-gray-600">
                        Your health data is encrypted end-to-end and stored on
                        decentralized blockchain networks. We never store your
                        private keys or have access to unencrypted data.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Minimal Data Collection</p>
                      <p className="text-gray-600">
                        We only collect data necessary for providing healthcare
                        services. This includes medical records you explicitly
                        upload and consent preferences.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">HIPAA Compliance</p>
                      <p className="text-gray-600">
                        All health information handling complies with HIPAA
                        regulations and healthcare privacy standards.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section aria-labelledby="data-sharing">
                <h3
                  id="data-sharing"
                  className="font-semibold text-base mb-3 flex items-center"
                >
                  <Globe className="h-4 w-4 mr-2 text-purple-600" />
                  Data Sharing & Access
                </h3>
                <div className="space-y-3 pl-6 border-l-2 border-purple-200">
                  <div className="flex items-start space-x-2">
                    <Shield className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium">You Control Access</p>
                      <p className="text-gray-600">
                        Only you can grant access to your health records. All
                        access permissions are time-limited and can be revoked
                        instantly.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Eye className="h-4 w-4 text-orange-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Audit Trail</p>
                      <p className="text-gray-600">
                        Every access to your records is logged on the blockchain
                        with timestamps, ensuring complete transparency.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Emergency Access</p>
                      <p className="text-gray-600">
                        Emergency healthcare providers can access critical
                        information only in life-threatening situations, as
                        configured by you.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section aria-labelledby="ai-processing">
                <h3
                  id="ai-processing"
                  className="font-semibold text-base mb-3 flex items-center"
                >
                  <Database className="h-4 w-4 mr-2 text-green-600" />
                  AI Analysis & Processing
                </h3>
                <div className="space-y-3 pl-6 border-l-2 border-green-200">
                  <div className="flex items-start space-x-2">
                    <Lock className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Encrypted Processing</p>
                      <p className="text-gray-600">
                        AI analysis is performed on encrypted data using
                        privacy-preserving machine learning techniques.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Consent Required</p>
                      <p className="text-gray-600">
                        AI analysis only occurs with your explicit consent,
                        which can be withdrawn at any time.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </TabsContent>

            <TabsContent value="terms" className="space-y-6 text-sm">
              <section aria-labelledby="service-terms">
                <h3 id="service-terms" className="font-semibold text-base mb-3">
                  Service Agreement
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">1. Acceptance of Terms</h4>
                    <p className="text-gray-600 pl-4">
                      By using HealthVault, you agree to these terms and our
                      privacy policy. These terms may be updated periodically
                      with notice.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">2. Service Description</h4>
                    <p className="text-gray-600 pl-4">
                      HealthVault provides blockchain-based health record
                      management, AI-powered health insights, and secure
                      provider access management.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">
                      3. User Responsibilities
                    </h4>
                    <ul className="text-gray-600 pl-4 space-y-1">
                      <li>
                        • Maintain the security of your wallet and private keys
                      </li>
                      <li>• Provide accurate health information</li>
                      <li>
                        • Use the service in compliance with applicable laws
                      </li>
                      <li>• Report any security concerns immediately</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">4. Limitations</h4>
                    <p className="text-gray-600 pl-4">
                      HealthVault is not a substitute for professional medical
                      advice. Always consult healthcare providers for medical
                      decisions.
                    </p>
                  </div>
                </div>
              </section>

              <section aria-labelledby="liability">
                <h3 id="liability" className="font-semibold text-base mb-3">
                  Liability & Disclaimers
                </h3>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-yellow-900">
                        Important Disclaimers
                      </p>
                      <ul className="text-yellow-800 text-xs mt-2 space-y-1">
                        <li>
                          • AI insights are for informational purposes only
                        </li>
                        <li>• Blockchain transactions are irreversible</li>
                        <li>• You are responsible for wallet security</li>
                        <li>• Service availability may vary</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            </TabsContent>

            <TabsContent value="blockchain" className="space-y-6 text-sm">
              <section aria-labelledby="blockchain-tech">
                <h3
                  id="blockchain-tech"
                  className="font-semibold text-base mb-3 flex items-center"
                >
                  <Database className="h-4 w-4 mr-2 text-blue-600" />
                  Blockchain Technology
                </h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 mb-2">
                      Why Blockchain?
                    </h4>
                    <p className="text-blue-800 text-sm">
                      Blockchain technology ensures your health data is secure,
                      transparent, and under your complete control. No central
                      authority can access or modify your records without
                      permission.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-3">
                      <h5 className="font-medium mb-2 flex items-center">
                        <Lock className="h-4 w-4 mr-1 text-green-600" />
                        Immutable Records
                      </h5>
                      <p className="text-gray-600 text-xs">
                        Once stored, health records cannot be altered or
                        deleted, ensuring data integrity.
                      </p>
                    </div>

                    <div className="border rounded-lg p-3">
                      <h5 className="font-medium mb-2 flex items-center">
                        <Shield className="h-4 w-4 mr-1 text-blue-600" />
                        Decentralized Storage
                      </h5>
                      <p className="text-gray-600 text-xs">
                        No single point of failure. Your data is distributed
                        across multiple secure nodes.
                      </p>
                    </div>

                    <div className="border rounded-lg p-3">
                      <h5 className="font-medium mb-2 flex items-center">
                        <Eye className="h-4 w-4 mr-1 text-purple-600" />
                        Transparent Access
                      </h5>
                      <p className="text-gray-600 text-xs">
                        All access attempts are publicly verifiable while
                        keeping your data private.
                      </p>
                    </div>

                    <div className="border rounded-lg p-3">
                      <h5 className="font-medium mb-2 flex items-center">
                        <Globe className="h-4 w-4 mr-1 text-orange-600" />
                        Global Access
                      </h5>
                      <p className="text-gray-600 text-xs">
                        Access your records from anywhere in the world with your
                        wallet.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section aria-labelledby="smart-contracts">
                <h3
                  id="smart-contracts"
                  className="font-semibold text-base mb-3"
                >
                  Smart Contracts
                </h3>
                <div className="space-y-3">
                  <p className="text-gray-600">
                    Smart contracts automatically enforce access permissions and
                    ensure compliance with your privacy preferences.
                  </p>

                  <div className="bg-gray-50 border rounded-lg p-3">
                    <h4 className="font-medium mb-2">Contract Functions:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>
                        •{" "}
                        <code className="bg-gray-200 px-1 rounded">
                          grantAccess()
                        </code>{" "}
                        - Grant time-limited access to providers
                      </li>
                      <li>
                        •{" "}
                        <code className="bg-gray-200 px-1 rounded">
                          revokeAccess()
                        </code>{" "}
                        - Instantly revoke access permissions
                      </li>
                      <li>
                        •{" "}
                        <code className="bg-gray-200 px-1 rounded">
                          logAccess()
                        </code>{" "}
                        - Record all access attempts
                      </li>
                      <li>
                        •{" "}
                        <code className="bg-gray-200 px-1 rounded">
                          updateConsent()
                        </code>{" "}
                        - Modify AI analysis permissions
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <section aria-labelledby="network-info">
                <h3 id="network-info" className="font-semibold text-base mb-3">
                  Network Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <Badge variant="outline" className="mb-2">
                      Current Network
                    </Badge>
                    <p className="text-gray-600">Ethereum Mainnet</p>
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-2">
                      Gas Optimization
                    </Badge>
                    <p className="text-gray-600">Layer 2 scaling solutions</p>
                  </div>
                </div>
              </section>
            </TabsContent>
          </div>
        </Tabs>

        <DialogFooter className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <FileText className="h-3 w-3" />
            <span>Last updated: January 2024</span>
          </div>

          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex items-center space-x-1"
            >
              <ExternalLink className="h-3 w-3" />
              <span>View Full Terms</span>
            </Button>

            {showAcceptButton && (
              <Button onClick={handleAccept}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Accept & Continue
              </Button>
            )}

            {!showAcceptButton && <Button onClick={onClose}>Close</Button>}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
