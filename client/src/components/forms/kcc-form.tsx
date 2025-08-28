import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { insertKCCSchema, KCC, InsertKCC } from "@shared/schema";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface KCCFormProps {
  kcc?: KCC;
  onSuccess?: () => void;
}

export function KCCForm({ kcc, onSuccess }: KCCFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<InsertKCC>({
    resolver: zodResolver(insertKCCSchema),
    defaultValues: {
      application_id: kcc?.application_id || "",
      farmer_id: kcc?.farmer_id || "",
      farmer_name: kcc?.farmer_name || "",
      aadhaar: kcc?.aadhaar || "",
      loan_amount: kcc?.loan_amount || 0,
      loan_type: kcc?.loan_type || "KCC",
      status: kcc?.status || "pending",
      collateral: kcc?.collateral || "",
      crop_details: kcc?.crop_details || [],
      documents: kcc?.documents || [],
    },
  });

  const createMutation = useMutation({
    mutationFn: api.kcc.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/kcc"] });
      toast({
        title: "Success",
        description: "KCC record created successfully",
      });
      form.reset();
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: InsertKCC) => api.kcc.update(kcc!.id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/kcc"] });
      toast({
        title: "Success",
        description: "KCC record updated successfully",
      });
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertKCC) => {
    if (kcc) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="application_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Application ID</FormLabel>
                <FormControl>
                  <Input
                    placeholder="KCC/2024/001"
                    {...field}
                    data-testid="kcc-application-id-input"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="farmer_id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Farmer ID</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Farmer identification"
                    {...field}
                    data-testid="kcc-farmer-id-input"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="farmer_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Farmer Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter farmer name"
                    {...field}
                    data-testid="kcc-farmer-name-input"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="aadhaar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Aadhaar Number</FormLabel>
                <FormControl>
                  <Input
                    placeholder="XXXX-XXXX-XXXX"
                    {...field}
                    data-testid="kcc-aadhaar-input"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="loan_amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Loan Amount (₹)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    {...field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    data-testid="kcc-loan-amount-input"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="loan_type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Loan Type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="kcc-loan-type-select">
                      <SelectValue placeholder="Select loan type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="KCC">KCC</SelectItem>
                    <SelectItem value="KCCAH">KCCAH</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger data-testid="kcc-status-select">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="disbursed">Disbursed</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="collateral"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Collateral Details</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Enter collateral details..."
                  {...field}
                  data-testid="kcc-collateral-textarea"
                />
              </FormControl>
              <FormDescription>
                Describe the collateral provided for the loan
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onSuccess?.()}
            data-testid="cancel-button"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isLoading}
            data-testid="submit-button"
          >
            {isLoading ? "Saving..." : kcc ? "Update Record" : "Add Record"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
