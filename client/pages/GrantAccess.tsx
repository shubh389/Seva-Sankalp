import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { GrantAccessModal } from "@/components/modals/GrantAccessModal";
import { AccessManagementActions } from "@/components/sections/AccessManagementActions";
import { accessControlAPI, smartContractAPI } from "@/lib/api";
import { toast } from "@/lib/toast";
import { AccessGrant } from "@shared/types";
import {
  Users,
  Clock,
  Shield,
  Plus,
  Trash2,
  CheckCircle,
  AlertCircle,
  User,
  Loader2,
  Edit,
  MoreVertical,
  AlertTriangle,
} from "lucide-react";

export default function GrantAccess() {
  const [activeGrants, setActiveGrants] = useState<AccessGrant[]>([]);
  const [loading, setLoading] = useState(true);
  const [showGrantModal, setShowGrantModal] = useState(false);
  const [revoking, setRevoking] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadActiveGrants();
  }, []);

  const loadActiveGrants = async () => {
    setLoading(true);
    try {
      const grants = await accessControlAPI.fetchAccessGrants();
      setActiveGrants(grants);
    } catch (err) {
      setError("Failed to load access grants");
      console.error("Error loading grants:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGrantSuccess = (result: any) => {
    console.log("Access granted:", result);
    loadActiveGrants(); // Refresh the grants list
    setShowGrantModal(false);
  };

  const handleRevokeAccess = async (grantId: string) => {
    if (!confirm("Are you sure you want to revoke this access grant?")) {
      return;
    }

    setRevoking(grantId);
    try {
      const result = await smartContractAPI.revokeAccess(grantId);
      if (result.success) {
        await loadActiveGrants(); // Refresh the list
      } else {
        throw new Error(result.error || "Failed to revoke access");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to revoke access");
    } finally {
      setRevoking(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Expired":
        return "bg-gray-100 text-gray-800";
      case "Revoked":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const isExpiringSoon = (expiresAt: string) => {
    const expiry = new Date(expiresAt);
    const now = new Date();
    const daysUntilExpiry = Math.ceil(
      (expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
    );
    return daysUntilExpiry <= 7 && daysUntilExpiry > 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Grant Access
          </h1>
          <p className="text-gray-600">
            Control who can access your medical records and for how long
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Grant New Access */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>Grant New Access</span>
                </CardTitle>
                <CardDescription>
                  Provide temporary access to healthcare providers or
                  researchers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    Secure Access Management
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Grant healthcare providers secure, time-limited access to
                    your medical records using blockchain technology.
                  </p>
                  <Button onClick={() => setShowGrantModal(true)} size="lg">
                    <Plus className="h-5 w-5 mr-2" />
                    Grant New Access
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Active Access Permissions */}
            <Card className="mt-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="h-5 w-5" />
                      <span>Active Access Permissions</span>
                    </CardTitle>
                    <CardDescription>
                      Manage currently active access grants
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={loadActiveGrants}
                    disabled={loading}
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Refresh"
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2].map((i) => (
                      <div
                        key={i}
                        className="border rounded-lg p-4 animate-pulse"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <div className="h-4 w-4 bg-gray-200 rounded"></div>
                              <div className="h-4 w-32 bg-gray-200 rounded"></div>
                              <div className="h-4 w-20 bg-gray-200 rounded"></div>
                            </div>
                            <div className="grid md:grid-cols-3 gap-4 mt-3">
                              <div className="space-y-2">
                                <div className="h-3 w-16 bg-gray-200 rounded"></div>
                                <div className="h-5 w-20 bg-gray-200 rounded"></div>
                              </div>
                              <div className="space-y-2">
                                <div className="h-3 w-12 bg-gray-200 rounded"></div>
                                <div className="h-4 w-24 bg-gray-200 rounded"></div>
                              </div>
                              <div className="space-y-2">
                                <div className="h-3 w-14 bg-gray-200 rounded"></div>
                                <div className="h-4 w-28 bg-gray-200 rounded"></div>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="h-8 w-12 bg-gray-200 rounded"></div>
                            <div className="h-8 w-8 bg-gray-200 rounded"></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {activeGrants.map((grant) => (
                      <div key={grant.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <User className="h-4 w-4 text-gray-500" />
                              <span className="font-semibold">
                                {grant.providerName || "Unknown Provider"}
                              </span>
                              <Badge
                                variant="outline"
                                className="text-xs font-mono"
                              >
                                {grant.walletAddress.slice(0, 6)}...
                                {grant.walletAddress.slice(-4)}
                              </Badge>
                              {isExpiringSoon(grant.expiresAt) && (
                                <Badge
                                  variant="outline"
                                  className="text-xs bg-yellow-50 text-yellow-800 border-yellow-200"
                                >
                                  <AlertTriangle className="h-3 w-3 mr-1" />
                                  Expires Soon
                                </Badge>
                              )}
                            </div>

                            <div className="grid md:grid-cols-3 gap-4 mt-3">
                              <div>
                                <p className="text-sm text-gray-500">
                                  Access Level
                                </p>
                                <Badge variant="secondary">
                                  {grant.accessLevel}
                                </Badge>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Expires</p>
                                <p className="text-sm font-medium flex items-center">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {formatDate(grant.expiresAt)}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Purpose</p>
                                <p className="text-sm font-medium">
                                  {grant.purpose}
                                </p>
                              </div>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <Badge className={getStatusColor(grant.status)}>
                                {grant.status}
                              </Badge>
                              <p className="text-xs text-gray-500">
                                Granted {formatDate(grant.grantedAt)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 ml-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                alert("Edit functionality coming soon!")
                              }
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleRevokeAccess(grant.id)}
                              disabled={
                                revoking === grant.id ||
                                grant.status !== "Active"
                              }
                            >
                              {revoking === grant.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {activeGrants.length === 0 && !loading && (
                      <div className="text-center py-8">
                        <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 mb-4">
                          No active access grants
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => setShowGrantModal(true)}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Grant First Access
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Security Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Security Guidelines</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Verify Provider Identity</p>
                    <p className="text-gray-600">
                      Always confirm the provider's wallet address before
                      granting access
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Use Minimal Duration</p>
                    <p className="text-gray-600">
                      Grant access for the shortest time necessary
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Monitor Access Activity</p>
                    <p className="text-gray-600">
                      Regularly check your access history for any suspicious
                      activity
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Access Management Actions */}
            <AccessManagementActions
              title="Quick Actions"
              className="w-full"
              onEmergencyAccess={() => {
                console.log("Emergency access list opened");
                toast.info("Emergency Access", {
                  description: "Emergency access management opened",
                });
              }}
              onExtendAccess={() => {
                console.log("Access extension initiated");
                // Refresh the grants list after extension
                loadActiveGrants();
              }}
              onRevokeAll={() => {
                console.log("All access revoked");
                // Refresh the grants list after revocation
                loadActiveGrants();
              }}
            />
          </div>
        </div>

        {/* Grant Access Modal */}
        <GrantAccessModal
          isOpen={showGrantModal}
          onClose={() => setShowGrantModal(false)}
          onSuccess={handleGrantSuccess}
        />
      </div>
    </div>
  );
}
