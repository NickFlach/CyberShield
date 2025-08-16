import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import SixStepProcess from "@/pages/six-step-process";
import AssetRegistry from "@/pages/asset-registry";
import TaxonomyBuilder from "@/pages/taxonomy-builder";
import CriticalityAssessment from "@/pages/criticality-assessment";
import ReportsExport from "@/pages/reports-export";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/six-step-process" component={SixStepProcess} />
      <Route path="/asset-registry" component={AssetRegistry} />
      <Route path="/taxonomy-builder" component={TaxonomyBuilder} />
      <Route path="/criticality-assessment" component={CriticalityAssessment} />
      <Route path="/reports-export" component={ReportsExport} />
      <Route component={NotFound} />
    </Switch>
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
