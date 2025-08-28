import { queryClient } from "./queryClient";

const API_BASE = "";

export async function apiCall(
  method: string,
  url: string,
  data?: unknown
): Promise<Response> {
  const response = await fetch(`${API_BASE}${url}`, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`${response.status}: ${error}`);
  }

  return response;
}

export const api = {
  // Gold API
  gold: {
    getAll: (search?: string) => 
      fetch(`/api/gold${search ? `?search=${encodeURIComponent(search)}` : ""}`).then(r => r.json()),
    get: (id: number) => 
      fetch(`/api/gold/${id}`).then(r => r.json()),
    create: (data: any) => 
      apiCall("POST", "/api/gold", data).then(r => r.json()),
    update: (id: number, data: any) => 
      apiCall("PUT", `/api/gold/${id}`, data).then(r => r.json()),
    delete: (id: number) => 
      apiCall("DELETE", `/api/gold/${id}`).then(r => r.json()),
  },

  // Animals API
  animals: {
    getAll: (search?: string) => 
      fetch(`/api/animals${search ? `?search=${encodeURIComponent(search)}` : ""}`).then(r => r.json()),
    create: (data: any) => 
      apiCall("POST", "/api/animals", data).then(r => r.json()),
    update: (id: number, data: any) => 
      apiCall("PUT", `/api/animals/${id}`, data).then(r => r.json()),
    delete: (id: number) => 
      apiCall("DELETE", `/api/animals/${id}`).then(r => r.json()),
  },

  // Crops API
  crops: {
    getAll: (search?: string) => 
      fetch(`/api/crops${search ? `?search=${encodeURIComponent(search)}` : ""}`).then(r => r.json()),
    create: (data: any) => 
      apiCall("POST", "/api/crops", data).then(r => r.json()),
    update: (id: number, data: any) => 
      apiCall("PUT", `/api/crops/${id}`, data).then(r => r.json()),
    delete: (id: number) => 
      apiCall("DELETE", `/api/crops/${id}`).then(r => r.json()),
  },

  // KCC API
  kcc: {
    getAll: (search?: string, type?: string) => {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (type) params.append("type", type);
      return fetch(`/api/kcc${params.toString() ? `?${params}` : ""}`).then(r => r.json());
    },
    create: (data: any) => 
      apiCall("POST", "/api/kcc", data).then(r => r.json()),
    update: (id: number, data: any) => 
      apiCall("PUT", `/api/kcc/${id}`, data).then(r => r.json()),
    delete: (id: number) => 
      apiCall("DELETE", `/api/kcc/${id}`).then(r => r.json()),
  },

  // Users API
  users: {
    getAll: (search?: string, loantype?: string) => {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (loantype) params.append("loantype", loantype);
      return fetch(`/api/users${params.toString() ? `?${params}` : ""}`).then(r => r.json());
    },
    get: (uNumber: string) => 
      fetch(`/api/users/${uNumber}`).then(r => r.json()),
    create: (data: any) => 
      apiCall("POST", "/api/users", data).then(r => r.json()),
    update: (id: string, data: any) => 
      apiCall("PUT", `/api/users/${id}`, data).then(r => r.json()),
    delete: (id: string) => 
      apiCall("DELETE", `/api/users/${id}`).then(r => r.json()),
  },

  // Stats API
  stats: {
    get: () => fetch("/api/stats").then(r => r.json()),
  },

  // Backup API
  backups: {
    getAll: () => fetch("/api/backups").then(r => r.json()),
    create: (name: string, data_types: string[]) => 
      apiCall("POST", "/api/backups", { name, data_types }).then(r => r.json()),
    delete: (id: string) => 
      apiCall("DELETE", `/api/backups/${id}`).then(r => r.json()),
  },

  // Export API
  export: {
    data: (data_type: string) => 
      apiCall("POST", "/api/export", { data_type }).then(r => r.blob()),
  },

  // Health check
  health: () => fetch("/api/health").then(r => r.json()),
};

export function invalidateQueries(queryKey: string[]) {
  queryClient.invalidateQueries({ queryKey });
}
