import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Lock,
  Brain,
  ChevronRight,
  Database,
  Users,
  Activity,
  Heart,
  Key,
  Bell,
  Clock,
  TrendingUp,
  Lightbulb,
  Calendar,
  UserCheck,
} from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen">
      {/* Enhanced Hero Section with Better Background */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50/30 py-8 lg:py-12">
        {/* Enhanced Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1000 1000"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient
                  id="medicalGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <path
                d="M0,200 Q250,100 500,200 T1000,200 L1000,0 L0,0 Z"
                fill="url(#medicalGradient)"
              />
              <path
                d="M0,800 Q250,900 500,800 T1000,800 L1000,1000 L0,1000 Z"
                fill="url(#medicalGradient)"
              />
            </svg>
          </div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-cyan-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]">
                  Take Control of Your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    Health Data
                  </span>
                </h1>
                <p className="text-2xl text-gray-600 font-medium max-w-2xl font-[Inter,system-ui,sans-serif]">
                  Secure. Decentralized. Intelligent.
                </p>
                <p className="text-lg text-gray-500 max-w-xl leading-relaxed font-[Inter,system-ui,sans-serif]">
                  Experience the future of healthcare with blockchain-powered
                  security, AI-driven insights, and complete data ownership.
                </p>
              </div>

              {/* Enhanced CTA Buttons with Icons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 px-8 py-4"
                >
                  <Link to="/dashboard" className="flex items-center space-x-3">
                    <Heart className="h-5 w-5" />
                    <span className="font-semibold">View My Records</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 px-8 py-4"
                >
                  <Link
                    to="/grant-access"
                    className="flex items-center space-x-3"
                  >
                    <Key className="h-5 w-5" />
                    <span className="font-semibold">Grant Access</span>
                  </Link>
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">10K+</div>
                  <div className="text-sm text-gray-500">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    99.9%
                  </div>
                  <div className="text-sm text-gray-500">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    256-bit
                  </div>
                  <div className="text-sm text-gray-500">Encryption</div>
                </div>
              </div>
            </div>

            {/* Enhanced Feature Cards - Premium Design */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-5">
                <Card className="group p-7 bg-gradient-to-br from-white via-blue-50/30 to-white border border-blue-100/60 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 h-52 w-full flex flex-col rounded-2xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-blue-600/5 rounded-full -translate-y-10 translate-x-10"></div>
                  <div className="flex flex-col justify-between h-full space-y-4 relative z-10">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                      <Shield className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="font-bold text-xl text-gray-900 block font-[Inter,system-ui,sans-serif] group-hover:text-blue-700 transition-colors">
                        Blockchain
                      </span>
                      <p className="text-sm text-blue-600 font-semibold mb-3 font-[Inter,system-ui,sans-serif]">
                        Decentralized Security
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed font-[system-ui,sans-serif]">
                        Immutable records protected by advanced blockchain
                        technology
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="group p-7 bg-gradient-to-br from-white via-green-50/30 to-white border border-green-100/60 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 h-52 w-full flex flex-col rounded-2xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-500/10 to-green-600/5 rounded-full -translate-y-10 translate-x-10"></div>
                  <div className="flex flex-col justify-between h-full space-y-4 relative z-10">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                      <Lock className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="font-bold text-xl text-gray-900 block font-[Inter,system-ui,sans-serif] group-hover:text-green-700 transition-colors">
                        Privacy
                      </span>
                      <p className="text-sm text-green-600 font-semibold mb-3 font-[Inter,system-ui,sans-serif]">
                        Your Data, Your Control
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed font-[system-ui,sans-serif]">
                        End-to-end encryption with complete ownership control
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="group p-7 bg-gradient-to-br from-white via-purple-50/30 to-white border border-purple-100/60 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 h-52 w-full flex flex-col rounded-2xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/10 to-purple-600/5 rounded-full -translate-y-10 translate-x-10"></div>
                  <div className="flex flex-col justify-between h-full space-y-4 relative z-10">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                      <Brain className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="font-bold text-xl text-gray-900 block font-[Inter,system-ui,sans-serif] group-hover:text-purple-700 transition-colors">
                        AI Insights
                      </span>
                      <p className="text-sm text-purple-600 font-semibold mb-3 font-[Inter,system-ui,sans-serif]">
                        Intelligent Predictions
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed font-[system-ui,sans-serif]">
                        AI-powered health analysis and smart recommendations
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="group p-7 bg-gradient-to-br from-white via-orange-50/30 to-white border border-orange-100/60 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 h-52 w-full flex flex-col rounded-2xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500/10 to-orange-600/5 rounded-full -translate-y-10 translate-x-10"></div>
                  <div className="flex flex-col justify-between h-full space-y-4 relative z-10">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                      <Database className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="font-bold text-xl text-gray-900 block font-[Inter,system-ui,sans-serif] group-hover:text-orange-700 transition-colors">
                        Records
                      </span>
                      <p className="text-sm text-orange-600 font-semibold mb-3 font-[Inter,system-ui,sans-serif]">
                        Unified Health Records
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed font-[system-ui,sans-serif]">
                        All your medical data in one secure, unified platform
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonus Features Section */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Recent Activity Widget */}
            <Card className="p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900">
                  Recent Activity
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <UserCheck className="h-4 w-4 text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Access granted to Dr. Ahuja
                    </p>
                    <p className="text-xs text-gray-500">2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Health report generated
                    </p>
                    <p className="text-xs text-gray-500">1 week ago</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Health Tip of the Day */}
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Lightbulb className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900">
                  AI Health Tip
                </h3>
              </div>
              <div className="space-y-3">
                <p className="text-sm text-gray-700 leading-relaxed">
                  Based on your recent vitals, consider increasing your daily
                  water intake to 8-10 glasses for optimal hydration.
                </p>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="text-xs">
                    Personalized
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    AI Generated
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Notifications */}
            <Card className="p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center relative">
                  <Bell className="h-5 w-5 text-white" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                <h3 className="font-bold text-lg text-gray-900">
                  Notifications
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <Calendar className="h-4 w-4 text-red-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Appointment reminder
                    </p>
                    <p className="text-xs text-gray-500">Tomorrow at 2:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <Activity className="h-4 w-4 text-blue-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      New AI insights available
                    </p>
                    <p className="text-xs text-gray-500">View report</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Seva Sankalp?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience the future of healthcare data management with
              blockchain-powered security, AI-driven insights, and complete
              patient control.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <Card className="p-10 text-center hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white border-0 shadow-lg">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Secure & Decentralized
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Your health data is protected by blockchain technology, ensuring
                privacy and security without central authority.
              </p>
              <div className="mt-6 inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Learn more <ChevronRight className="h-4 w-4 ml-1" />
              </div>
            </Card>

            <Card className="p-10 text-center hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white border-0 shadow-lg">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                <Brain className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                AI-Powered Insights
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Get personalized health predictions and recommendations based on
                your medical history and patterns.
              </p>
              <div className="mt-6 inline-flex items-center text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                Explore AI <ChevronRight className="h-4 w-4 ml-1" />
              </div>
            </Card>

            <Card className="p-10 text-center hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white border-0 shadow-lg">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Controlled Access
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Grant temporary access to healthcare providers while maintaining
                full control over your medical records.
              </p>
              <div className="mt-6 inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors">
                Manage Access <ChevronRight className="h-4 w-4 ml-1" />
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
