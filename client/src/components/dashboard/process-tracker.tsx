import { useQuery } from "@tanstack/react-query";
import { type ProcessStep } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Circle } from "lucide-react";

export default function ProcessTracker() {
  const { data: processSteps = [], isLoading } = useQuery<ProcessStep[]>({
    queryKey: ["/api/process-steps"],
  });

  if (isLoading) {
    return (
      <Card className="mb-8 animate-pulse">
        <CardContent className="p-6">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="h-16 bg-gray-200 rounded"></div>
        </CardContent>
      </Card>
    );
  }

  const getStepIcon = (status: string, stepNumber: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case "in_progress":
        return (
          <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium">
            {stepNumber}
          </div>
        );
      default:
        return (
          <div className="w-6 h-6 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-xs font-medium">
            {stepNumber}
          </div>
        );
    }
  };

  const getStepStatus = (status: string) => {
    switch (status) {
      case "completed":
        return { text: "Complete", color: "text-green-600" };
      case "in_progress":
        return { text: "In Progress", color: "text-primary" };
      default:
        return { text: "Pending", color: "text-gray-400" };
    }
  };

  const completedSteps = processSteps.filter(step => step.status === "completed").length;
  const progressPercentage = (completedSteps / processSteps.length) * 100;
  const currentStep = processSteps.find(step => step.status === "in_progress");

  return (
    <Card className="mb-8">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900" data-testid="text-process-title">
            CISA 6-Step Process Progress
          </h3>
          <span className="text-sm text-gray-500" data-testid="text-last-updated">
            Last updated: 2 hours ago
          </span>
        </div>
        
        <div className="relative">
          <div className="flex items-center justify-between">
            {processSteps.map((step, index) => {
              const stepStatus = getStepStatus(step.status);
              
              return (
                <div key={step.id} className="flex flex-col items-center relative z-10" data-testid={`step-${step.stepNumber}`}>
                  {getStepIcon(step.status, step.stepNumber)}
                  <div className="mt-2 text-center">
                    <p className="text-xs font-medium text-gray-900" data-testid={`text-step-name-${step.stepNumber}`}>
                      {step.name}
                    </p>
                    <p className={`text-xs ${stepStatus.color}`} data-testid={`text-step-status-${step.stepNumber}`}>
                      {stepStatus.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Progress line */}
          <div className="absolute top-3 left-3 right-3 h-0.5 bg-gray-200 -z-0">
            <div 
              className="h-full bg-green-500 transition-all duration-500" 
              style={{ width: `${progressPercentage}%` }}
              data-testid="progress-line"
            ></div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          {currentStep ? (
            <Button className="bg-primary text-white hover:bg-blue-700" data-testid="button-continue-step">
              Continue Step {currentStep.stepNumber}: {currentStep.name}
            </Button>
          ) : (
            <Button className="bg-primary text-white hover:bg-blue-700" data-testid="button-start-next">
              Start Next Step
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
