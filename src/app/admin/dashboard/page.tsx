"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, TrendingUp, FileText, CheckCircle, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminDashboard() {
  const { policies, claims, initializeMockData } = useMockDataStore();

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const totalRevenue = policies.reduce((sum, p) => sum + p.premium, 0);
  const activePolicies = policies.filter((p) => p.status === "active").length;
  const pendingClaims = claims.filter((c) => c.status === "pending").length;
  const totalAgents = new Set(policies.map((p) => p.agentId).filter(Boolean)).size;

  // Mock revenue data
  const revenueData = [
    { month: "Jan", revenue: 2500000 },
    { month: "Feb", revenue: 3200000 },
    { month: "Mar", revenue: 4100000 },
    { month: "Apr", revenue: 3800000 },
    { month: "May", revenue: 4500000 },
    { month: "Jun", revenue: 5200000 },
    { month: "Jul", revenue: 4800000 },
    { month: "Aug", revenue: 5500000 },
    { month: "Sep", revenue: 6000000 },
    { month: "Oct", revenue: 5800000 },
    { month: "Nov", revenue: 6200000 },
    { month: "Dec", revenue: 6500000 },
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
      label: "Total Agents",
      value: totalAgents,
      icon: Users,
      color: "text-secondary-500",
    },
    {
      label: "Pending Claims",
      value: pendingClaims,
      icon: Clock,
      color: "text-warning-500",
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Platform overview and analytics</p>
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

      {/* Revenue Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Revenue Overview</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Monthly revenue for the past 12 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" className="dark:stroke-gray-700" />
                <XAxis dataKey="month" stroke="#6B7280" className="dark:stroke-gray-400" />
                <YAxis stroke="#6B7280" className="dark:stroke-gray-400" />
                <Tooltip 
                  formatter={(value: number) => `FRW ${(value / 1000000).toFixed(1)}M`}
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB' }}
                />
                <Bar dataKey="revenue" fill="#6366F1" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Activity</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Latest platform activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "New policy issued", user: "Nkurunziza James", time: "2 hours ago", status: "success" },
                { action: "Claim submitted", user: "Mukamana Jean", time: "4 hours ago", status: "pending" },
                { action: "Agent registered", user: "Uwimana John", time: "1 day ago", status: "pending" },
                { action: "Policy renewed", user: "Mukamana Alice", time: "2 days ago", status: "success" },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {activity.status === "success" ? (
                      <CheckCircle className="w-5 h-5 text-accent-500" />
                    ) : (
                      <Clock className="w-5 h-5 text-warning-500" />
                    )}
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{activity.action}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {activity.user} • {activity.time}
                      </p>
                    </div>
                  </div>
                  <Badge variant={activity.status === "success" ? "success" : "warning"}>
                    {activity.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

