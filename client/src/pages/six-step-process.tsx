import { useQuery, useMutation } from "@tanstack/react-query";
import { type ProcessStep } from "@shared/schema";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function SixStepProcess() {
  const { toast } = useToast();
  const { data: processSteps = [], isLoading } = useQuery<ProcessStep[]>({
    queryKey: ["/api/process-steps"],
  });

  const updateStepMutation = useMutation({
    mutationFn: async ({ stepId, updates }: { stepId: string; updates: Partial<ProcessStep> }) => {
      const res = await apiRequest("PATCH", `/api/process-steps/${stepId}`, updates);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/process-steps"] });
      toast({
        title: "Step updated",
        description: "Process step has been updated successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Update failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleStartStep = (step: ProcessStep) => {
    updateStepMutation.mutate({
      stepId: step.id,
      updates: {
        status: "in_progress",
        updatedAt: new Date(),
      },
    });
  };

  const handleCompleteStep = (step: ProcessStep) => {
    updateStepMutation.mutate({
      stepId: step.id,
      updates: {
        status: "completed",
        completedAt: new Date(),
        updatedAt: new Date(),
      },
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case "in_progress":
        return <Clock className="h-6 w-6 text-blue-500" />;
      default:
        return <AlertCircle className="h-6 w-6 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "in_progress":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-24 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">CISA 6-Step Process</h2>
            <p className="text-gray-600">Follow the CISA methodology for developing an OT asset inventory and taxonomy</p>
          </div>

          <div className="space-y-6">
            {processSteps.map((step, index) => (
              <Card key={step.id} className="relative">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {getStatusIcon(step.status)}
                      </div>
                      <div>
                        <CardTitle className="text-xl" data-testid={`text-step-title-${step.stepNumber}`}>
                          Step {step.stepNumber}: {step.name}
                        </CardTitle>
                        <p className="text-gray-600 mt-1" data-testid={`text-step-description-${step.stepNumber}`}>
                          {step.description}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(step.status)} data-testid={`text-step-status-${step.stepNumber}`}>
                      {step.status.replace("_", " ")}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {step.status === "completed" && step.completedAt && (
                    <p className="text-sm text-gray-500">
                      Completed on {new Date(step.completedAt).toLocaleDateString()}
                    </p>
                  )}
                  {step.status === "in_progress" && (
                    <div className="mt-4 flex gap-2">
                      <button 
                        className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
                        onClick={() => handleCompleteStep(step)}
                        disabled={updateStepMutation.isPending}
                        data-testid={`button-complete-step-${step.stepNumber}`}
                      >
                        Complete Step {step.stepNumber}
                      </button>
                    </div>
                  )}
                  {step.status === "pending" && index === processSteps.findIndex(s => s.status !== "completed") && (
                    <div className="mt-4">
                      <button 
                        className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
                        onClick={() => handleStartStep(step)}
                        disabled={updateStepMutation.isPending}
                        data-testid={`button-start-step-${step.stepNumber}`}
                      >
                        Start Step {step.stepNumber}
                      </button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Step Details */}
          <div className="mt-12">
            <Card>
              <CardHeader>
                <CardTitle>CISA Guidance Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Steps 1-3: Foundation</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start space-x-2">
                        <span className="font-medium text-primary">1.</span>
                        <span>Define governance and assign roles for asset management</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="font-medium text-primary">2.</span>
                        <span>Conduct physical inspections and logical surveys</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="font-medium text-primary">3.</span>
                        <span>Create taxonomy using Zones and Conduits methodology</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Steps 4-6: Operations</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start space-x-2">
                        <span className="font-medium text-primary">4.</span>
                        <span>Establish data management processes and procedures</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="font-medium text-primary">5.</span>
                        <span>Implement asset lifecycle management</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="font-medium text-primary">6.</span>
                        <span>Maintain and continuously improve the inventory</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
