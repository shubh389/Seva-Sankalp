import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Stethoscope,
  BarChart3,
  Users,
  Clock,
  FileText,
  Brain,
  TrendingUp,
  Activity,
  Shield,
} from "lucide-react";

export default function DoctorView() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Doctor & Researcher Dashboard
          </h1>
          <p className="text-gray-600">
            Access patient data with permissions and view analytics insights
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Patient Data Access */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Stethoscope className="h-5 w-5" />
                  <span>Patient Data (with permission)</span>
                </CardTitle>
                <CardDescription>
                  Access medical records for patients who have granted you
                  permission
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    No Active Permissions
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Patients need to grant you access to their medical records
                    before you can view them here. Share your wallet address
                    with patients to receive access permissions.
                  </p>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 max-w-md mx-auto">
                    <p className="text-sm text-blue-800 font-medium mb-2">
                      Your Wallet Address:
                    </p>
                    <Badge variant="outline" className="font-mono text-sm">
                      0x892f35Cc6451C8892f35Cc6451C8892f35Cc8d73
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Analytics Dashboard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Analytics Dashboard</span>
                </CardTitle>
                <CardDescription>
                  Aggregated insights and trends from anonymized patient data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <Badge variant="secondary">Live Data</Badge>
                    </div>
                    <h3 className="font-semibold text-blue-900 mb-2">
                      Population Health Trends
                    </h3>
                    <p className="text-blue-700 text-sm mb-3">
                      Real-time analysis of anonymized health patterns in your
                      region
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-blue-300 text-blue-700"
                    >
                      View Insights
                    </Button>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                        <Brain className="h-5 w-5 text-green-600" />
                      </div>
                      <Badge variant="secondary">AI Powered</Badge>
                    </div>
                    <h3 className="font-semibold text-green-900 mb-2">
                      Predictive Analytics
                    </h3>
                    <p className="text-green-700 text-sm mb-3">
                      AI-driven predictions for treatment outcomes and risk
                      factors
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-green-300 text-green-700"
                    >
                      View Models
                    </Button>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                        <Activity className="h-5 w-5 text-purple-600" />
                      </div>
                      <Badge variant="secondary">Research</Badge>
                    </div>
                    <h3 className="font-semibold text-purple-900 mb-2">
                      Research Insights
                    </h3>
                    <p className="text-purple-700 text-sm mb-3">
                      Contribute to medical research with anonymized data
                      analysis
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-purple-300 text-purple-700"
                    >
                      Join Studies
                    </Button>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
                        <Users className="h-5 w-5 text-orange-600" />
                      </div>
                      <Badge variant="secondary">Collaborative</Badge>
                    </div>
                    <h3 className="font-semibold text-orange-900 mb-2">
                      Peer Collaboration
                    </h3>
                    <p className="text-orange-700 text-sm mb-3">
                      Connect with other healthcare providers for case
                      consultations
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-orange-300 text-orange-700"
                    >
                      Connect
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Access Requests */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Pending Requests</span>
                </CardTitle>
                <CardDescription>
                  Patient access requests awaiting your approval
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No pending requests</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Request Patient Access
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Brain className="h-4 w-4 mr-2" />
                  AI Analysis Tool
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Users className="h-4 w-4 mr-2" />
                  Collaborate
                </Button>
              </CardContent>
            </Card>

            {/* Privacy Notice */}
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-blue-900 text-sm">
                  Privacy & Ethics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-blue-800">
                  All patient data is encrypted and access is logged. You can
                  only view data from patients who have explicitly granted you
                  permission. Anonymized analytics help improve healthcare
                  outcomes while protecting individual privacy.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
