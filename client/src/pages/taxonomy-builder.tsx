import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { type TaxonomyZone, type TaxonomyConduit, insertTaxonomyZoneSchema } from "@shared/schema";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Plus, Layers, Network } from "lucide-react";

export default function TaxonomyBuilder() {
  const [showZoneDialog, setShowZoneDialog] = useState(false);
  const { toast } = useToast();

  const { data: zones = [], isLoading: zonesLoading } = useQuery<TaxonomyZone[]>({
    queryKey: ["/api/taxonomy/zones"],
  });

  const { data: conduits = [] } = useQuery<TaxonomyConduit[]>({
    queryKey: ["/api/taxonomy/conduits"],
  });

  const form = useForm({
    resolver: zodResolver(insertTaxonomyZoneSchema),
    defaultValues: {
      name: "",
      description: "",
      securityRequirements: "",
    },
  });

  const createZoneMutation = useMutation({
    mutationFn: (data: { name: string; description?: string; securityRequirements?: string }) =>
      apiRequest("POST", "/api/taxonomy/zones", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/taxonomy/zones"] });
      setShowZoneDialog(false);
      form.reset();
      toast({
        title: "Success",
        description: "Taxonomy zone created successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create taxonomy zone",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: { name: string; description?: string; securityRequirements?: string }) => {
    createZoneMutation.mutate(data);
  };

  if (zonesLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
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
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Taxonomy Builder</h2>
                <p className="text-gray-600 mt-1">Create and manage your OT taxonomy using Zones and Conduits</p>
              </div>
              <Dialog open={showZoneDialog} onOpenChange={setShowZoneDialog}>
                <DialogTrigger asChild>
                  <Button data-testid="button-create-zone">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Zone
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Create New Zone</DialogTitle>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Zone Name</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Control Systems Zone" {...field} data-testid="input-zone-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Describe the purpose and scope of this zone..." 
                                {...field} 
                                data-testid="textarea-zone-description"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="securityRequirements"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Security Requirements</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Specify security requirements for this zone..." 
                                {...field} 
                                data-testid="textarea-zone-security"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex justify-end space-x-2 pt-4">
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => setShowZoneDialog(false)}
                          data-testid="button-cancel"
                        >
                          Cancel
                        </Button>
                        <Button 
                          type="submit" 
                          disabled={createZoneMutation.isPending}
                          data-testid="button-save-zone"
                        >
                          {createZoneMutation.isPending ? "Creating..." : "Create Zone"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Layers className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-blue-900 mb-2">Zones</h3>
                      <p className="text-sm text-blue-700">
                        Groupings of assets that share common security requirements based on criticality and function.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Network className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-green-900 mb-2">Conduits</h3>
                      <p className="text-sm text-green-700">
                        Communication pathways between zones with specific cybersecurity requirements.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Zones Section */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Taxonomy Zones</h3>
            
            {zones.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Layers className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">No Zones Created</h4>
                  <p className="text-gray-600 mb-4">
                    Create your first zone to start organizing your OT assets by security requirements.
                  </p>
                  <Button onClick={() => setShowZoneDialog(true)} data-testid="button-create-first-zone">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Your First Zone
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {zones.map((zone) => (
                  <Card key={zone.id} className="hover:shadow-md transition-shadow" data-testid={`card-zone-${zone.id}`}>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Layers className="h-5 w-5 text-primary" />
                        <span data-testid={`text-zone-name-${zone.id}`}>{zone.name}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {zone.description && (
                        <p className="text-sm text-gray-600" data-testid={`text-zone-description-${zone.id}`}>
                          {zone.description}
                        </p>
                      )}
                      {zone.securityRequirements && (
                        <div>
                          <p className="text-sm font-medium text-gray-900">Security Requirements:</p>
                          <p className="text-sm text-gray-600" data-testid={`text-zone-security-${zone.id}`}>
                            {zone.securityRequirements}
                          </p>
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-2">
                        <Badge variant="secondary" data-testid={`text-zone-created-${zone.id}`}>
                          Created {new Date(zone.createdAt).toLocaleDateString()}
                        </Badge>
                        <Button variant="ghost" size="sm" data-testid={`button-edit-zone-${zone.id}`}>
                          Edit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Conduits Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Communication Conduits</h3>
              <Button variant="outline" disabled={zones.length < 2} data-testid="button-create-conduit">
                <Plus className="h-4 w-4 mr-2" />
                Create Conduit
              </Button>
            </div>

            {conduits.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Network className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">No Conduits Created</h4>
                  <p className="text-gray-600 mb-4">
                    {zones.length < 2 
                      ? "Create at least two zones before setting up communication conduits between them."
                      : "Create conduits to define secure communication pathways between your zones."
                    }
                  </p>
                  {zones.length < 2 && (
                    <Button onClick={() => setShowZoneDialog(true)} data-testid="button-create-more-zones">
                      <Plus className="h-4 w-4 mr-2" />
                      Create More Zones
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {conduits.map((conduit) => (
                  <Card key={conduit.id} data-testid={`card-conduit-${conduit.id}`}>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Network className="h-5 w-5 text-green-600" />
                        <span data-testid={`text-conduit-name-${conduit.id}`}>{conduit.name}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {conduit.description && (
                        <p className="text-sm text-gray-600 mb-4" data-testid={`text-conduit-description-${conduit.id}`}>
                          {conduit.description}
                        </p>
                      )}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">Source Zone:</span>
                          <span data-testid={`text-conduit-source-${conduit.id}`}>
                            {zones.find(z => z.id === conduit.sourceZoneId)?.name || "Unknown"}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">Target Zone:</span>
                          <span data-testid={`text-conduit-target-${conduit.id}`}>
                            {zones.find(z => z.id === conduit.targetZoneId)?.name || "Unknown"}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
