import { useState } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Edit, Eye, Trash2, ArrowUpDown, Download, 
  ChevronLeft, ChevronRight 
} from "lucide-react";

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableProps {
  data: any[];
  columns: Column[];
  title: string;
  description: string;
  onEdit?: (row: any) => void;
  onView?: (row: any) => void;
  onDelete?: (row: any) => void;
  onExport?: () => void;
  filters?: {
    key: string;
    label: string;
    options: { label: string; value: string }[];
  }[];
  searchable?: boolean;
}

export function DataTable({
  data,
  columns,
  title,
  description,
  onEdit,
  onView,
  onDelete,
  onExport,
  filters = [],
  searchable = true,
}: DataTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState<string>("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  
  const itemsPerPage = 10;

  // Filter and search data
  let filteredData = data;
  
  if (searchQuery) {
    filteredData = filteredData.filter(row => 
      Object.values(row).some(value => 
        String(value).toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }

  // Apply filters
  Object.entries(filterValues).forEach(([key, value]) => {
    if (value) {
      filteredData = filteredData.filter(row => row[key] === value);
    }
  });

  // Sort data
  if (sortColumn) {
    filteredData.sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];
      const direction = sortDirection === "asc" ? 1 : -1;
      
      if (aVal < bVal) return -1 * direction;
      if (aVal > bVal) return 1 * direction;
      return 0;
    });
  }

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(new Set(paginatedData.map((_, index) => String(index))));
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleSelectRow = (index: string, checked: boolean) => {
    const newSelected = new Set(selectedRows);
    if (checked) {
      newSelected.add(index);
    } else {
      newSelected.delete(index);
    }
    setSelectedRows(newSelected);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      verified: "default",
      active: "default",
      approved: "default",
      healthy: "default",
      completed: "default",
      pending: "secondary",
      growing: "secondary",
      sick: "destructive",
      rejected: "destructive",
      failed: "destructive",
      inactive: "outline",
      suspended: "outline",
    };
    
    return (
      <Badge variant={variants[status.toLowerCase()] || "outline"}>
        {status}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-foreground" data-testid="table-title">{title}</h3>
          <p className="text-muted-foreground" data-testid="table-description">{description}</p>
        </div>
        <div className="flex space-x-3">
          {onExport && (
            <Button variant="outline" onClick={onExport} data-testid="export-button">
              <Download size={16} className="mr-2" />
              Export
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      {(searchable || filters.length > 0) && (
        <div className="bg-card p-4 rounded-lg border border-border">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {searchable && (
              <div>
                <Input
                  placeholder="Search records..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="table-search"
                />
              </div>
            )}
            {filters.map((filter) => (
              <div key={filter.key}>
                <Select
                  value={filterValues[filter.key] || ""}
                  onValueChange={(value) => 
                    setFilterValues(prev => ({ ...prev, [filter.key]: value }))
                  }
                >
                  <SelectTrigger data-testid={`filter-${filter.key}`}>
                    <SelectValue placeholder={filter.label} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All {filter.label.toLowerCase()}</SelectItem>
                    {filter.options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted">
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                    onCheckedChange={handleSelectAll}
                    data-testid="select-all-checkbox"
                  />
                </TableHead>
                {columns.map((column) => (
                  <TableHead key={column.key} className="font-medium text-muted-foreground uppercase tracking-wider">
                    {column.sortable ? (
                      <Button
                        variant="ghost"
                        onClick={() => handleSort(column.key)}
                        className="h-auto p-0 font-medium text-muted-foreground hover:text-foreground"
                        data-testid={`sort-${column.key}`}
                      >
                        {column.label}
                        <ArrowUpDown size={12} className="ml-1" />
                      </Button>
                    ) : (
                      column.label
                    )}
                  </TableHead>
                ))}
                <TableHead className="font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length + 2} className="text-center py-8">
                    <div className="text-muted-foreground">
                      <p className="text-lg font-medium">No records found</p>
                      <p className="text-sm">Try adjusting your search or filters</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedData.map((row, index) => (
                  <TableRow key={index} className="hover:bg-accent/50" data-testid={`table-row-${index}`}>
                    <TableCell>
                      <Checkbox
                        checked={selectedRows.has(String(index))}
                        onCheckedChange={(checked) => handleSelectRow(String(index), checked as boolean)}
                        data-testid={`select-row-${index}`}
                      />
                    </TableCell>
                    {columns.map((column) => (
                      <TableCell key={column.key}>
                        {column.render ? (
                          column.render(row[column.key], row)
                        ) : column.key.toLowerCase().includes('status') ? (
                          getStatusBadge(row[column.key])
                        ) : (
                          row[column.key]
                        )}
                      </TableCell>
                    ))}
                    <TableCell>
                      <div className="flex space-x-2">
                        {onEdit && (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => onEdit(row)}
                            data-testid={`edit-${index}`}
                          >
                            <Edit size={16} />
                          </Button>
                        )}
                        {onView && (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => onView(row)}
                            data-testid={`view-${index}`}
                          >
                            <Eye size={16} />
                          </Button>
                        )}
                        {onDelete && (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => onDelete(row)}
                            className="text-destructive hover:text-destructive"
                            data-testid={`delete-${index}`}
                          >
                            <Trash2 size={16} />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-muted px-6 py-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground" data-testid="pagination-info">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} results
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  data-testid="previous-page"
                >
                  <ChevronLeft size={16} />
                  Previous
                </Button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = currentPage <= 3 ? i + 1 : currentPage - 2 + i;
                  if (page <= totalPages) {
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        data-testid={`page-${page}`}
                      >
                        {page}
                      </Button>
                    );
                  }
                  return null;
                })}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  data-testid="next-page"
                >
                  Next
                  <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
