import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { UnifiedWalletButton } from "./buttons/UnifiedWalletButton";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { Badge } from "./ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Shield,
  Activity,
  Users,
  FileText,
  Home,
  Info,
  Menu,
  Bell,
  User,
  Settings,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function Navigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/dashboard", label: "Dashboard", icon: Activity },
    { href: "/insights", label: "Insights", icon: FileText },
    { href: "/grant-access", label: "Grant Access", icon: Users },
  ];

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.href;

        return (
          <Link
            key={item.href}
            to={item.href}
            onClick={() => mobile && setMobileMenuOpen(false)}
            className={cn(
              "flex items-center space-x-2 text-sm font-semibold transition-all duration-200 hover:text-blue-600 py-3 px-4 rounded-lg",
              mobile && "w-full justify-start",
              isActive
                ? "text-blue-600 bg-blue-50 border-b-2 border-blue-600"
                : "text-gray-700 hover:bg-blue-50",
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </>
  );

  return (
    <nav className="border-b border-blue-100/50 bg-white/95 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-4 group mr-16">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-gray-900">
                Seva Sankalp
              </span>
              <span className="text-xs text-blue-600 font-medium">
                Secure Health Records
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Secondary Actions */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Notifications */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-9 w-9 p-0 hover:bg-blue-50 rounded-full relative"
                  >
                    <Bell className="h-4 w-4 text-blue-600" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <div className="text-sm">
                    <p className="font-medium">2 new notifications</p>
                    <p className="text-xs text-gray-600 mt-1">
                      Appointment reminder, AI insights
                    </p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </div>

            {/* Unified Wallet Connection */}
            <UnifiedWalletButton
              size="sm"
              variant="default"
              showStatus={true}
              className="shadow-md hover:shadow-lg transition-all duration-300"
              onConnect={(walletInfo) => {
                console.log("Wallet connected:", walletInfo);
              }}
              onDisconnect={() => {
                console.log("Wallet disconnected");
              }}
            />

            {/* Mobile Menu Button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-9 w-9 p-0 md:hidden"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-6 mt-6">
                  {/* Mobile User Status */}
                  <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900">
                          Health Records
                        </span>
                        <Badge
                          variant="secondary"
                          className="text-xs bg-green-100 text-green-700"
                        >
                          Secure
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-1 mt-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-xs text-gray-600">
                          Blockchain secured
                        </span>
                      </div>
                    </div>
                    <Settings className="h-4 w-4 text-gray-400" />
                  </div>

                  {/* Mobile Navigation */}
                  <div className="flex flex-col space-y-2">
                    <NavLinks mobile />
                  </div>

                  {/* Mobile Wallet Connect */}
                  <div className="pt-4 border-t">
                    <UnifiedWalletButton
                      size="sm"
                      variant="default"
                      showStatus={true}
                      className="w-full shadow-md hover:shadow-lg transition-all duration-300"
                      onConnect={(walletInfo) => {
                        console.log("Wallet connected:", walletInfo);
                        setMobileMenuOpen(false);
                      }}
                      onDisconnect={() => {
                        console.log("Wallet disconnected");
                      }}
                    />
                  </div>

                  {/* Mobile Notifications */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Bell className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-gray-900">
                        Notifications
                      </span>
                      <Badge variant="destructive" className="text-xs">
                        2
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                        <p className="text-sm font-medium text-gray-900">
                          New AI insights available
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          View your latest health report
                        </p>
                      </div>
                      <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                        <p className="text-sm font-medium text-gray-900">
                          Appointment reminder
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Tomorrow at 2:00 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
