import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { TopBar } from "@/components/layout/top-bar";
import { DataTable } from "@/components/tables/data-table";
import { AnimalForm } from "@/components/forms/animal-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Animal } from "@shared/schema";

const columns = [
  { key: "id", label: "ID", sortable: true, render: (value: number) => `#ANM${value.toString().padStart(3, '0')}` },
  { key: "type", label: "Type", sortable: true },
  { key: "breed", label: "Breed", sortable: true },
  { key: "age", label: "Age (years)", sortable: true },
  { key: "weight", label: "Weight (kg)", sortable: true, render: (value: number) => `${value} kg` },
  { key: "health_status", label: "Health", sortable: true },
  { key: "vaccination_status", label: "Vaccinated", render: (value: boolean) => value ? "Yes" : "No" },
  { key: "value", label: "Value (₹)", sortable: true, render: (value: number) => `₹${value.toLocaleString()}` },
];

const filters = [
  {
    key: "type",
    label: "Animal Type",
    options: [
      { label: "Cow", value: "Cow" },
      { label: "Buffalo", value: "Buffalo" },
      { label: "Goat", value: "Goat" },
      { label: "Sheep", value: "Sheep" },
    ],
  },
  {
    key: "health_status",
    label: "Health Status",
    options: [
      { label: "Healthy", value: "healthy" },
      { label: "Sick", value: "sick" },
      { label: "Recovered", value: "recovered" },
    ],
  },
];

export default function AnimalManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | undefined>();

  const { data: animalData = [], isLoading } = useQuery({
    queryKey: ["/api/animals"],
    queryFn: () => api.animals.getAll(),
  });

  const deleteMutation = useMutation({
    mutationFn: api.animals.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/animals"] });
      toast({
        title: "Success",
        description: "Animal record deleted successfully",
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
    setEditingAnimal(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (animal: Animal) => {
    setEditingAnimal(animal);
    setIsFormOpen(true);
  };

  const handleDelete = (animal: Animal) => {
    if (window.confirm("Are you sure you want to delete this animal record?")) {
      deleteMutation.mutate(animal.id!);
    }
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setEditingAnimal(undefined);
  };

  const handleExport = () => {
    api.export.data("animals").then((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "animals_export.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  if (isLoading) {
    return (
      <div>
        <TopBar 
          title="Animal Data Management"
          subtitle="Track livestock and animal records"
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
        title="Animal Data Management"
        subtitle="Track livestock and animal records"
        onAddRecord={handleAddRecord}
      />

      <DataTable
        data={animalData}
        columns={columns}
        title="Animal Records"
        description="Manage livestock and animal health data"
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
              {editingAnimal ? "Edit Animal Record" : "Add Animal Record"}
            </DialogTitle>
          </DialogHeader>
          <AnimalForm animal={editingAnimal} onSuccess={handleFormSuccess} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
