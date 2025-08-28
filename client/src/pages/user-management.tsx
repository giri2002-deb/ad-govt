import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { TopBar } from "@/components/layout/top-bar";
import { DataTable } from "@/components/tables/data-table";
import { UserForm } from "@/components/forms/user-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { User } from "@shared/schema";

const columns = [
  { key: "உ_எண்", label: "User ID", sortable: true },
  { key: "பெயர்", label: "Name", sortable: true },
  { key: "ஆதார்_எண்", label: "Aadhaar", sortable: true },
  { key: "phone", label: "Phone", sortable: false },
  { key: "loantype", label: "Loan Type", sortable: true },
  { key: "status", label: "Status", sortable: true },
];

const filters = [
  {
    key: "loantype",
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
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
      { label: "Suspended", value: "suspended" },
    ],
  },
];

export default function UserManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | undefined>();

  const { data: userData = [], isLoading } = useQuery({
    queryKey: ["/api/users"],
    queryFn: () => api.users.getAll(),
  });

  const deleteMutation = useMutation({
    mutationFn: api.users.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      toast({
        title: "Success",
        description: "User deleted successfully",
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
    setEditingUser(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleDelete = (user: User) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteMutation.mutate(user.id!);
    }
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setEditingUser(undefined);
  };

  const handleExport = () => {
    api.export.data("users").then((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "users_export.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  if (isLoading) {
    return (
      <div>
        <TopBar 
          title="User Management"
          subtitle="Manage user accounts and profiles"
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
        title="User Management"
        subtitle="Manage user accounts and profiles"
        onAddRecord={handleAddRecord}
      />

      <DataTable
        data={userData}
        columns={columns}
        title="User Accounts"
        description="Manage user registrations and account details"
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
              {editingUser ? "Edit User" : "Add User"}
            </DialogTitle>
          </DialogHeader>
          <UserForm user={editingUser} onSuccess={handleFormSuccess} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
