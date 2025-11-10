"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/auth-store";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, FileText, DollarSign, Calendar, TrendingUp, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";

export default function CustomerDashboard() {
  const user = useAuthStore((state) => state.user);
  const { policies, claims, initializeMockData } = useMockDataStore();

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const activePolicies = policies.filter((p) => p.status === "active" && p.customerId === user?.id);
  const pendingClaims = claims.filter((c) => c.status === "pending");
  const totalCoverage = activePolicies.reduce((sum, p) => sum + p.coverage, 0);
  const nextPayment = activePolicies.length > 0 ? activePolicies[0].endDate : null;

  const stats = [
    {
      label: "Active Policies",
      value: activePolicies.length,
      icon: Shield,
      color: "text-primary-600",
    },
    {
      label: "Total Coverage",
      value: `FRW ${(totalCoverage / 1000000).toFixed(1)}M`,
      icon: TrendingUp,
      color: "text-accent-500",
    },
    {
      label: "Pending Claims",
      value: pendingClaims.length,
      icon: FileText,
      color: "text-warning-500",
    },
    {
      label: "Next Payment",
      value: nextPayment ? format(new Date(nextPayment), "MMM dd") : "N/A",
      icon: Calendar,
      color: "text-secondary-500",
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Here&apos;s an overview of your insurance</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Active Policies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-gray-900 dark:text-white">Active Policies</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">Your current insurance policies</CardDescription>
              </div>
              <Link href="/customer/browse">
                <Button className="bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600">
                  Buy New Policy
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {activePolicies.length > 0 ? (
              <div className="space-y-4">
                {activePolicies.map((policy) => (
                  <div
                    key={policy.id}
                    className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white dark:bg-gray-900"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{policy.name}</h3>
                        <Badge variant={policy.status === "active" ? "success" : "default"}>
                          {policy.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>Insurer: {policy.insurer}</span>
                        <span>•</span>
                        <span>Coverage: FRW {policy.coverage.toLocaleString()}</span>
                        <span>•</span>
                        <span>Premium: FRW {policy.premium.toLocaleString()}/year</span>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        Valid until {format(new Date(policy.endDate), "MMM dd, yyyy")}
                      </div>
                    </div>
                    <Link href={`/customer/policies/${policy.id}`}>
                      <Button variant="outline" size="sm" className="border-gray-200 dark:border-gray-700">
                        View Details
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Shield className="w-12 h-12 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">No active policies yet</p>
                <Link href="/customer/browse">
                  <Button className="bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600">
                    Browse Products
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/customer/browse">
                <Button variant="outline" className="w-full h-20 flex-col border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all">
                  <ShoppingBag className="w-6 h-6 mb-2 text-primary-600 dark:text-primary-400" />
                  <span className="text-gray-900 dark:text-white font-medium">Buy Policy</span>
                </Button>
              </Link>
              <Link href="/customer/claims">
                <Button variant="outline" className="w-full h-20 flex-col border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all">
                  <FileText className="w-6 h-6 mb-2 text-primary-600 dark:text-primary-400" />
                  <span className="text-gray-900 dark:text-white font-medium">File Claim</span>
                </Button>
              </Link>
              <Link href="/customer/policies">
                <Button variant="outline" className="w-full h-20 flex-col border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all">
                  <Shield className="w-6 h-6 mb-2 text-primary-600 dark:text-primary-400" />
                  <span className="text-gray-900 dark:text-white font-medium">View Policies</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

