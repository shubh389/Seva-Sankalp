import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { smartContractAPI } from "@/lib/api";
import { Shield, AlertCircle, CheckCircle, Loader2 } from "lucide-react";

interface GrantAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (result: any) => void;
}

export function GrantAccessModal({
  isOpen,
  onClose,
  onSuccess,
}: GrantAccessModalProps) {
  const [formData, setFormData] = useState({
    providerName: "",
    walletAddress: "",
    accessLevel: "",
    duration: "",
    purpose: "",
    specificRecords: [] as string[],
    emergencyAccess: false,
    notifyOnAccess: true,
  });

  const [isGranting, setIsGranting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<"form" | "confirming" | "success">("form");
  const [transactionHash, setTransactionHash] = useState<string>("");

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const validateForm = () => {
    if (
      !formData.walletAddress ||
      !formData.accessLevel ||
      !formData.duration ||
      !formData.purpose
    ) {
      setError("Please fill in all required fields");
      return false;
    }

    if (!formData.walletAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      setError("Please enter a valid Ethereum wallet address");
      return false;
    }

    return true;
  };

  const handleGrantAccess = async () => {
    if (!validateForm()) return;

    setStep("confirming");
    setIsGranting(true);
    setError(null);

    try {
      const result = await smartContractAPI.grantAccess(
        formData.walletAddress,
        formData.accessLevel,
        formData.duration,
        formData.purpose,
      );

      if (result.success && result.data) {
        setTransactionHash(result.data.transactionHash);
        setStep("success");
        onSuccess(result.data);
      } else {
        throw new Error(result.error || "Failed to grant access");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to grant access");
      setStep("form");
    } finally {
      setIsGranting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      providerName: "",
      walletAddress: "",
      accessLevel: "",
      duration: "",
      purpose: "",
      specificRecords: [],
      emergencyAccess: false,
      notifyOnAccess: true,
    });
    setStep("form");
    setError(null);
    setTransactionHash("");
    onClose();
  };

  const renderFormStep = () => (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center space-x-2">
          <Shield className="h-5 w-5" />
          <span>Grant Access to Medical Records</span>
        </DialogTitle>
        <DialogDescription>
          Provide secure, time-limited access to your health data
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-6 py-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="providerName">Provider Name</Label>
            <Input
              id="providerName"
              placeholder="Dr. John Smith"
              value={formData.providerName}
              onChange={(e) =>
                handleInputChange("providerName", e.target.value)
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="purpose">Purpose *</Label>
            <Input
              id="purpose"
              placeholder="Routine Checkup"
              value={formData.purpose}
              onChange={(e) => handleInputChange("purpose", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="walletAddress">Provider Wallet Address *</Label>
          <Input
            id="walletAddress"
            placeholder="0x..."
            className="font-mono"
            value={formData.walletAddress}
            onChange={(e) => handleInputChange("walletAddress", e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="accessLevel">Access Level *</Label>
            <Select
              value={formData.accessLevel}
              onValueChange={(value) => handleInputChange("accessLevel", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select access level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Read Only">Read Only</SelectItem>
                <SelectItem value="Full Access">Full Access</SelectItem>
                <SelectItem value="Emergency Only">Emergency Only</SelectItem>
                <SelectItem value="Specific Records">
                  Specific Records
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duration *</Label>
            <Select
              value={formData.duration}
              onValueChange={(value) => handleInputChange("duration", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1 hour">1 Hour</SelectItem>
                <SelectItem value="24 hours">24 Hours</SelectItem>
                <SelectItem value="1 week">1 Week</SelectItem>
                <SelectItem value="1 month">1 Month</SelectItem>
                <SelectItem value="3 months">3 Months</SelectItem>
                <SelectItem value="6 months">6 Months</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="emergencyAccess"
              checked={formData.emergencyAccess}
              onCheckedChange={(checked) =>
                handleInputChange("emergencyAccess", checked)
              }
            />
            <Label htmlFor="emergencyAccess" className="text-sm">
              Allow emergency access outside specified hours
            </Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="notifyOnAccess"
              checked={formData.notifyOnAccess}
              onCheckedChange={(checked) =>
                handleInputChange("notifyOnAccess", checked)
              }
            />
            <Label htmlFor="notifyOnAccess" className="text-sm">
              Notify me when records are accessed
            </Label>
          </div>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={handleClose}>
          Cancel
        </Button>
        <Button onClick={handleGrantAccess} disabled={isGranting}>
          {isGranting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Shield className="h-4 w-4 mr-2" />
              Grant Access
            </>
          )}
        </Button>
      </DialogFooter>
    </>
  );

  const renderConfirmingStep = () => (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center space-x-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Processing Transaction</span>
        </DialogTitle>
        <DialogDescription>
          Please wait while we process your access grant on the blockchain
        </DialogDescription>
      </DialogHeader>

      <div className="py-8">
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
          <p className="text-gray-600">
            Confirming transaction on the blockchain...
          </p>
          <p className="text-sm text-gray-500">
            This may take a few moments. Please don't close this window.
          </p>
        </div>
      </div>
    </>
  );

  const renderSuccessStep = () => (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <span>Access Granted Successfully</span>
        </DialogTitle>
        <DialogDescription>
          The provider now has access to your medical records
        </DialogDescription>
      </DialogHeader>

      <div className="py-6 space-y-4">
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <h4 className="font-semibold text-green-900 mb-2">
            Transaction Details
          </h4>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-green-700">Provider: </span>
              <span className="font-mono">{formData.walletAddress}</span>
            </div>
            <div>
              <span className="text-green-700">Access Level: </span>
              <span>{formData.accessLevel}</span>
            </div>
            <div>
              <span className="text-green-700">Duration: </span>
              <span>{formData.duration}</span>
            </div>
            <div>
              <span className="text-green-700">Transaction Hash: </span>
              <span className="font-mono text-xs break-all">
                {transactionHash}
              </span>
            </div>
          </div>
        </div>
      </div>

      <DialogFooter>
        <Button onClick={handleClose} className="w-full">
          Close
        </Button>
      </DialogFooter>
    </>
  );

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        {step === "form" && renderFormStep()}
        {step === "confirming" && renderConfirmingStep()}
        {step === "success" && renderSuccessStep()}
      </DialogContent>
    </Dialog>
  );
}
