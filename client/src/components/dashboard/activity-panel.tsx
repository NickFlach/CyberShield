import { type Activity } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Table, AlertTriangle, ClipboardCheck, FolderOutput } from "lucide-react";

interface ActivityPanelProps {
  activities: Activity[];
  onAddAsset: () => void;
}

export default function ActivityPanel({ activities, onAddAsset }: ActivityPanelProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "asset_added":
        return <Plus className="h-4 w-4 text-green-600" />;
      case "asset_updated":
        return <Edit className="h-4 w-4 text-amber-600" />;
      case "taxonomy_created":
        return <Table className="h-4 w-4 text-blue-600" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
    }
  };

  const getActivityIconBg = (type: string) => {
    switch (type) {
      case "asset_added":
        return "bg-green-100";
      case "asset_updated":
        return "bg-amber-100";
      case "taxonomy_created":
        return "bg-blue-100";
      default:
        return "bg-red-100";
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    return `${Math.floor(diffInHours / 24)} days ago`;
  };

  // Mock criticality distribution data
  const criticalityData = {
    critical: { count: 89, percentage: 7.1 },
    medium: { count: 354, percentage: 28.4 },
    low: { count: 804, percentage: 64.5 }
  };

  return (
    <div className="space-y-6">
      {/* Criticality Distribution */}
      <Card>
        <CardHeader>
          <CardTitle data-testid="text-criticality-title">Asset Criticality Distribution</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">Critical</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-900 font-medium" data-testid="text-critical-count">
                  {criticalityData.critical.count}
                </span>
                <span className="text-xs text-gray-500" data-testid="text-critical-percentage">
                  ({criticalityData.critical.percentage}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-red-600 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${criticalityData.critical.percentage}%` }}
                data-testid="progress-critical"
              ></div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">Medium</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-900 font-medium" data-testid="text-medium-count">
                  {criticalityData.medium.count}
                </span>
                <span className="text-xs text-gray-500" data-testid="text-medium-percentage">
                  ({criticalityData.medium.percentage}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-amber-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${criticalityData.medium.percentage}%` }}
                data-testid="progress-medium"
              ></div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">Low</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-900 font-medium" data-testid="text-low-count">
                  {criticalityData.low.count}
                </span>
                <span className="text-xs text-gray-500" data-testid="text-low-percentage">
                  ({criticalityData.low.percentage}%)
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${criticalityData.low.percentage}%` }}
                data-testid="progress-low"
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle data-testid="text-activity-title">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {activities.length === 0 ? (
            <div className="text-center py-8">
              <AlertTriangle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No recent activity</p>
            </div>
          ) : (
            activities.slice(0, 4).map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3" data-testid={`activity-${activity.id}`}>
                <div className={`flex-shrink-0 w-8 h-8 ${getActivityIconBg(activity.type)} rounded-full flex items-center justify-center`}>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900" data-testid={`text-activity-description-${activity.id}`}>
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-500" data-testid={`text-activity-time-${activity.id}`}>
                    {formatTimeAgo(new Date(activity.createdAt))}
                  </p>
                </div>
              </div>
            ))
          )}
          
          <Button 
            variant="ghost" 
            className="w-full mt-4 text-sm text-primary font-medium hover:text-blue-800"
            data-testid="button-view-all-activity"
          >
            View all activity
          </Button>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle data-testid="text-quick-actions-title">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full justify-between h-auto p-3" 
            onClick={onAddAsset}
            data-testid="button-quick-add-asset"
          >
            <div className="flex items-center space-x-3">
              <Plus className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-gray-900">Add New Asset</span>
            </div>
            <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
          </Button>

          <Button 
            variant="outline" 
            className="w-full justify-between h-auto p-3"
            data-testid="button-quick-taxonomy"
          >
            <div className="flex items-center space-x-3">
              <Table className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-gray-900">Build Taxonomy</span>
            </div>
            <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
          </Button>

          <Button 
            variant="outline" 
            className="w-full justify-between h-auto p-3"
            data-testid="button-quick-assessment"
          >
            <div className="flex items-center space-x-3">
              <ClipboardCheck className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-gray-900">Run Assessment</span>
            </div>
            <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
          </Button>

          <Button 
            variant="outline" 
            className="w-full justify-between h-auto p-3"
            data-testid="button-quick-report"
          >
            <div className="flex items-center space-x-3">
              <FolderOutput className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-gray-900">Generate Report</span>
            </div>
            <i className="fas fa-chevron-right text-gray-400 text-xs"></i>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
