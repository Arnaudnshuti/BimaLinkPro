"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/auth-store";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, CheckCircle, Clock } from "lucide-react";
import { format } from "date-fns";

export default function CommissionsPage() {
  const user = useAuthStore((state) => state.user);
  const { commissions, policies, initializeMockData } = useMockDataStore();

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const agentCommissions = commissions.filter((c) => c.agentId === user?.id);
  const totalEarnings = agentCommissions.reduce((sum, c) => sum + c.amount, 0);
  const paidCommissions = agentCommissions.filter((c) => c.status === "paid");
  const pendingCommissions = agentCommissions.filter((c) => c.status === "pending");
  const paidTotal = paidCommissions.reduce((sum, c) => sum + c.amount, 0);
  const pendingTotal = pendingCommissions.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Commissions</h1>
        <p className="text-gray-600">Track your earnings and commissions</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Earnings</p>
                  <p className="text-2xl font-bold text-gray-900">
                    FRW {totalEarnings.toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-accent-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Paid</p>
                  <p className="text-2xl font-bold text-gray-900">
                    FRW {paidTotal.toLocaleString()}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-accent-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">
                    FRW {pendingTotal.toLocaleString()}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-warning-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Commissions List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Commission History</CardTitle>
            <CardDescription>All your commission records</CardDescription>
          </CardHeader>
          <CardContent>
            {agentCommissions.length > 0 ? (
              <div className="space-y-4">
                {agentCommissions.map((commission) => {
                  const policy = policies.find((p) => p.id === commission.policyId);
                  return (
                    <div
                      key={commission.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-gray-900">
                            {policy?.name || "Policy"}
                          </h3>
                          <Badge variant={commission.status === "paid" ? "success" : "warning"}>
                            {commission.status}
                          </Badge>
                        </div>
                        <div className="text-sm text-gray-600">
                          {commission.percentage}% commission • {format(new Date(commission.date), "MMM dd, yyyy")}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          FRW {commission.amount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-600">
                No commissions yet
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

