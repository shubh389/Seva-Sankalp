import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RecordDetailsModal } from "@/components/modals/RecordDetailsModal";
import { AIAnalysisModal } from "@/components/modals/AIAnalysisModal";
import { GrantAccessModal } from "@/components/modals/GrantAccessModal";
import { RecordCard } from "@/components/cards/RecordCard";
import { AIInsightCard } from "@/components/cards/AIInsightCard";
import { AccessEntryRow } from "@/components/cards/AccessEntryRow";
import { ConnectWalletButton } from "@/components/buttons/ConnectWalletButton";
import { AIHealthReports } from "@/components/sections/AIHealthReports";
import { PatientQuickActions } from "@/components/sections/PatientQuickActions";
import {
  LoadingSpinner,
  RecordSkeleton,
  InsightSkeleton,
  AccessLogSkeleton,
} from "@/components/ui/loading";
import { healthRecordsAPI, aiInsightsAPI, accessControlAPI } from "@/lib/api";
import { toast, healthcareToasts } from "@/lib/toast";
import { HealthRecord, AIInsight, AccessLog } from "@shared/types";
import {
  FileText,
  Calendar,
  Filter,
  Brain,
  Eye,
  Clock,
  User,
  TrendingUp,
  Heart,
  Activity,
  Shield,
  Loader2,
  Plus,
  RefreshCw,
} from "lucide-react";

