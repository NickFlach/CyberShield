import { useQuery } from "@tanstack/react-query";
import { type Asset } from "@shared/schema";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, BarChart3, Shield } from "lucide-react";

export default function ReportsExport() {
  const { data: assets = [], isLoading } = useQuery<Asset[]>({
    queryKey: ["/api/assets"],
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  const handleExportCSV = () => {
    window.open('/api/export/assets/csv', '_blank');
  };

  const exportReports = [
    {
      id: 'asset-inventory',
      title: 'Complete Asset Inventory',
      description: 'Full inventory report with all asset details, protocols, and security information',
      icon: FileText,
      format: 'CSV',
      action: handleExportCSV,
      testId: 'button-export-inventory'
    },
    {
      id: 'criticality-report',
      title: 'Asset Criticality Report',
      description: 'Summary of asset criticality levels and distribution across your environment',
      icon: Shield,
      format: 'PDF',
      action: () => console.log('Export criticality report'),
      testId: 'button-export-criticality'
    },
    {
      id: 'compliance-report',
      title: 'CISA Compliance Report',
      description: 'Compliance assessment based on CISA guidelines and methodology',
      icon: BarChart3,
      format: 'PDF',
      action: () => console.log('Export compliance report'),
      testId: 'button-export-compliance'
    }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-48 bg-gray-200 rounded"></div>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Reports & Export</h2>
            <p className="text-gray-600">Generate comprehensive reports and export your asset inventory data</p>
          </div>

          {/* Summary Stats */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-gray-900" data-testid="text-export-total-assets">
                    {stats.total}
                  </div>
                  <div className="text-sm text-gray-500">Total Assets</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-red-600" data-testid="text-export-critical-assets">
                    {stats.critical}
                  </div>
                  <div className="text-sm text-gray-500">Critical Assets</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600" data-testid="text-export-compliance-rate">
                    {stats.complianceRate}%
                  </div>
                  <div className="text-sm text-gray-500">Compliance Rate</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-amber-600" data-testid="text-export-pending-reviews">
                    {stats.pendingReviews}
                  </div>
                  <div className="text-sm text-gray-500">Pending Reviews</div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Export Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {exportReports.map((report) => {
              const IconComponent = report.icon;
              return (
                <Card key={report.id} className="hover:shadow-md transition-shadow" data-testid={`card-export-${report.id}`}>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <span data-testid={`text-export-title-${report.id}`}>{report.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600" data-testid={`text-export-description-${report.id}`}>
                      {report.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" data-testid={`badge-export-format-${report.id}`}>
                        {report.format}
                      </Badge>
                      <Button 
                        onClick={report.action}
                        className="bg-primary text-white hover:bg-blue-700"
                        data-testid={report.testId}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Recent Assets Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Asset Inventory Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {assets.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Assets Found</h3>
                  <p className="text-gray-600">Add assets to your inventory to generate reports.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium text-gray-900">Asset Number</th>
                        <th className="px-4 py-3 text-left font-medium text-gray-900">Hostname</th>
                        <th className="px-4 py-3 text-left font-medium text-gray-900">Type</th>
                        <th className="px-4 py-3 text-left font-medium text-gray-900">Criticality</th>
                        <th className="px-4 py-3 text-left font-medium text-gray-900">Location</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {assets.slice(0, 10).map((asset) => (
                        <tr key={asset.id} data-testid={`row-preview-asset-${asset.id}`}>
                          <td className="px-4 py-3 text-gray-900" data-testid={`text-preview-number-${asset.id}`}>
                            {asset.assetNumber}
                          </td>
                          <td className="px-4 py-3 text-gray-600" data-testid={`text-preview-hostname-${asset.id}`}>
                            {asset.hostname}
                          </td>
                          <td className="px-4 py-3 text-gray-600" data-testid={`text-preview-role-${asset.id}`}>
                            {asset.assetRole}
                          </td>
                          <td className="px-4 py-3">
                            <Badge
                              className={
                                asset.criticality === "critical"
                                  ? "bg-red-100 text-red-800"
                                  : asset.criticality === "medium"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-green-100 text-green-800"
                              }
                              data-testid={`badge-preview-criticality-${asset.id}`}
                            >
                              {asset.criticality}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-gray-600" data-testid={`text-preview-location-${asset.id}`}>
                            {asset.physicalLocation}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {assets.length > 10 && (
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-500">
                        Showing 10 of {assets.length} assets. Export full report to view all assets.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
