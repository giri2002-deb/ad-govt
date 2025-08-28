import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { TopBar } from "@/components/layout/top-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTable } from "@/components/tables/data-table";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Download, Upload, AlertTriangle, CloudUpload } from "lucide-react";

const backupColumns = [
  { key: "name", label: "Backup Name", sortable: true },
  { key: "createdAt", label: "Date Created", sortable: true, render: (value: string) => new Date(value).toLocaleString() },
  { key: "size", label: "Size", sortable: true, render: (value: number) => `${(value / 1024).toFixed(2)} KB` },
  { key: "status", label: "Status", sortable: true },
];

export default function BackupRestore() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [backupName, setBackupName] = useState("");
  const [selectedDataTypes, setSelectedDataTypes] = useState<string[]>([
    "gold", "animals", "crops", "kcc", "users"
  ]);
  const [restoreFile, setRestoreFile] = useState<File | null>(null);

  const { data: backups = [], isLoading } = useQuery({
    queryKey: ["/api/backups"],
    queryFn: api.backups.getAll,
  });

  const createBackupMutation = useMutation({
    mutationFn: ({ name, dataTypes }: { name: string; dataTypes: string[] }) => 
      api.backups.create(name, dataTypes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/backups"] });
      toast({
        title: "Success",
        description: "Backup created successfully",
      });
      setBackupName("");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteBackupMutation = useMutation({
    mutationFn: api.backups.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/backups"] });
      toast({
        title: "Success",
        description: "Backup deleted successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCreateBackup = () => {
    if (!backupName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a backup name",
        variant: "destructive",
      });
      return;
    }

    if (selectedDataTypes.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one data type",
        variant: "destructive",
      });
      return;
    }

    const name = `${backupName}_${new Date().toISOString().split('T')[0]}`;
    createBackupMutation.mutate({ name, dataTypes: selectedDataTypes });
  };

  const handleDataTypeToggle = (dataType: string, checked: boolean) => {
    if (checked) {
      setSelectedDataTypes(prev => [...prev, dataType]);
    } else {
      setSelectedDataTypes(prev => prev.filter(type => type !== dataType));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setRestoreFile(file);
    }
  };

  const handleRestore = () => {
    if (!restoreFile) {
      toast({
        title: "Error",
        description: "Please select a backup file to restore",
        variant: "destructive",
      });
      return;
    }

    // In a real implementation, this would upload and process the backup file
    toast({
      title: "Info",
      description: "Restore functionality would be implemented here",
    });
  };

  const handleDownloadBackup = (backup: any) => {
    // In a real implementation, this would download the actual backup file
    toast({
      title: "Info",
      description: `Downloading backup: ${backup.name}`,
    });
  };

  const handleDeleteBackup = (backup: any) => {
    if (window.confirm("Are you sure you want to delete this backup?")) {
      deleteBackupMutation.mutate(backup.id);
    }
  };

  const dataTypeOptions = [
    { id: "gold", label: "Gold Data" },
    { id: "animals", label: "Animal Data" },
    { id: "crops", label: "Crops Data" },
    { id: "kcc", label: "KCC Records" },
    { id: "users", label: "User Data" },
  ];

  return (
    <div>
      <TopBar 
        title="Backup & Restore"
        subtitle="Manage your data backups and restore operations"
      />

      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Create Backup */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Download size={20} />
                <span>Create Backup</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Select Data Types
                </label>
                <div className="space-y-2">
                  {dataTypeOptions.map((option) => (
                    <label key={option.id} className="flex items-center space-x-2">
                      <Checkbox
                        checked={selectedDataTypes.includes(option.id)}
                        onCheckedChange={(checked) => 
                          handleDataTypeToggle(option.id, checked as boolean)
                        }
                        data-testid={`backup-type-${option.id}`}
                      />
                      <span className="text-sm text-foreground">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Backup Name
                </label>
                <Input
                  type="text"
                  placeholder="Enter backup name..."
                  value={backupName}
                  onChange={(e) => setBackupName(e.target.value)}
                  data-testid="backup-name-input"
                />
              </div>
              
              <Button 
                onClick={handleCreateBackup}
                disabled={createBackupMutation.isPending}
                className="w-full"
                data-testid="create-backup-button"
              >
                <Download size={16} className="mr-2" />
                {createBackupMutation.isPending ? "Creating..." : "Create Backup"}
              </Button>
            </CardContent>
          </Card>

          {/* Restore Data */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload size={20} />
                <span>Restore Data</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <CloudUpload className="mx-auto text-4xl text-muted-foreground mb-4" size={48} />
                <p className="text-foreground font-medium">Drop backup file here</p>
                <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileChange}
                  className="hidden"
                  id="restore-file-input"
                />
                <label htmlFor="restore-file-input">
                  <Button variant="outline" asChild data-testid="choose-file-button">
                    <span>Choose File</span>
                  </Button>
                </label>
                {restoreFile && (
                  <p className="mt-2 text-sm text-foreground">
                    Selected: {restoreFile.name}
                  </p>
                )}
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                <div className="flex">
                  <AlertTriangle className="text-yellow-600 mr-2 mt-0.5" size={16} />
                  <div>
                    <p className="text-sm font-medium text-yellow-800">Warning</p>
                    <p className="text-sm text-yellow-700">
                      Restoring data will overwrite existing records. Please ensure you have a current backup.
                    </p>
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={handleRestore}
                variant="destructive"
                className="w-full"
                data-testid="restore-button"
              >
                <Upload size={16} className="mr-2" />
                Restore Data
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Backup History */}
        <Card>
          <CardHeader>
            <CardTitle>Backup History</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={backups}
              columns={backupColumns}
              title=""
              description=""
              onView={handleDownloadBackup}
              onDelete={handleDeleteBackup}
              searchable={false}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
