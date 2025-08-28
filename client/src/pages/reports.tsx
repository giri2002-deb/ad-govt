import { useQuery } from "@tanstack/react-query";
import { TopBar } from "@/components/layout/top-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/lib/api";
import { Download, FileText, BarChart3, PieChart, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function Reports() {
  const [reportType, setReportType] = useState("summary");
  const [dateRange, setDateRange] = useState("last-30-days");

  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
    queryFn: api.stats.get,
  });

  const { data: goldData = [] } = useQuery({
    queryKey: ["/api/gold"],
    queryFn: () => api.gold.getAll(),
  });

  const { data: kccData = [] } = useQuery({
    queryKey: ["/api/kcc"],
    queryFn: () => api.kcc.getAll(),
  });

  const { data: cropsData = [] } = useQuery({
    queryKey: ["/api/crops"],
    queryFn: () => api.crops.getAll(),
  });

  const { data: animalData = [] } = useQuery({
    queryKey: ["/api/animals"],
    queryFn: () => api.animals.getAll(),
  });

  const generateReport = () => {
    const reportData = {
      type: reportType,
      dateRange,
      timestamp: new Date().toISOString(),
      data: {
        summary: stats,
        gold: goldData,
        kcc: kccData,
        crops: cropsData,
        animals: animalData,
      },
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kcc_report_${reportType}_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reportCards = [
    {
      title: "Gold Summary Report",
      description: "Complete overview of gold records and valuations",
      icon: TrendingUp,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
    {
      title: "KCC Applications Report",
      description: "Loan applications status and approval analytics",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Crops Analytics",
      description: "Seasonal crop data and yield analysis",
      icon: BarChart3,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Livestock Summary",
      description: "Animal health and valuation reports",
      icon: PieChart,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  return (
    <div>
      <TopBar 
        title="Reports & Analytics"
        subtitle="Generate and view system reports"
      />

      <div className="space-y-6">
        {/* Report Generation */}
        <Card>
          <CardHeader>
            <CardTitle>Generate Report</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Report Type</label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger data-testid="report-type-select">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="summary">Summary Report</SelectItem>
                    <SelectItem value="gold">Gold Data Report</SelectItem>
                    <SelectItem value="kcc">KCC Applications Report</SelectItem>
                    <SelectItem value="crops">Crops Report</SelectItem>
                    <SelectItem value="animals">Livestock Report</SelectItem>
                    <SelectItem value="users">Users Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Date Range</label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger data-testid="date-range-select">
                    <SelectValue placeholder="Select date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="last-7-days">Last 7 days</SelectItem>
                    <SelectItem value="last-30-days">Last 30 days</SelectItem>
                    <SelectItem value="last-90-days">Last 90 days</SelectItem>
                    <SelectItem value="last-year">Last year</SelectItem>
                    <SelectItem value="all-time">All time</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button onClick={generateReport} className="w-full" data-testid="generate-report-button">
                  <Download size={16} className="mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>System Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold text-foreground">{stats?.totalUsers || 0}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold text-foreground">{stats?.goldRecords || 0}</p>
                <p className="text-sm text-muted-foreground">Gold Records</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold text-foreground">{stats?.cropRecords || 0}</p>
                <p className="text-sm text-muted-foreground">Crop Records</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold text-foreground">{stats?.activeKCC || 0}</p>
                <p className="text-sm text-muted-foreground">Active KCC</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Report Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportCards.map((report, index) => {
            const Icon = report.icon;
            return (
              <Card key={report.title} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${report.bgColor}`}>
                      <Icon className={`${report.color}`} size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{report.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setReportType(report.title.toLowerCase().split(' ')[0]);
                          generateReport();
                        }}
                        data-testid={`generate-${report.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <FileText size={16} className="mr-2" />
                        Generate
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Data Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Data Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">Gold Portfolio Analysis</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Records</p>
                    <p className="font-semibold">{goldData.length}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Weight</p>
                    <p className="font-semibold">
                      {goldData.reduce((sum, item) => sum + (item.weight || 0), 0).toFixed(2)} grams
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Value</p>
                    <p className="font-semibold">
                      ₹{goldData.reduce((sum, item) => sum + (item.value || 0), 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">KCC Applications Summary</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Applications</p>
                    <p className="font-semibold">{kccData.length}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Approved</p>
                    <p className="font-semibold text-green-600">
                      {kccData.filter(item => item.status === 'approved').length}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Pending</p>
                    <p className="font-semibold text-yellow-600">
                      {kccData.filter(item => item.status === 'pending').length}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Loan Amount</p>
                    <p className="font-semibold">
                      ₹{kccData.reduce((sum, item) => sum + (item.loan_amount || 0), 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
