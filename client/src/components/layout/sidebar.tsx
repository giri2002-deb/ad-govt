import { Link, useLocation } from "wouter";
import { 
  ChartLine, Users, Coins, PawPrint, Sprout, 
  File, BarChart, Shield, Database, Settings, User 
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: ChartLine },
  { name: "User Management", href: "/users", icon: Users },
  { name: "Gold Data", href: "/gold", icon: Coins },
  { name: "Animal Data", href: "/animals", icon: PawPrint },
  { name: "Crops Data", href: "/crops", icon: Sprout },
  { name: "KCC Records", href: "/kcc", icon: File },
  { name: "Reports", href: "/reports", icon: BarChart },
  { name: "Backup & Restore", href: "/backup", icon: Shield },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 bg-card border-r border-border flex-shrink-0 sidebar-transition">
      <div className="flex flex-col h-full">
        {/* Logo & Title */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Database className="text-primary-foreground" size={20} />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">KCC Data</h1>
              <p className="text-sm text-muted-foreground">Management System</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {navigation.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              
              return (
                <Link key={item.name} href={item.href}>
                  <a
                    className={`flex items-center space-x-3 px-3 py-2 rounded-md font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-accent"
                    }`}
                    data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Icon size={20} />
                    <span>{item.name}</span>
                  </a>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="text-primary-foreground" size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">Admin User</p>
              <p className="text-xs text-muted-foreground truncate">admin@kcc.gov</p>
            </div>
            <button className="text-muted-foreground hover:text-foreground" data-testid="settings-button">
              <Settings size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
