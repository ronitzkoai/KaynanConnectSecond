import { ReactNode } from "react";
import { WorkerSidebar } from "./WorkerSidebar";
import { Home, FileText, User, Settings, MessageCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface WorkerLayoutProps {
  children: ReactNode;
}

export const WorkerLayout = ({ children }: WorkerLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const mobileNavItems = [
    { icon: Home, label: "ראשי", path: "/worker" },
    { icon: FileText, label: "עבודות", path: "/worker/jobs" },
    { icon: MessageCircle, label: "צ׳אט", path: "/chat" },
    { icon: User, label: "פרופיל", path: "/worker/profile" },
    { icon: Settings, label: "הגדרות", path: "/worker/settings" },
  ];

  return (
    <div className="min-h-screen bg-background flex w-full">
      {/* Desktop Sidebar */}
      <WorkerSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col pb-20 md:pb-0 min-h-0">
        {children}
      </div>

      {/* Mobile Bottom Navigation - Modern & Clean */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border z-50 pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-5 h-16">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || 
              (item.path !== "/worker" && location.pathname.startsWith(item.path));
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 transition-colors relative",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                <Icon className={cn("h-5 w-5", isActive && "stroke-[2.5]")} />
                <span className="text-[10px] font-medium">{item.label}</span>
                {isActive && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-b-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
