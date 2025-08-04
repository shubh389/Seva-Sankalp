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
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Brain,
  FileText,
  Download,
  Share2,
  Eye,
  EyeOff,
  Shield,
  AlertTriangle,
  CheckCircle,
  Code,
  BarChart3,
  Settings,
  RefreshCw,
} from "lucide-react";
import { smartContractAPI } from "@/lib/api";
import { toast, healthcareToasts } from "@/lib/toast";

interface AIHealthReportsProps {
  className?: string;
}

export function AIHealthReports({ className = "" }: AIHealthReportsProps) {
  const [aiConsentEnabled, setAIConsentEnabled] = useState(true);
  const [showRawData, setShowRawData] = useState(false);
  const [isUpdatingConsent, setIsUpdatingConsent] = useState(false);

  // Mock AI health report data
  const aiHealthReport = {
    id: "ai_report_2024_01",
    generatedAt: "2024-01-16T10:30:00Z",
    analysisVersion: "v2.1.0",
    patientId: "patient_encrypted_hash",
    summary: {
      overallHealthScore: 87,
      riskLevel: "Low",
      recommendations: 3,
      trendsAnalyzed: 12,
    },
    insights: [
      {
        category: "Cardiovascular Health",
        score: 92,
        trend: "Stable",
        confidence: 88,
        keyFindings: [
          "Blood pressure within optimal range",
          "Regular exercise showing positive impact",
          "Heart rate variability excellent",
        ],
      },
      {
        category: "Metabolic Health",
        score: 78,
        trend: "Improving",
        confidence: 94,
        keyFindings: [
          "Blood glucose levels stable",
          "BMI trending toward healthy range",
          "Cholesterol levels need monitoring",
        ],
      },
      {
        category: "Mental Wellness",
        score: 85,
        trend: "Stable",
        confidence: 72,
        keyFindings: [
          "Sleep quality consistent",
          "Stress markers within normal range",
          "Activity levels support mood stability",
        ],
      },
    ],
    recommendations: [
      {
        priority: "High",
        category: "Preventive Care",
        action: "Schedule cholesterol screening within 3 months",
        reasoning: "Trending upward, early intervention recommended",
      },
      {
        priority: "Medium",
        category: "Lifestyle",
        action: "Increase omega-3 intake through diet or supplements",
        reasoning: "May help optimize cholesterol and cardiovascular health",
      },
      {
        priority: "Low",
        category: "Monitoring",
        action: "Continue current exercise routine",
        reasoning: "Positive cardiovascular trends observed",
      },
    ],
    dataUsed: {
      recordsAnalyzed: 15,
      timeRange: "Last 6 months",
      categories: [
        "Lab Results",
        "Vital Signs",
        "Medications",
        "Lifestyle Data",
      ],
    },
    privacyInfo: {
      encryptionMethod: "AES-256 with homomorphic processing",
      dataRetention: "Analysis results only, raw data not stored",
      sharingLevel: "Patient only",
    },
  };

  const handleConsentToggle = async (enabled: boolean) => {
    setIsUpdatingConsent(true);

    try {
      // Simulate blockchain transaction for consent update
      const result = await smartContractAPI.revokeAccess("ai_consent_token");

      if (result.success) {
        setAIConsentEnabled(enabled);

        if (enabled) {
          healthcareToasts.consentGranted("AI Health Analysis");
        } else {
          healthcareToasts.consentRevoked("AI Health Analysis");
        }
      } else {
        throw new Error(result.error || "Failed to update consent");
      }
    } catch (error) {
      toast.error("Failed to update consent", {
        description:
          error instanceof Error ? error.message : "Please try again",
      });
      // Revert the toggle
      setAIConsentEnabled(!enabled);
    } finally {
      setIsUpdatingConsent(false);
    }
  };

  const handleExportReport = (format: "json" | "pdf") => {
    const filename = `ai_health_report_${new Date().toISOString().split("T")[0]}.${format}`;

    if (format === "json") {
      const dataStr = JSON.stringify(aiHealthReport, null, 2);
      const dataBlob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    } else {
      // PDF export would be implemented with a PDF library
      toast.info("PDF export coming soon", {
        description: "Currently only JSON export is available",
      });
    }

    toast.success("Report exported successfully", {
      description: `Downloaded ${filename}`,
    });
  };

  const formatScore = (score: number) => {
    if (score >= 85)
      return { color: "text-green-600 bg-green-50", label: "Excellent" };
    if (score >= 70)
      return { color: "text-blue-600 bg-blue-50", label: "Good" };
    if (score >= 55)
      return { color: "text-yellow-600 bg-yellow-50", label: "Fair" };
    return { color: "text-red-600 bg-red-50", label: "Needs Attention" };
  };

  if (!aiConsentEnabled) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5" />
            <span>My AI Health Reports</span>
          </CardTitle>
          <CardDescription>
            AI-powered analysis of your health data and personalized insights
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <EyeOff className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">AI Analysis Disabled</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Enable AI analysis to get personalized health insights and
              recommendations based on your medical records.
            </p>

            <div className="flex items-center justify-center space-x-3 mb-6">
              <Label htmlFor="ai-consent">Enable AI Health Analysis</Label>
              <Switch
                id="ai-consent"
                checked={aiConsentEnabled}
                onCheckedChange={handleConsentToggle}
                disabled={isUpdatingConsent}
              />
            </div>

            <Alert className="max-w-md mx-auto">
              <Shield className="h-4 w-4" />
              <AlertDescription className="text-left">
                Your data is processed using privacy-preserving AI techniques.
                Analysis is performed on encrypted data and results are stored
                securely on the blockchain.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Brain className="h-5 w-5" />
              <span>My AI Health Reports</span>
            </CardTitle>
            <CardDescription>
              AI-powered analysis of your health data and personalized insights
            </CardDescription>
          </div>

          <div className="flex items-center space-x-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Generate new analysis</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>AI settings</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="summary" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="summary">Summary</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="data">Raw Data</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="space-y-6">
            {/* Overall Health Score */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {aiHealthReport.summary.overallHealthScore}
                  </div>
                  <p className="text-sm text-gray-600">Health Score</p>
                  <Badge className="mt-2 bg-green-100 text-green-800">
                    {
                      formatScore(aiHealthReport.summary.overallHealthScore)
                        .label
                    }
                  </Badge>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-2">
                    {aiHealthReport.summary.riskLevel}
                  </div>
                  <p className="text-sm text-gray-600">Risk Level</p>
                  <CheckCircle className="h-5 w-5 text-green-500 mx-auto mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-2">
                    {aiHealthReport.summary.recommendations}
                  </div>
                  <p className="text-sm text-gray-600">New Recommendations</p>
                  <Badge variant="outline" className="mt-2">
                    Active
                  </Badge>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-2">
                    {aiHealthReport.summary.trendsAnalyzed}
                  </div>
                  <p className="text-sm text-gray-600">Trends Analyzed</p>
                  <BarChart3 className="h-5 w-5 text-orange-500 mx-auto mt-2" />
                </CardContent>
              </Card>
            </div>

            {/* Recommendations */}
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                Priority Recommendations
              </h4>
              <div className="space-y-3">
                {aiHealthReport.recommendations.map((rec, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <Badge
                        variant={
                          rec.priority === "High"
                            ? "destructive"
                            : rec.priority === "Medium"
                              ? "default"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {rec.priority} Priority
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {rec.category}
                      </Badge>
                    </div>
                    <h5 className="font-medium mb-1">{rec.action}</h5>
                    <p className="text-sm text-gray-600">{rec.reasoning}</p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid gap-6">
              {aiHealthReport.insights.map((insight, index) => {
                const scoreFormat = formatScore(insight.score);
                return (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">{insight.category}</h4>
                        <div className="flex items-center space-x-2">
                          <Badge className={scoreFormat.color}>
                            {insight.score}/100
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {insight.confidence}% confidence
                          </Badge>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium">Trend:</span>
                          <Badge
                            variant="outline"
                            className={
                              insight.trend === "Improving"
                                ? "text-green-600 bg-green-50"
                                : insight.trend === "Stable"
                                  ? "text-blue-600 bg-blue-50"
                                  : "text-yellow-600 bg-yellow-50"
                            }
                          >
                            {insight.trend}
                          </Badge>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${insight.score}%` }}
                          ></div>
                        </div>
                      </div>

                      <div>
                        <h5 className="text-sm font-medium mb-2">
                          Key Findings:
                        </h5>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {insight.keyFindings.map((finding, idx) => (
                            <li
                              key={idx}
                              className="flex items-start space-x-2"
                            >
                              <span className="text-primary mt-1">•</span>
                              <span>{finding}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Analysis Data</h4>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowRawData(!showRawData)}
                >
                  <Code className="h-4 w-4 mr-2" />
                  {showRawData ? "Hide" : "Show"} JSON
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleExportReport("json")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <h5 className="font-medium mb-3">Data Sources</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Records Analyzed:</span>
                      <span className="font-medium">
                        {aiHealthReport.dataUsed.recordsAnalyzed}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time Range:</span>
                      <span className="font-medium">
                        {aiHealthReport.dataUsed.timeRange}
                      </span>
                    </div>
                    <div className="mt-3">
                      <span className="font-medium">Categories:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {aiHealthReport.dataUsed.categories.map((cat, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="text-xs"
                          >
                            {cat}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <h5 className="font-medium mb-3">Analysis Metadata</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Version:</span>
                      <span className="font-mono">
                        {aiHealthReport.analysisVersion}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Generated:</span>
                      <span>
                        {new Date(
                          aiHealthReport.generatedAt,
                        ).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Report ID:</span>
                      <span className="font-mono text-xs">
                        {aiHealthReport.id}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {showRawData && (
              <Card>
                <CardContent className="p-4">
                  <h5 className="font-medium mb-3">Raw JSON Data</h5>
                  <pre className="bg-gray-50 p-4 rounded-lg text-xs overflow-auto max-h-96 border">
                    {JSON.stringify(aiHealthReport, null, 2)}
                  </pre>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="privacy" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <Shield className="h-4 w-4 mr-2" />
                    Privacy & Security
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Encryption:</span>
                      <span className="font-medium">
                        {aiHealthReport.privacyInfo.encryptionMethod}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Data Retention:</span>
                      <span className="font-medium">
                        {aiHealthReport.privacyInfo.dataRetention}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sharing Level:</span>
                      <Badge variant="outline">
                        {aiHealthReport.privacyInfo.sharingLevel}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Consent Management</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="ai-consent-toggle">
                          AI Health Analysis
                        </Label>
                        <p className="text-sm text-gray-600">
                          Allow AI to analyze your health data
                        </p>
                      </div>
                      <Switch
                        id="ai-consent-toggle"
                        checked={aiConsentEnabled}
                        onCheckedChange={handleConsentToggle}
                        disabled={isUpdatingConsent}
                      />
                    </div>

                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Disabling AI analysis will stop generating new insights
                        but preserve existing reports. This action is recorded
                        on the blockchain.
                      </AlertDescription>
                    </Alert>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
