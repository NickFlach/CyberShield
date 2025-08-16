import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Asset } from "@shared/schema";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import AssetModal from "@/components/modals/asset-modal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Plus, Server, Cpu, Thermometer, Network } from "lucide-react";

export default function AssetRegistry() {
  const [showAssetModal, setShowAssetModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const { data: assets = [], isLoading } = useQuery<Asset[]>({
    queryKey: ["/api/assets"],
  });

  const filteredAssets = assets.filter(asset =>
    asset.assetNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.hostname.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.physicalLocation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAssetIcon = (assetRole: string) => {
    switch (assetRole.toLowerCase()) {
      case "hmi":
        return <Server className="h-5 w-5 text-blue-500" />;
      case "plc":
      case "programmable logic controller":
        return <Cpu className="h-5 w-5 text-green-500" />;
      case "sensor":
      case "sensor/instrumentation":
        return <Thermometer className="h-5 w-5 text-amber-500" />;
      case "rtu":
      case "remote terminal unit":
        return <Network className="h-5 w-5 text-purple-500" />;
      default:
        return <Server className="h-5 w-5 text-gray-500" />;
    }
  };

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "maintenance":
        return "bg-amber-100 text-amber-800";
      case "offline":
        return "bg-red-100 text-red-800";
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
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-64 bg-gray-200 rounded"></div>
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
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Asset Registry</h2>
                <p className="text-gray-600 mt-1">Manage your complete OT asset inventory</p>
              </div>
              <Button onClick={() => setShowAssetModal(true)} data-testid="button-add-asset">
                <Plus className="h-4 w-4 mr-2" />
                Add Asset
              </Button>
            </div>

            {/* Search and Filter */}
            <div className="flex space-x-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search assets by number, hostname, manufacturer, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>
              <Button variant="outline" data-testid="button-filter">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-gray-900" data-testid="text-total-assets">
                    {assets.length}
                  </div>
                  <div className="text-sm text-gray-500">Total Assets</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-red-600" data-testid="text-critical-assets">
                    {assets.filter(a => a.criticality === "critical").length}
                  </div>
                  <div className="text-sm text-gray-500">Critical</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-amber-600" data-testid="text-medium-assets">
                    {assets.filter(a => a.criticality === "medium").length}
                  </div>
                  <div className="text-sm text-gray-500">Medium</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600" data-testid="text-low-assets">
                    {assets.filter(a => a.criticality === "low").length}
                  </div>
                  <div className="text-sm text-gray-500">Low</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Asset Grid */}
          {filteredAssets.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Server className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Assets Found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm ? "No assets match your search criteria." : "Get started by adding your first asset to the inventory."}
                </p>
                <Button onClick={() => setShowAssetModal(true)} data-testid="button-add-first-asset">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Asset
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAssets.map((asset) => (
                <Card key={asset.id} className="hover:shadow-md transition-shadow" data-testid={`card-asset-${asset.id}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {getAssetIcon(asset.assetRole)}
                        <div>
                          <CardTitle className="text-lg" data-testid={`text-asset-number-${asset.id}`}>
                            {asset.assetNumber}
                          </CardTitle>
                          <p className="text-sm text-gray-500" data-testid={`text-asset-ip-${asset.id}`}>
                            {asset.ipAddress}
                          </p>
                        </div>
                      </div>
                      <Badge className={getCriticalityColor(asset.criticality)} data-testid={`text-asset-criticality-${asset.id}`}>
                        {asset.criticality}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-gray-900" data-testid={`text-asset-hostname-${asset.id}`}>
                        {asset.hostname}
                      </p>
                      <p className="text-sm text-gray-500" data-testid={`text-asset-role-${asset.id}`}>
                        {asset.assetRole}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">
                        <strong>Manufacturer:</strong> <span data-testid={`text-asset-manufacturer-${asset.id}`}>{asset.manufacturer}</span>
                      </p>
                      <p className="text-sm text-gray-500">
                        <strong>Model:</strong> <span data-testid={`text-asset-model-${asset.id}`}>{asset.model}</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">
                        <strong>Location:</strong> <span data-testid={`text-asset-location-${asset.id}`}>{asset.physicalLocation}</span>
                      </p>
                    </div>
                    {asset.protocols && asset.protocols.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-900">Protocols:</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {asset.protocols.map((protocol, index) => (
                            <Badge key={index} variant="secondary" className="text-xs" data-testid={`text-asset-protocol-${asset.id}-${index}`}>
                              {protocol}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-2">
                      <Badge className={getStatusColor(asset.status)} data-testid={`text-asset-status-${asset.id}`}>
                        {asset.status}
                      </Badge>
                      <p className="text-xs text-gray-400">
                        Updated {new Date(asset.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>

      {showAssetModal && (
        <AssetModal onClose={() => setShowAssetModal(false)} />
      )}
    </div>
  );
}
