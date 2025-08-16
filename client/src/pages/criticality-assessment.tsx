import { useQuery } from "@tanstack/react-query";
import { type Asset } from "@shared/schema";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, Shield, TrendingUp } from "lucide-react";

export default function CriticalityAssessment() {
  const { data: assets = [], isLoading } = useQuery<Asset[]>({
    queryKey: ["/api/assets"],
  });

  const criticalityStats = {
    critical: assets.filter(a => a.criticality === "critical").length,
    medium: assets.filter(a => a.criticality === "medium").length,
    low: assets.filter(a => a.criticality === "low").length,
  };

  const totalAssets = assets.length;
  const criticalPercentage = totalAssets > 0 ? (criticalityStats.critical / totalAssets) * 100 : 0;
  const mediumPercentage = totalAssets > 0 ? (criticalityStats.medium / totalAssets) * 100 : 0;
  const lowPercentage = totalAssets > 0 ? (criticalityStats.low / totalAssets) * 100 : 0;

  const getCriticalityColor = (criticality: string) => {
    switch (criticality) {
      case "critical":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-amber-100 text-amber-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const criticalAssets = assets.filter(a => a.criticality === "critical");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded"></div>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Criticality Assessment</h2>
            <p className="text-gray-600">Analyze and manage asset criticality levels across your OT environment</p>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-700">Critical Assets</p>
                    <p className="text-3xl font-bold text-red-900" data-testid="text-critical-count">
                      {criticalityStats.critical}
                    </p>
                    <p className="text-sm text-red-600">
                      {criticalPercentage.toFixed(1)}% of total
                    </p>
                  </div>
                  <AlertTriangle className="h-12 w-12 text-red-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-amber-700">Medium Assets</p>
                    <p className="text-3xl font-bold text-amber-900" data-testid="text-medium-count">
                      {criticalityStats.medium}
                    </p>
                    <p className="text-sm text-amber-600">
                      {mediumPercentage.toFixed(1)}% of total
                    </p>
                  </div>
                  <Shield className="h-12 w-12 text-amber-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700">Low Assets</p>
                    <p className="text-3xl font-bold text-green-900" data-testid="text-low-count">
                      {criticalityStats.low}
                    </p>
                    <p className="text-sm text-green-600">
                      {lowPercentage.toFixed(1)}% of total
                    </p>
                  </div>
                  <TrendingUp className="h-12 w-12 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Distribution Visualization */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Criticality Distribution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-red-700">Critical ({criticalityStats.critical} assets)</span>
                  <span className="text-red-600">{criticalPercentage.toFixed(1)}%</span>
                </div>
                <Progress value={criticalPercentage} className="h-3 bg-red-100" data-testid="progress-critical" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-amber-700">Medium ({criticalityStats.medium} assets)</span>
                  <span className="text-amber-600">{mediumPercentage.toFixed(1)}%</span>
                </div>
                <Progress value={mediumPercentage} className="h-3 bg-amber-100" data-testid="progress-medium" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-green-700">Low ({criticalityStats.low} assets)</span>
                  <span className="text-green-600">{lowPercentage.toFixed(1)}%</span>
                </div>
                <Progress value={lowPercentage} className="h-3 bg-green-100" data-testid="progress-low" />
              </div>
            </CardContent>
          </Card>

          {/* Critical Assets Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                <span>Critical Assets Requiring Attention</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {criticalAssets.length === 0 ? (
                <div className="text-center py-8">
                  <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Critical Assets</h3>
                  <p className="text-gray-600">All assets have been assessed as medium or low criticality.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {criticalAssets.map((asset) => (
                    <div 
                      key={asset.id} 
                      className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200"
                      data-testid={`card-critical-asset-${asset.id}`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <h4 className="font-semibold text-gray-900" data-testid={`text-critical-asset-number-${asset.id}`}>
                            {asset.assetNumber}
                          </h4>
                          <Badge className={getCriticalityColor(asset.criticality)} data-testid={`badge-critical-asset-criticality-${asset.id}`}>
                            {asset.criticality}
                          </Badge>
                        </div>
                        <div className="mt-1 text-sm text-gray-600">
                          <span className="font-medium" data-testid={`text-critical-asset-hostname-${asset.id}`}>{asset.hostname}</span>
                          <span className="mx-2">•</span>
                          <span data-testid={`text-critical-asset-role-${asset.id}`}>{asset.assetRole}</span>
                          <span className="mx-2">•</span>
                          <span data-testid={`text-critical-asset-location-${asset.id}`}>{asset.physicalLocation}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900" data-testid={`text-critical-asset-manufacturer-${asset.id}`}>
                          {asset.manufacturer}
                        </p>
                        <p className="text-sm text-gray-500" data-testid={`text-critical-asset-model-${asset.id}`}>
                          {asset.model}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assessment Guidelines */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>CISA Criticality Assessment Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-red-900 mb-2">Critical Assets</h4>
                  <p className="text-sm text-gray-600">
                    Assets whose failure would cause significant impact to operations, safety, or mission continuity. 
                    These require the highest level of protection and monitoring.
                  </p>
                </div>
                <div className="border-l-4 border-amber-500 pl-4">
                  <h4 className="font-semibold text-amber-900 mb-2">Medium Assets</h4>
                  <p className="text-sm text-gray-600">
                    Assets that support operations but whose failure would not immediately threaten safety or 
                    cause significant operational disruption.
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-green-900 mb-2">Low Assets</h4>
                  <p className="text-sm text-gray-600">
                    Assets with minimal impact on operations, safety, or mission. Basic security controls 
                    are sufficient for these assets.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
