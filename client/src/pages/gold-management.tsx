import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { TopBar } from "@/components/layout/top-bar";
import { DataTable } from "@/components/tables/data-table";
import { GoldForm } from "@/components/forms/gold-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Gold } from "@shared/schema";

const columns = [
  { key: "id", label: "ID", sortable: true, render: (value: number) => `#GLD${value.toString().padStart(3, '0')}` },
  { key: "type", label: "Type", sortable: true },
  { key: "weight", label: "Weight (g)", sortable: true, render: (value: number) => value.toFixed(2) },
  { key: "purity", label: "Purity", sortable: true },
  { key: "value", label: "Value (₹)", sortable: true, render: (value: number) => `₹${value.toLocaleString()}` },
  { key: "status", label: "Status", sortable: true },
];

const filters = [
  {
    key: "type",
    label: "Type",
    options: [
      { label: "Jewelry", value: "jewelry" },
      { label: "Coins", value: "coins" },
      { label: "Bars", value: "bars" },
    ],
  },
  {
    key: "purity",
    label: "Purity",
    options: [
      { label: "24K", value: "24K" },
      { label: "22K", value: "22K" },
      { label: "18K", value: "18K" },
      { label: "14K", value: "14K" },
    ],
  },
  {
    key: "status",
    label: "Status",
    options: [
      { label: "Active", value: "active" },
      { label: "Verified", value: "verified" },
      { label: "Pending", value: "pending" },
    ],
  },
];

export default function GoldManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGold, setEditingGold] = useState<Gold | undefined>();

  const { data: goldData = [], isLoading } = useQuery({
    queryKey: ["/api/gold"],
    queryFn: () => api.gold.getAll(),
  });

  const deleteMutation = useMutation({
    mutationFn: api.gold.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gold"] });
      toast({
        title: "Success",
        description: "Gold record deleted successfully",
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
    setEditingGold(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (gold: Gold) => {
    setEditingGold(gold);
    setIsFormOpen(true);
  };

  const handleDelete = (gold: Gold) => {
    if (window.confirm("Are you sure you want to delete this gold record?")) {
      deleteMutation.mutate(gold.id!);
    }
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setEditingGold(undefined);
  };

  const handleExport = () => {
    api.export.data("gold").then((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "gold_export.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  if (isLoading) {
    return (
      <div>
        <TopBar 
          title="Gold Data Management"
          subtitle="Manage gold records and valuations"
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
        title="Gold Data Management"
        subtitle="Manage gold records and valuations"
        onAddRecord={handleAddRecord}
      />

      <DataTable
        data={goldData}
        columns={columns}
        title="Gold Records"
        description="Manage and track gold assets"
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
              {editingGold ? "Edit Gold Record" : "Add Gold Record"}
            </DialogTitle>
          </DialogHeader>
          <GoldForm gold={editingGold} onSuccess={handleFormSuccess} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
