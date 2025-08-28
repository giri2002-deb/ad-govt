import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { TopBar } from "@/components/layout/top-bar";
import { DataTable } from "@/components/tables/data-table";
import { KCCForm } from "@/components/forms/kcc-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { KCC } from "@shared/schema";

const columns = [
  { key: "id", label: "ID", sortable: true, render: (value: number) => `#KCC${value.toString().padStart(3, '0')}` },
  { key: "application_id", label: "Application ID", sortable: true },
  { key: "farmer_name", label: "Farmer Name", sortable: true },
  { key: "loan_amount", label: "Loan Amount (₹)", sortable: true, render: (value: number) => `₹${value.toLocaleString()}` },
  { key: "loan_type", label: "Loan Type", sortable: true },
  { key: "status", label: "Status", sortable: true },
];

const filters = [
  {
    key: "loan_type",
    label: "Loan Type",
    options: [
      { label: "KCC", value: "KCC" },
      { label: "KCCAH", value: "KCCAH" },
    ],
  },
  {
    key: "status",
    label: "Status",
    options: [
      { label: "Pending", value: "pending" },
      { label: "Approved", value: "approved" },
      { label: "Rejected", value: "rejected" },
      { label: "Disbursed", value: "disbursed" },
    ],
  },
];

export default function KCCManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingKCC, setEditingKCC] = useState<KCC | undefined>();

  const { data: kccData = [], isLoading } = useQuery({
    queryKey: ["/api/kcc"],
    queryFn: () => api.kcc.getAll(),
  });

  const deleteMutation = useMutation({
    mutationFn: api.kcc.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/kcc"] });
      toast({
        title: "Success",
        description: "KCC record deleted successfully",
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

  const handleAddRecord = () => {
    setEditingKCC(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (kcc: KCC) => {
    setEditingKCC(kcc);
    setIsFormOpen(true);
  };

  const handleDelete = (kcc: KCC) => {
    if (window.confirm("Are you sure you want to delete this KCC record?")) {
      deleteMutation.mutate(kcc.id!);
    }
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setEditingKCC(undefined);
  };

  const handleExport = () => {
    api.export.data("kcc").then((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "kcc_export.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  if (isLoading) {
    return (
      <div>
        <TopBar 
          title="KCC Records"
          subtitle="Kisan Credit Card applications and approvals"
          onAddRecord={handleAddRecord}
        />
        <div className="animate-pulse">
          <div className="h-96 bg-muted rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div>
      <TopBar 
        title="KCC Records"
        subtitle="Kisan Credit Card applications and approvals"
        onAddRecord={handleAddRecord}
      />

      <DataTable
        data={kccData}
        columns={columns}
        title="KCC Applications"
        description="Manage Kisan Credit Card applications and loan approvals"
        onEdit={handleEdit}
        onDelete={handleDelete}
        onExport={handleExport}
        filters={filters}
        searchable={true}
      />

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingKCC ? "Edit KCC Record" : "Add KCC Record"}
            </DialogTitle>
          </DialogHeader>
          <KCCForm kcc={editingKCC} onSuccess={handleFormSuccess} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
