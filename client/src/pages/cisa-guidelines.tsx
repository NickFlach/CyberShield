import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, CheckCircle, AlertTriangle, Info, Download } from "lucide-react";

export default function CisaGuidelines() {
  const handleExternalLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <main className="flex-1 p-4 lg:p-6">
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 space-y-4 lg:space-y-0">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">CISA Guidelines</h2>
                <p className="text-gray-600 mt-1 text-sm lg:text-base">
                  Cybersecurity and Infrastructure Security Agency compliance guidelines for OT assets
                </p>
              </div>
              <Button 
                onClick={() => handleExternalLink('https://www.cisa.gov/topics/industrial-control-systems')}
                variant="outline"
                className="w-full sm:w-auto"
                data-testid="button-cisa-external"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Visit CISA.gov
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                    6-Step Asset Inventory Process
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm">
                    CISA's recommended systematic approach to developing and maintaining OT asset inventories.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">1. Define Scope</span>
                      <Badge variant="secondary">Complete</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">2. Identify Assets</span>
                      <Badge variant="secondary">Complete</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">3. Create Taxonomy</span>
                      <Badge variant="outline">In Progress</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">4. Manage Data</span>
                      <Badge variant="outline">Pending</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">5. Asset Lifecycle</span>
                      <Badge variant="outline">Pending</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">6. Maintenance</span>
                      <Badge variant="outline">Pending</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2 text-yellow-600" />
                    Critical Asset Attributes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm">
                    Essential information required for each OT asset according to CISA guidelines.
                  </p>
                  <div className="grid grid-cols-1 gap-2 text-sm">
                    <div className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                      <span>Asset Number/ID</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                      <span>Hostname/Device Name</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                      <span>IP/MAC Addresses</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                      <span>Manufacturer & Model</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                      <span>Asset Role & Criticality</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                      <span>Physical Location</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                      <span>Communication Protocols</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Info className="h-5 w-5 mr-2 text-blue-600" />
                  CISA Resources & Documentation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Official Guidelines</h4>
                    <div className="space-y-3">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => handleExternalLink('https://www.cisa.gov/sites/default/files/publications/CISA_Fact_Sheet-Developing_an_Industrial_Control_Systems_Cybersecurity_Incident_Response_Capability_S508C.pdf')}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        ICS Incident Response Guide
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => handleExternalLink('https://www.cisa.gov/topics/industrial-control-systems/recommended-practices')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        ICS Recommended Practices
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => handleExternalLink('https://www.cisa.gov/resources-tools/resources/ics-advisory-icsa-21-103-01')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Asset Inventory Guidelines
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Security Frameworks</h4>
                    <div className="space-y-3">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => handleExternalLink('https://www.nist.gov/cyberframework')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        NIST Cybersecurity Framework
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => handleExternalLink('https://www.cisa.gov/cross-sector-cybersecurity-performance-goals')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Cross-Sector Performance Goals
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => handleExternalLink('https://www.cisa.gov/sites/default/files/publications/CISA-APT-Targeting-MSPs_Final_508.pdf')}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Threat Assessment Guide
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}