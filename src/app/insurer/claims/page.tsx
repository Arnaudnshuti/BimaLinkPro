"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, FileText, CheckCircle, XCircle, Clock } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

export default function InsurerClaimsPage() {
  const { claims, policies, updateClaimStatus, initializeMockData } = useMockDataStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const filteredClaims = claims.filter((claim) => {
    const matchesSearch =
      claim.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || claim.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (claimId: string, status: "approved" | "rejected") => {
    updateClaimStatus(claimId, status);
    toast.success(`Claim ${status}!`, {
      description: `The claim has been ${status}`,
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-5 h-5 text-accent-500" />;
      case "rejected":
        return <XCircle className="w-5 h-5 text-error-500" />;
      case "processing":
        return <Clock className="w-5 h-5 text-warning-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "success";
      case "rejected":
        return "destructive";
      case "processing":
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Claims Management</h1>
        <p className="text-gray-600">Review and process insurance claims</p>
      </motion.div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search claims..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="flex h-10 rounded-md border border-gray-200 bg-background px-3 py-2 text-sm"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredClaims.map((claim, index) => {
          const policy = policies.find((p) => p.id === claim.policyId);
          return (
            <motion.div
              key={claim.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(claim.status)}
                      <div>
                        <CardTitle>{claim.type}</CardTitle>
                        <CardDescription>
                          Policy: {policy?.name || "Unknown"} • Amount: FRW{" "}
                          {claim.amount.toLocaleString()}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant={getStatusColor(claim.status) as any}>
                      {claim.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Description</p>
                      <p className="text-gray-900">{claim.description}</p>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>
                        Submitted: {format(new Date(claim.submittedDate), "MMM dd, yyyy")}
                      </span>
                      {claim.status === "pending" && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleStatusUpdate(claim.id, "approved")}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleStatusUpdate(claim.id, "rejected")}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredClaims.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">No claims found</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

