import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QuickActions } from "@/components/sections/QuickActions";
import {
  Brain,
  TrendingUp,
  Activity,
  Heart,
  Zap,
  BarChart3,
  Target,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

export default function Insights() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Health Insights
          </h1>
          <p className="text-gray-600">
            AI-powered analysis of your health data and personalized
            recommendations
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* AI Analysis Results */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5" />
                  <span>AI Health Analysis</span>
                </CardTitle>
                <CardDescription>
                  Comprehensive analysis based on your medical history and
                  current health data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-green-900">
                          Overall Health Score
                        </h3>
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-800"
                        >
                          Excellent
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-green-700 mb-3">
                      Your health metrics indicate excellent overall wellness
                      with no immediate concerns.
                    </p>
                    <div className="text-2xl font-bold text-green-900 mb-2">
                      87/100
                    </div>
                    <p className="text-xs text-green-600">
                      Based on 24 health indicators
                    </p>
                  </div>

                  <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-yellow-900">
                          Risk Factors
                        </h3>
                        <Badge
                          variant="secondary"
                          className="bg-yellow-100 text-yellow-800"
                        >
                          Monitor
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-yellow-700 mb-3">
                      Slight elevation in blood pressure detected. Consider
                      lifestyle modifications.
                    </p>
                    <div className="text-2xl font-bold text-yellow-900 mb-2">
                      2 Factors
                    </div>
                    <p className="text-xs text-yellow-600">
                      Recommended follow-up in 3 months
                    </p>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2">
                    Key Recommendations
                  </h4>
                  <ul className="space-y-2 text-sm text-blue-800">
                    <li className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-blue-600" />
                      <span>
                        Maintain current exercise routine - showing positive
                        cardiovascular benefits
                      </span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-blue-600" />
                      <span>
                        Consider reducing sodium intake to support blood
                        pressure management
                      </span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-blue-600" />
                      <span>
                        Schedule routine cholesterol screening within next 6
                        months
                      </span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Health Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Health Trends</span>
                </CardTitle>
                <CardDescription>
                  Track how your health metrics are changing over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <Heart className="h-4 w-4 text-red-500" />
                      <span className="font-medium">Blood Pressure</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      120/80
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3 text-orange-500" />
                      <span className="text-sm text-orange-600">
                        +5% this month
                      </span>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <Activity className="h-4 w-4 text-blue-500" />
                      <span className="font-medium">Resting Heart Rate</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      65 bpm
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3 text-green-500 rotate-180" />
                      <span className="text-sm text-green-600">
                        -3% this month
                      </span>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <Zap className="h-4 w-4 text-purple-500" />
                      <span className="font-medium">Energy Level</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      8.2/10
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-sm text-green-600">
                        +12% this month
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        Detailed Chart Analysis
                      </h4>
                      <p className="text-sm text-gray-600">
                        View comprehensive graphs and correlations
                      </p>
                    </div>
                    <Button variant="outline">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Charts
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Health Goals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Health Goals</span>
                </CardTitle>
                <CardDescription>
                  Track progress towards your health objectives
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Daily Steps</span>
                      <span className="text-sm text-gray-500">
                        8,500 / 10,000
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: "85%" }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Sleep Quality</span>
                      <span className="text-sm text-gray-500">7.5 / 8 hrs</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: "94%" }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Water Intake</span>
                      <span className="text-sm text-gray-500">
                        6 / 8 glasses
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: "75%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Quick Actions Panel */}
            <QuickActions
              title="Quick Actions"
              className="w-full"
              variant="sidebar"
            />

            {/* AI Insights */}
            <Card className="border-purple-200 bg-purple-50">
              <CardHeader>
                <CardTitle className="text-purple-900 text-sm">
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-purple-800 mb-3">
                  <strong>Pattern Detected:</strong> Your energy levels
                  correlate strongly with your sleep quality. Maintaining 7+
                  hours of sleep consistently could improve your daily
                  performance by 15%.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-purple-300 text-purple-700"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
