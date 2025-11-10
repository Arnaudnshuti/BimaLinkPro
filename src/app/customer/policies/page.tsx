"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/auth-store";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Calendar, DollarSign, FileText } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function PoliciesPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { policies, initializeMockData } = useMockDataStore();

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const userPolicies = policies.filter((p) => p.customerId === user?.id);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "success";
      case "expired":
        return "destructive";
      case "pending":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Policies</h1>
        <p className="text-gray-600">Manage and view all your insurance policies</p>
      </motion.div>

      {userPolicies.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {userPolicies.map((policy, index) => (
            <motion.div
              key={policy.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Shield className="w-6 h-6 text-primary-600" />
                        <CardTitle>{policy.name}</CardTitle>
                        <Badge variant={getStatusColor(policy.status) as any}>
                          {policy.status}
                        </Badge>
                      </div>
                      <CardDescription>Insurer: {policy.insurer}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Coverage</p>
                        <p className="font-semibold text-gray-900">
                          FRW {policy.coverage.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Premium</p>
                        <p className="font-semibold text-gray-900">
                          FRW {policy.premium.toLocaleString()}/year
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Valid Until</p>
                        <p className="font-semibold text-gray-900">
                          {format(new Date(policy.endDate), "MMM dd, yyyy")}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => toast.info("Policy details view coming soon!")}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        toast.success("Policy renewal initiated! Redirecting to payment...");
                        setTimeout(() => router.push("/customer/browse"), 1500);
                      }}
                    >
                      Renew Policy
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <Shield className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 mb-4">No policies found</p>
            <Link href="/customer/browse">
              <Button>Browse Products</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

