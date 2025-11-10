"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, FileText, TrendingUp, Clock } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function InsurerDashboard() {
  const { policies, claims, initializeMockData } = useMockDataStore();

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const totalPolicies = policies.length;
  const activePolicies = policies.filter((p) => p.status === "active").length;
  const pendingClaims = claims.filter((c) => c.status === "pending").length;
  const totalRevenue = policies.reduce((sum, p) => sum + p.premium, 0);

  // Mock claims data
  const claimsData = [
    { month: "Jan", claims: 12, approved: 10 },
    { month: "Feb", claims: 15, approved: 13 },
    { month: "Mar", claims: 18, approved: 16 },
    { month: "Apr", claims: 14, approved: 12 },
    { month: "May", claims: 20, approved: 18 },
    { month: "Jun", claims: 22, approved: 20 },
  ];

  const stats = [
    {
      label: "Total Revenue",
      value: `FRW ${(totalRevenue / 1000000).toFixed(1)}M`,
      icon: DollarSign,
      color: "text-accent-500",
    },
    {
      label: "Active Policies",
      value: activePolicies,
      icon: FileText,
      color: "text-primary-600",
    },
    {
      label: "Pending Claims",
      value: pendingClaims,
      icon: Clock,
      color: "text-warning-500",
    },
    {
      label: "Total Policies",
      value: totalPolicies,
      icon: TrendingUp,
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
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Insurer Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your insurance operations</p>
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

      {/* Claims Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Claims Overview</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Monthly claims and approvals</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={claimsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" className="dark:stroke-gray-700" />
                <XAxis dataKey="month" stroke="#6B7280" className="dark:stroke-gray-400" />
                <YAxis stroke="#6B7280" className="dark:stroke-gray-400" />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB' }} />
                <Line type="monotone" dataKey="claims" stroke="#EF4444" strokeWidth={2} />
                <Line type="monotone" dataKey="approved" stroke="#10B981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

