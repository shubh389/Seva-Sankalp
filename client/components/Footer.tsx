import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50/50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="flex items-center justify-center w-6 h-6 bg-primary rounded-md">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-foreground">Seva Sankalp</span>
          </div>

          <div className="text-sm text-muted-foreground text-center md:text-right">
            <p>&copy; 2024 Seva Sankalp. All rights reserved.</p>
            <p className="mt-1">Secure • Decentralized • Intelligent</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