export default function Dashboard() {
  const [dateFilter, setDateFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Data states
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [aiInsights, setAIInsights] = useState<AIInsight[]>([]);
  const [accessLogs, setAccessLogs] = useState<AccessLog[]>([]);

  // Loading states
  const [loadingRecords, setLoadingRecords] = useState(true);
  const [loadingInsights, setLoadingInsights] = useState(true);
  const [loadingAccess, setLoadingAccess] = useState(true);

  // Modal states
  const [selectedRecord, setSelectedRecord] = useState<HealthRecord | null>(
    null,
  );
  const [showRecordDetails, setShowRecordDetails] = useState(false);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [showGrantAccess, setShowGrantAccess] = useState(false);

  // Load data on component mount
  useEffect(() => {
    loadHealthRecords();
    loadAIInsights();
    loadAccessLogs();
  }, []);

  // Load health records with filters
  useEffect(() => {
    loadHealthRecords();
  }, [dateFilter, typeFilter]);

  const loadHealthRecords = async () => {
    setLoadingRecords(true);
    try {
      const filters = {
        ...(typeFilter && typeFilter !== "all" && { type: typeFilter }),
        ...(dateFilter && dateFilter !== "all" && { dateRange: dateFilter }),
      };
      const records = await healthRecordsAPI.fetchRecords(filters);
      setHealthRecords(records);
    } catch (error) {
      console.error("Failed to load health records:", error);
    } finally {
      setLoadingRecords(false);
    }
  };

  const loadAIInsights = async () => {
    setLoadingInsights(true);
    try {
      const insights = await aiInsightsAPI.fetchInsights();
      setAIInsights(insights);
    } catch (error) {
      console.error("Failed to load AI insights:", error);
    } finally {
      setLoadingInsights(false);
    }
  };

  const loadAccessLogs = async () => {
    setLoadingAccess(true);
    try {
      const logs = await accessControlAPI.fetchAccessLogs();
      setAccessLogs(logs);
    } catch (error) {
      console.error("Failed to load access logs:", error);
    } finally {
      setLoadingAccess(false);
    }
  };

  const handleRecordClick = (record: HealthRecord) => {
    setSelectedRecord(record);
    setShowRecordDetails(true);
  };

  const handleRefreshInsights = () => {
    loadAIInsights();
  };

  const handleGrantAccessSuccess = () => {
    loadAccessLogs(); // Refresh access logs
  };

  const handleNewAnalysisComplete = (insights: AIInsight[]) => {
    setAIInsights(insights);
  };

  const filteredRecords = healthRecords.filter(
    (record) =>
      searchQuery === "" ||
      record.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.provider.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "Risk Assessment":
        return Heart;
      case "Health Trend":
        return TrendingUp;
      case "Preventive Care":
        return Activity;
      default:
        return Brain;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-gray-50/50">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none"></div>

      <div className="container mx-auto px-6 py-12 relative">
        <div className="mb-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Patient{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">
                  Dashboard
                </span>
              </h1>
              <p className="text-xl text-gray-600 font-medium">
                Manage your health records and monitor access activity
              </p>
            </div>
            <div className="hidden lg:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Last updated</p>
                <p className="text-lg font-semibold text-gray-900">
                  2 minutes ago
                </p>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Medical Records Section */}
            <Card className="medical-card border-0 shadow-xl">
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900">
                        My Medical Records
                      </CardTitle>
                      <CardDescription className="text-lg text-gray-600">
                        View and manage your complete medical history
                      </CardDescription>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4 mb-6">
                  <Input
                    placeholder="Search records..."
                    className="flex-1"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Select value={dateFilter} onValueChange={setDateFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Date" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Time</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="year">This Year</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="Lab Results">Lab Results</SelectItem>
                      <SelectItem value="Prescription">
                        Prescriptions
                      </SelectItem>
                      <SelectItem value="Imaging">Imaging</SelectItem>
                      <SelectItem value="Consultation">
                        Consultations
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={loadHealthRecords}
                    disabled={loadingRecords}
                  >
                    {loadingRecords ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <RefreshCw className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                {loadingRecords ? (
                  <div
                    className="space-y-4"
                    role="status"
                    aria-label="Loading health records"
                  >
                    {[1, 2, 3].map((i) => (
                      <RecordSkeleton key={i} />
                    ))}
                  </div>
                ) : (
                  <section
                    className="space-y-4"
                    aria-label="Health records list"
                  >
                    {filteredRecords.map((record) => (
                      <RecordCard
                        key={record.id}
                        record={record}
                        onClick={handleRecordClick}
                        onShare={(record) => {
                          console.log("Share record:", record);
                          toast.info("Share functionality coming soon");
                        }}
                        onDownload={(record) => {
                          console.log("Download record:", record);
                          toast.success("Download started", {
                            description: `Downloading ${record.description}`,
                          });
                        }}
                      />
                    ))}
                    {filteredRecords.length === 0 && !loadingRecords && (
                      <div className="text-center py-8">
                        <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">
                          No records found matching your criteria
                        </p>
                      </div>
                    )}
                  </section>
                )}
              </CardContent>
            </Card>

            {/* AI Health Reports Section */}
            <AIHealthReports />

            {/* Access History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Access History</span>
                </CardTitle>
                <CardDescription>
                  Track who has accessed your medical records
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loadingAccess ? (
                  <div
                    className="space-y-4"
                    role="status"
                    aria-label="Loading access history"
                  >
                    {[1, 2, 3].map((i) => (
                      <AccessLogSkeleton key={i} />
                    ))}
                  </div>
                ) : (
                  <section
                    className="space-y-4"
                    aria-label="Access history list"
                  >
                    {accessLogs.map((access) => (
                      <AccessEntryRow
                        key={access.id}
                        accessLog={access}
                        onViewDetails={(log) => {
                          console.log("View access details:", log);
                          toast.info("Access details", {
                            description: `Viewing details for ${log.accessor}`,
                          });
                        }}
                        onRevokeAccess={(log) => {
                          console.log("Revoke access:", log);
                          if (log.status === "Granted") {
                            healthcareToasts.accessRevoked(log.accessor);
                          }
                        }}
                      />
                    ))}
                    {accessLogs.length === 0 && (
                      <div className="text-center py-8">
                        <Shield className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">
                          No access history available
                        </p>
                      </div>
                    )}
                  </section>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Health Insights */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5" />
                      <span>AI Health Insights</span>
                    </CardTitle>
                    <CardDescription>
                      Personalized health predictions and recommendations
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRefreshInsights}
                    disabled={loadingInsights}
                  >
                    {loadingInsights ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <RefreshCw className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {loadingInsights ? (
                  <div
                    className="space-y-4"
                    role="status"
                    aria-label="Loading AI insights"
                  >
                    {[1, 2, 3].map((i) => (
                      <InsightSkeleton key={i} />
                    ))}
                  </div>
                ) : (
                  <section
                    className="space-y-4"
                    aria-label="AI health insights"
                  >
                    {aiInsights.map((insight) => (
                      <AIInsightCard
                        key={insight.id}
                        insight={insight}
                        onActionClick={(insight) => {
                          console.log("View insight details:", insight);
                          toast.info("Insight details", {
                            description: `Viewing details for ${insight.type}`,
                          });
                        }}
                        onDismiss={(insight) => {
                          console.log("Dismiss insight:", insight);
                          toast.success("Insight dismissed");
                        }}
                        showRecommendations={true}
                      />
                    ))}
                    {aiInsights.length === 0 && (
                      <div className="text-center py-8">
                        <Brain className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 mb-4">
                          No AI insights available
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowAIAnalysis(true)}
                        >
                          <Brain className="h-4 w-4 mr-2" />
                          Generate Insights
                        </Button>
                      </div>
                    )}
                  </section>
                )}
              </CardContent>
            </Card>

            {/* Enhanced Patient Quick Actions */}
            <PatientQuickActions
              title="Quick Actions"
              className="w-full"
              web3Connected={true}
              lastSyncTime="2 minutes ago"
              onUploadRecord={() => {
                console.log("Upload record action triggered");
                toast.info("Upload feature", {
                  description: "Medical record upload modal will open here",
                });
              }}
              onGrantAccess={() => {
                console.log("Grant access action triggered");
                setShowGrantAccess(true);
              }}
              onRequestAnalysis={() => {
                console.log("AI analysis requested");
                setShowAIAnalysis(true);
              }}
              onRefreshData={() => {
                console.log("Data refresh triggered");
                loadHealthRecords();
                loadAIInsights();
                loadAccessLogs();
              }}
            />
          </div>
        </div>

        {/* Modals */}
        <RecordDetailsModal
          isOpen={showRecordDetails}
          onClose={() => setShowRecordDetails(false)}
          record={selectedRecord}
          onEdit={(record) => {
            console.log("Edit record:", record);
            // Handle edit functionality
          }}
          onShare={(record) => {
            console.log("Share record:", record);
            // Handle share functionality
          }}
        />

        <AIAnalysisModal
          isOpen={showAIAnalysis}
          onClose={() => setShowAIAnalysis(false)}
          onAnalysisComplete={handleNewAnalysisComplete}
        />

        <GrantAccessModal
          isOpen={showGrantAccess}
          onClose={() => setShowGrantAccess(false)}
          onSuccess={handleGrantAccessSuccess}
        />
      </div>
    </div>
  );
}
