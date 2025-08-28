import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/app-layout";
import Dashboard from "@/pages/dashboard";
import GoldManagement from "@/pages/gold-management";
import AnimalManagement from "@/pages/animal-management";
import CropsManagement from "@/pages/crops-management";
import KCCManagement from "@/pages/kcc-management";
import UserManagement from "@/pages/user-management";
import Reports from "@/pages/reports";
import BackupRestore from "@/pages/backup-restore";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/gold" component={GoldManagement} />
        <Route path="/animals" component={AnimalManagement} />
        <Route path="/crops" component={CropsManagement} />
        <Route path="/kcc" component={KCCManagement} />
        <Route path="/users" component={UserManagement} />
        <Route path="/reports" component={Reports} />
        <Route path="/backup" component={BackupRestore} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
