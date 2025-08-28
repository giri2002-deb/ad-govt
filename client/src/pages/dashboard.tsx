import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { TopBar } from "@/components/layout/top-bar";
import { api } from "@/lib/api";
import { 
  Users, Coins, Sprout, File, 
  TrendingUp, TrendingDown, Activity,
  CircleDot, CheckCircle2 
} from "lucide-react";

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/stats"],
    queryFn: api.stats.get,
  });

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers || 0,
      change: "+12%",
      changeType: "increase",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Gold Records",
      value: stats?.goldRecords || 0,
      change: "+8%",
      changeType: "increase",
      icon: Coins,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Crop Records",
      value: stats?.cropRecords || 0,
      change: "-3%",
      changeType: "decrease",
      icon: Sprout,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Active KCC",
      value: stats?.activeKCC || 0,
      change: "+15%",
      changeType: "increase",
      icon: File,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  const activityColors = {
    user: "bg-green-500",
    gold: "bg-blue-500",
    crops: "bg-yellow-500",
    kcc: "bg-purple-500",
    system: "bg-red-500",
  };

  if (isLoading) {
    return (
      <div>
        <TopBar />
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-20 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <TopBar />
      
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            const TrendIcon = stat.changeType === "increase" ? TrendingUp : TrendingDown;
            
            return (
              <Card key={stat.title} data-testid={`stat-card-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-semibold text-foreground" data-testid={`stat-value-${index}`}>
                        {stat.value.toLocaleString()}
                      </p>
                      <p className={`text-sm flex items-center ${
                        stat.changeType === "increase" ? "text-green-600" : "text-red-600"
                      }`}>
                        <TrendIcon size={12} className="mr-1" />
                        {stat.change} from last month
                      </p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                      <Icon size={24} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart Placeholder */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Monthly Registrations</h3>
                <select className="px-3 py-1 border border-input rounded-md text-sm bg-background">
                  <option>Last 6 months</option>
                  <option>Last 12 months</option>
                </select>
              </div>
              <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                <div className="text-center">
                  <Activity className="mx-auto text-4xl text-muted-foreground mb-2" size={48} />
                  <p className="text-muted-foreground">Chart visualization would be here</p>
                  <p className="text-sm text-muted-foreground">Integration with Chart.js or similar</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {stats?.recentActivity?.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3" data-testid={`activity-${index}`}>
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activityColors[activity.type as keyof typeof activityColors] || "bg-gray-500"
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-4">
                    <p className="text-muted-foreground">No recent activity</p>
                  </div>
                )}
              </div>
              <button className="w-full mt-4 px-4 py-2 text-sm border border-border rounded-md hover:bg-accent" data-testid="view-all-activities">
                View all activities
              </button>
            </CardContent>
          </Card>
        </div>

        {/* System Health */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">System Health</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <CircleDot className="w-3 h-3 text-green-500" />
                <div>
                  <p className="text-sm font-medium text-foreground">API Server</p>
                  <p className="text-xs text-muted-foreground">Operational</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <CircleDot className="w-3 h-3 text-green-500" />
                <div>
                  <p className="text-sm font-medium text-foreground">Database</p>
                  <p className="text-xs text-muted-foreground">Healthy</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <CircleDot className="w-3 h-3 text-yellow-500" />
                <div>
                  <p className="text-sm font-medium text-foreground">File Storage</p>
                  <p className="text-xs text-muted-foreground">85% capacity</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
