import { Bell, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Sidebar from "./sidebar";

export default function Header() {
  const { user, logoutMutation } = useAuth();
  
  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const userInitials = user?.username ? user.username.substring(0, 2).toUpperCase() : "U";

  return (
    <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Mobile menu button */}
          <Sheet>
            <SheetTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="lg:hidden"
                data-testid="button-mobile-menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64">
              <Sidebar />
            </SheetContent>
          </Sheet>
          
          <div className="flex items-center space-x-3">
            <div className="bg-primary p-2 rounded-lg">
              <i className="fas fa-shield-alt text-white text-xl"></i>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg lg:text-xl font-semibold text-gray-900" data-testid="text-app-title">OT Asset Inventory</h1>
              <p className="text-xs lg:text-sm text-gray-500" data-testid="text-app-subtitle">CISA Compliance Platform</p>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2 lg:space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className="relative hidden sm:flex"
            data-testid="button-notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center space-x-2 lg:space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg p-1 lg:p-2">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-gray-900" data-testid="text-user-name">{user?.username || "User"}</p>
                  <p className="text-xs text-gray-500" data-testid="text-user-role">{user?.role || "user"}</p>
                </div>
                <Avatar data-testid="avatar-user" className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-white">{userInitials}</AvatarFallback>
                </Avatar>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                data-testid="button-logout"
              >
                <LogOut className="mr-2 h-4 w-4" />
                {logoutMutation.isPending ? "Logging out..." : "Log out"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
