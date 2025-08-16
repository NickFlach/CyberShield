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
import AuthPage from "@/pages/auth-page";
import CisaGuidelines from "@/pages/cisa-guidelines";
import Documentation from "@/pages/documentation";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/lib/protected-route";

function Router() {
  return (
    <Switch>
      <ProtectedRoute path="/" component={Dashboard} />
      <ProtectedRoute path="/six-step-process" component={SixStepProcess} />
      <ProtectedRoute path="/asset-registry" component={AssetRegistry} />
      <ProtectedRoute path="/taxonomy-builder" component={TaxonomyBuilder} />
      <ProtectedRoute path="/criticality-assessment" component={CriticalityAssessment} />
      <ProtectedRoute path="/reports-export" component={ReportsExport} />
      <ProtectedRoute path="/cisa-guidelines" component={CisaGuidelines} />
      <ProtectedRoute path="/documentation" component={Documentation} />
      <Route path="/auth" component={AuthPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
