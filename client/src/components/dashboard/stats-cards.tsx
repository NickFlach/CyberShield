import { Card, CardContent } from "@/components/ui/card";
import { Server, AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface StatsCardsProps {
  stats?: {
    total: number;
    critical: number;
    complianceRate: number;
    pendingReviews: number;
  };
  isLoading: boolean;
}

export default function StatsCards({ stats, isLoading }: StatsCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4 lg:p-6">
              <div className="h-12 bg-gray-200 rounded mb-4"></div>
              <div className="h-8 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
      <Card>
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Server className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-xs lg:text-sm font-medium text-gray-500">Total Assets</p>
              <p className="text-lg lg:text-2xl font-bold text-gray-900" data-testid="text-total-assets">
                {stats?.total || 0}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-xs lg:text-sm font-medium text-gray-500">Critical Assets</p>
              <p className="text-lg lg:text-2xl font-bold text-gray-900" data-testid="text-critical-assets">
                {stats?.critical || 0}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-xs lg:text-sm font-medium text-gray-500">Compliance Rate</p>
              <p className="text-lg lg:text-2xl font-bold text-gray-900" data-testid="text-compliance-rate">
                {stats?.complianceRate || 0}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Clock className="h-6 w-6 text-amber-600" />
            </div>
            <div className="ml-4">
              <p className="text-xs lg:text-sm font-medium text-gray-500">Pending Reviews</p>
              <p className="text-lg lg:text-2xl font-bold text-gray-900" data-testid="text-pending-reviews">
                {stats?.pendingReviews || 0}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
