import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertAssetSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";

interface AssetModalProps {
  onClose: () => void;
}

export default function AssetModal({ onClose }: AssetModalProps) {
  const [protocols, setProtocols] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm({
    resolver: zodResolver(insertAssetSchema),
    defaultValues: {
      assetNumber: "",
      hostname: "",
      ipAddress: "",
      macAddress: "",
      manufacturer: "",
      model: "",
      assetRole: "",
      criticality: "",
      operatingSystem: "",
      physicalLocation: "",
      protocols: [],
      ports: "",
      userAccounts: "",
      logging: "",
      status: "active",
    },
  });

  const createAssetMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/assets", { ...data, protocols }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assets"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      onClose();
      toast({
        title: "Success",
        description: "Asset added successfully to inventory",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add asset",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: any) => {
    createAssetMutation.mutate({ ...data, protocols });
  };

  const protocolOptions = [
    { id: "modbus", label: "Modbus TCP", value: "modbus" },
    { id: "dnp3", label: "DNP3", value: "dnp3" },
    { id: "opcua", label: "OPC UA", value: "opcua" },
    { id: "ethernet", label: "Ethernet/IP", value: "ethernet" },
    { id: "profinet", label: "PROFINET", value: "profinet" },
    { id: "bacnet", label: "BACnet", value: "bacnet" },
  ];

  const handleProtocolChange = (protocolValue: string, checked: boolean) => {
    if (checked) {
      setProtocols([...protocols, protocolValue]);
    } else {
      setProtocols(protocols.filter(p => p !== protocolValue));
    }
  };

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Add New Asset</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-modal">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="assetNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Asset Number *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., HMI-CTRL-001" {...field} data-testid="input-asset-number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="hostname"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hostname *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., hmi-control-01" {...field} data-testid="input-hostname" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ipAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>IP Address *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 192.168.1.101" {...field} data-testid="input-ip-address" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="macAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>MAC Address</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 00:1B:44:11:3A:B7" {...field} data-testid="input-mac-address" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="manufacturer"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Manufacturer *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Schneider Electric" {...field} data-testid="input-manufacturer" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="model"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Model *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Modicon M580" {...field} data-testid="input-model" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="assetRole"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Asset Role/Type *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-asset-role">
                          <SelectValue placeholder="Select asset type..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="hmi">HMI Workstation</SelectItem>
                        <SelectItem value="plc">Programmable Logic Controller</SelectItem>
                        <SelectItem value="rtu">Remote Terminal Unit</SelectItem>
                        <SelectItem value="sensor">Sensor/Instrumentation</SelectItem>
                        <SelectItem value="actuator">Actuator</SelectItem>
                        <SelectItem value="safety">Safety System</SelectItem>
                        <SelectItem value="network">Network Equipment</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="criticality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Asset Criticality *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-criticality">
                          <SelectValue placeholder="Select criticality level..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="operatingSystem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Operating System</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Windows 10 IoT Enterprise" {...field} data-testid="input-operating-system" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="physicalLocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Physical Location *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Control Room A" {...field} data-testid="input-physical-location" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Communication Protocols */}
            <div>
              <Label className="text-sm font-medium">Active Communication Protocols</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                {protocolOptions.map((protocol) => (
                  <div key={protocol.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={protocol.id}
                      checked={protocols.includes(protocol.value)}
                      onCheckedChange={(checked) => handleProtocolChange(protocol.value, checked as boolean)}
                      data-testid={`checkbox-protocol-${protocol.id}`}
                    />
                    <Label htmlFor={protocol.id} className="text-sm">
                      {protocol.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Ports and Services */}
            <FormField
              control={form.control}
              name="ports"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Open Ports/Services</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="e.g., TCP/502 (Modbus), TCP/80 (HTTP), TCP/443 (HTTPS)" 
                      rows={3} 
                      {...field} 
                      data-testid="textarea-ports"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* User Accounts */}
            <FormField
              control={form.control}
              name="userAccounts"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>User Accounts</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="List of user accounts or account types with access" 
                      rows={3} 
                      {...field} 
                      data-testid="textarea-user-accounts"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Logging Configuration */}
            <FormField
              control={form.control}
              name="logging"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Logging Configuration</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="enabled" id="enabled" data-testid="radio-logging-enabled" />
                        <Label htmlFor="enabled">Logging Enabled</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="disabled" id="disabled" data-testid="radio-logging-disabled" />
                        <Label htmlFor="disabled">Logging Disabled</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="unknown" id="unknown" data-testid="radio-logging-unknown" />
                        <Label htmlFor="unknown">Unknown</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createAssetMutation.isPending}
                data-testid="button-save-asset"
              >
                {createAssetMutation.isPending ? "Adding..." : "Add Asset"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
