import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { TopBar } from "@/components/layout/top-bar";
import { DataTable } from "@/components/tables/data-table";
import { CropsForm } from "@/components/forms/crops-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Crops } from "@shared/schema";

const columns = [
  { key: "crop_code", label: "Code", sortable: true, render: (value: number) => `#CRP${value.toString().padStart(3, '0')}` },
  { key: "crop_name", label: "Crop Name", sortable: true },
  { key: "variety", label: "Variety", sortable: true },
  { key: "area", label: "Area (acres)", sortable: true, render: (value: number) => value.toFixed(2) },
  { key: "yield_per_area", label: "Yield (kg/acre)", sortable: true, render: (value: number) => value.toFixed(2) },
  { key: "season", label: "Season", sortable: true },
  { key: "status", label: "Status", sortable: true },
  { key: "estimated_value", label: "Value (₹)", sortable: true, render: (value: number) => `₹${value.toLocaleString()}` },
];

const filters = [
  {
    key: "season",
    label: "Season",
    options: [
      { label: "Kharif", value: "kharif" },
      { label: "Rabi", value: "rabi" },
      { label: "Summer", value: "summer" },
    ],
  },
  {
    key: "status",
    label: "Status",
    options: [
      { label: "Planted", value: "planted" },
      { label: "Growing", value: "growing" },
      { label: "Harvested", value: "harvested" },
      { label: "Sold", value: "sold" },
    ],
  },
];

export default function CropsManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCrops, setEditingCrops] = useState<Crops | undefined>();

  const { data: cropsData = [], isLoading } = useQuery({
    queryKey: ["/api/crops"],
    queryFn: () => api.crops.getAll(),
  });

  const deleteMutation = useMutation({
    mutationFn: api.crops.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/crops"] });
      toast({
        title: "Success",
        description: "Crops record deleted successfully",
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
    setEditingCrops(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (crops: Crops) => {
    setEditingCrops(crops);
    setIsFormOpen(true);
  };

  const handleDelete = (crops: Crops) => {
    if (window.confirm("Are you sure you want to delete this crops record?")) {
      deleteMutation.mutate(crops.crop_code!);
    }
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setEditingCrops(undefined);
  };

  const handleExport = () => {
    api.export.data("crops").then((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "crops_export.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  if (isLoading) {
    return (
      <div>
        <TopBar 
          title="Crops Data Management"
          subtitle="Manage crop information and yields"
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
        title="Crops Data Management"
        subtitle="Manage crop information and yields"
        onAddRecord={handleAddRecord}
      />

      <DataTable
        data={cropsData}
        columns={columns}
        title="Crops Records"
        description="Track crop planting, growth, and harvest data"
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
              {editingCrops ? "Edit Crops Record" : "Add Crops Record"}
            </DialogTitle>
          </DialogHeader>
          <CropsForm crops={editingCrops} onSuccess={handleFormSuccess} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
