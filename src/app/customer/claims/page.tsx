"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/auth-store";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, FileText, Plus, Clock, CheckCircle, XCircle } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { FileUpload } from "@/components/file-upload";
import { ClaimTimeline } from "@/components/claim-timeline";

export default function ClaimsPage() {
  const user = useAuthStore((state) => state.user);
  const { claims, policies, addClaim, initializeMockData } = useMockDataStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    policyId: "",
    type: "",
    amount: "",
    description: "",
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const userClaims = claims.filter((c) => {
    const policy = policies.find((p) => p.id === c.policyId);
    return policy?.customerId === user?.id;
  });

  const userPolicies = policies.filter((p) => p.customerId === user?.id && p.status === "active");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newClaim = {
      id: Date.now().toString(),
      policyId: formData.policyId,
      type: formData.type,
      amount: parseFloat(formData.amount),
      status: "pending" as const,
      submittedDate: new Date().toISOString(),
      description: formData.description,
      documents: [],
    };
    addClaim(newClaim);
    toast.success("Claim submitted!", {
      description: "Your claim is being reviewed",
    });
    setShowForm(false);
    setFormData({ policyId: "", type: "", amount: "", description: "" });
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
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Claims</h1>
          <p className="text-gray-600">File and track your insurance claims</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4 mr-2" />
          File New Claim
        </Button>
      </motion.div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>File New Claim</CardTitle>
              <CardDescription>Submit a new insurance claim</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="policy">Policy</Label>
                  <select
                    id="policy"
                    value={formData.policyId}
                    onChange={(e) => setFormData({ ...formData, policyId: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-gray-200 bg-background px-3 py-2 text-sm"
                    required
                  >
                    <option value="">Select a policy</option>
                    {userPolicies.map((policy) => (
                      <option key={policy.id} value={policy.id}>
                        {policy.name} - {policy.insurer}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Claim Type</Label>
                  <Input
                    id="type"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    placeholder="e.g., Accident, Theft, Damage"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Claim Amount (FRW)</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="0"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="flex min-h-[100px] w-full rounded-md border border-gray-200 bg-background px-3 py-2 text-sm"
                    placeholder="Describe the incident..."
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Upload Documents</Label>
                  <FileUpload
                    onFilesChange={setUploadedFiles}
                    maxFiles={5}
                    accept={{ "application/pdf": [".pdf"], "image/*": [".png", ".jpg", ".jpeg"] }}
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit">Submit Claim</Button>
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {userClaims.length > 0 ? (
          userClaims.map((claim, index) => {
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
                            Policy: {policy?.name || "Unknown"}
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
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Claim Amount</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          FRW {claim.amount.toLocaleString()}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Description</p>
                        <p className="text-gray-900 dark:text-white">{claim.description}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">Timeline</p>
                        <ClaimTimeline
                          steps={[
                            {
                              status: "completed",
                              title: "Claim Submitted",
                              description: "Your claim has been submitted successfully",
                              date: format(new Date(claim.submittedDate), "MMM dd, yyyy"),
                            },
                            {
                              status:
                                claim.status === "approved"
                                  ? "completed"
                                  : claim.status === "rejected"
                                  ? "error"
                                  : "current",
                              title:
                                claim.status === "approved"
                                  ? "Claim Approved"
                                  : claim.status === "rejected"
                                  ? "Claim Rejected"
                                  : "Under Review",
                              description:
                                claim.status === "approved"
                                  ? "Your claim has been approved"
                                  : claim.status === "rejected"
                                  ? "Your claim has been rejected"
                                  : "We are reviewing your claim",
                            },
                            {
                              status: claim.status === "approved" ? "current" : "pending",
                              title: "Payment Processing",
                              description: "Payment will be processed soon",
                            },
                          ]}
                        />
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                        <span>Submitted: {format(new Date(claim.submittedDate), "MMM dd, yyyy")}</span>
                        <Button variant="outline" size="sm">
                          <FileText className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <AlertCircle className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 mb-4">No claims found</p>
              <Button onClick={() => setShowForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                File Your First Claim
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

