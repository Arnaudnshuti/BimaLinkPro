"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/auth-store";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, TrendingUp, Award, Plus } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useRouter } from "next/navigation";

export default function AgentDashboard() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { policies, commissions, initializeMockData } = useMockDataStore();

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const agentPolicies = policies.filter((p) => p.agentId === user?.id);
  const agentCommissions = commissions.filter((c) => c.agentId === user?.id);
  const totalEarnings = agentCommissions.reduce((sum, c) => sum + c.amount, 0);
  const pendingCommissions = agentCommissions.filter((c) => c.status === "pending").length;

  // Mock sales data for chart
  const salesData = [
    { month: "Jan", sales: 5, earnings: 75000 },
    { month: "Feb", sales: 8, earnings: 120000 },
    { month: "Mar", sales: 12, earnings: 180000 },
    { month: "Apr", sales: 10, earnings: 150000 },
    { month: "May", sales: 15, earnings: 225000 },
    { month: "Jun", sales: 18, earnings: 270000 },
  ];

  const stats = [
    {
      label: "Total Earnings",
      value: `FRW ${totalEarnings.toLocaleString()}`,
      icon: DollarSign,
      color: "text-accent-500",
    },
    {
      label: "Policies Sold",
      value: agentPolicies.length,
      icon: TrendingUp,
      color: "text-primary-600",
    },
    {
      label: "Customers",
      value: new Set(agentPolicies.map((p) => p.customerId)).size,
      icon: Users,
      color: "text-secondary-500",
    },
    {
      label: "Pending Commissions",
      value: pendingCommissions,
      icon: Award,
      color: "text-warning-500",
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome, {user?.name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Your agent dashboard overview</p>
        </div>
        <Button onClick={() => router.push("/customer/browse")} className="bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600">
          <Plus className="w-4 h-4 mr-2" />
          Issue Policy
        </Button>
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

      {/* Sales Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Sales Performance</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Your sales and earnings over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" className="dark:stroke-gray-700" />
                <XAxis dataKey="month" stroke="#6B7280" className="dark:stroke-gray-400" />
                <YAxis stroke="#6B7280" className="dark:stroke-gray-400" />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB' }} />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#6366F1"
                  fillOpacity={1}
                  fill="url(#colorSales)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Policies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Policies</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Your recently issued policies</CardDescription>
          </CardHeader>
          <CardContent>
            {agentPolicies.length > 0 ? (
              <div className="space-y-4">
                {agentPolicies.slice(0, 5).map((policy) => (
                  <div
                    key={policy.id}
                    className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{policy.name}</h3>
                        <Badge variant={policy.status === "active" ? "success" : "default"}>
                          {policy.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Premium: FRW {policy.premium.toLocaleString()} • Commission: FRW{" "}
                        {(policy.premium * 0.1).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-600 dark:text-gray-400">
                No policies issued yet
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

