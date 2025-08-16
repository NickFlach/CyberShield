import { type Asset } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Server, Cpu, Thermometer, Network } from "lucide-react";
import { useState } from "react";

interface AssetListProps {
  assets: Asset[];
  isLoading: boolean;
}

export default function AssetList({ assets, isLoading }: AssetListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  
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

  const filteredAssets = assets.filter(asset =>
    asset.assetNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.hostname.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.physicalLocation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 animate-pulse">
        <div className="p-6 border-b border-gray-200">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
        </div>
        <div className="p-6 space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900" data-testid="text-recent-assets-title">
            Recent Assets
          </h3>
          <div className="flex space-x-2">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search assets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64 text-sm"
                data-testid="input-search-assets"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
            <Button variant="outline" size="sm" data-testid="button-filter-assets">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Asset
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Criticality
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredAssets.slice(0, 4).map((asset) => (
              <tr key={asset.id} className="hover:bg-gray-50" data-testid={`row-asset-${asset.id}`}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      {getAssetIcon(asset.assetRole)}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900" data-testid={`text-asset-number-${asset.id}`}>
                        {asset.assetNumber}
                      </div>
                      <div className="text-sm text-gray-500" data-testid={`text-asset-ip-${asset.id}`}>
                        {asset.ipAddress}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900" data-testid={`text-asset-type-${asset.id}`}>
                  {asset.assetRole}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge className={getCriticalityColor(asset.criticality)} data-testid={`badge-asset-criticality-${asset.id}`}>
                    {asset.criticality}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500" data-testid={`text-asset-location-${asset.id}`}>
                  {asset.physicalLocation}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge className={getStatusColor(asset.status)} data-testid={`badge-asset-status-${asset.id}`}>
                    {asset.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-3 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-700" data-testid="text-pagination-info">
            Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(4, filteredAssets.length)}</span> of <span className="font-medium">{assets.length}</span> results
          </p>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" data-testid="button-previous">Previous</Button>
            <Button size="sm" className="bg-primary text-white" data-testid="button-page-1">1</Button>
            <Button variant="outline" size="sm" data-testid="button-page-2">2</Button>
            <Button variant="outline" size="sm" data-testid="button-page-3">3</Button>
            <Button variant="outline" size="sm" data-testid="button-next">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
