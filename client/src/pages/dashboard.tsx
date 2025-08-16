import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Asset, type Activity } from "@shared/schema";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import StatsCards from "@/components/dashboard/stats-cards";
import ProcessTracker from "@/components/dashboard/process-tracker";
import AssetList from "@/components/dashboard/asset-list";
import ActivityPanel from "@/components/dashboard/activity-panel";
import AssetModal from "@/components/modals/asset-modal";

export default function Dashboard() {
  const [showAssetModal, setShowAssetModal] = useState(false);

  const { data: assets = [], isLoading: assetsLoading } = useQuery<Asset[]>({
    queryKey: ["/api/assets"],
  });

  const { data: activities = [] } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<{
    total: number;
    critical: number;
    medium: number;
    low: number;
    complianceRate: number;
    pendingReviews: number;
  }>({
    queryKey: ["/api/stats"],
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Asset Inventory Dashboard</h2>
                <p className="text-gray-600 mt-1">Monitor and manage your operational technology assets following CISA guidelines</p>
              </div>
              <div className="flex space-x-3">
                <button 
                  className="bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50" 
                  onClick={() => window.open('/api/export/assets/csv', '_blank')}
                  data-testid="button-export"
                >
                  <i className="fas fa-download mr-2"></i>Export Data
                </button>
                <button 
                  className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700" 
                  onClick={() => setShowAssetModal(true)}
                  data-testid="button-add-asset"
                >
                  <i className="fas fa-plus mr-2"></i>Add Asset
                </button>
              </div>
            </div>

            <StatsCards stats={stats} isLoading={statsLoading} />
          </div>

          <ProcessTracker />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <AssetList assets={assets} isLoading={assetsLoading} />
            <ActivityPanel activities={activities} onAddAsset={() => setShowAssetModal(true)} />
          </div>
        </main>
      </div>

      {showAssetModal && (
        <AssetModal onClose={() => setShowAssetModal(false)} />
      )}
    </div>
  );
}
