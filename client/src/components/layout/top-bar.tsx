import { useState } from "react";
import { Search, Bell, Plus, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TopBarProps {
  title?: string;
  subtitle?: string;
  onAddRecord?: () => void;
}

export function TopBar({ 
  title = "Dashboard Overview", 
  subtitle = "Monitor and manage your KCC data",
  onAddRecord 
}: TopBarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="lg:hidden text-muted-foreground hover:text-foreground" data-testid="sidebar-toggle">
            <Menu size={20} />
          </button>
          <div>
            <h2 className="text-xl font-semibold text-foreground" data-testid="page-title">{title}</h2>
            <p className="text-sm text-muted-foreground" data-testid="page-subtitle">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search records..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-10"
              data-testid="search-input"
            />
            <Search className="absolute left-3 top-3 text-muted-foreground" size={16} />
          </div>
          <Button variant="ghost" size="sm" className="relative" data-testid="notifications-button">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-xs text-destructive-foreground rounded-full flex items-center justify-center">
              3
            </span>
          </Button>
          {onAddRecord && (
            <Button onClick={onAddRecord} data-testid="add-record-button">
              <Plus size={16} className="mr-2" />
              Add Record
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
