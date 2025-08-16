import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  BarChart3, 
  CheckSquare, 
  TriangleAlert, 
  FileText, 
  LayoutDashboard, 
  Server, 
  Settings, 
  Table 
} from "lucide-react";

const navigationItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
    testId: "link-dashboard"
  },
  {
    name: "6-Step Process",
    href: "/six-step-process",
    icon: CheckSquare,
    testId: "link-six-step-process"
  },
  {
    name: "Asset Registry",
    href: "/asset-registry",
    icon: Server,
    testId: "link-asset-registry"
  },
  {
    name: "Taxonomy Builder",
    href: "/taxonomy-builder",
    icon: Table,
    testId: "link-taxonomy-builder"
  },
  {
    name: "Criticality Assessment",
    href: "/criticality-assessment",
    icon: TriangleAlert,
    testId: "link-criticality-assessment"
  },
  {
    name: "Reports & Export",
    href: "/reports-export",
    icon: BarChart3,
    testId: "link-reports-export"
  },
];

const complianceItems = [
  {
    name: "CISA Guidelines",
    href: "/cisa-guidelines",
    icon: CheckSquare,
    testId: "link-cisa-guidelines"
  },
  {
    name: "Documentation",
    href: "/documentation",
    icon: FileText,
    testId: "link-documentation"
  },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="p-4">
        <div className="space-y-2">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location === item.href;
            
            return (
              <Link key={item.name} href={item.href}>
                <a
                  className={cn(
                    "flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "text-primary bg-blue-50"
                      : "text-gray-700 hover:text-primary hover:bg-gray-100"
                  )}
                  data-testid={item.testId}
                >
                  <IconComponent className="mr-3 h-5 w-5" />
                  {item.name}
                </a>
              </Link>
            );
          })}
        </div>
        
        <div className="mt-8">
          <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Compliance
          </h3>
          <div className="mt-2 space-y-2">
            {complianceItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = location === item.href;
              
              return (
                <Link key={item.name} href={item.href}>
                  <a
                    className={cn(
                      "flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                      isActive
                        ? "text-primary bg-blue-50"
                        : "text-gray-700 hover:text-primary hover:bg-gray-100"
                    )}
                    data-testid={item.testId}
                  >
                    <IconComponent className="mr-3 h-5 w-5" />
                    {item.name}
                  </a>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </aside>
  );
}
