"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/auth-store";
import { useMockDataStore } from "@/store/mock-data-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, User, Mail, Phone, Shield } from "lucide-react";
import { DataTable, type Column } from "@/components/data-table";

export default function CustomersPage() {
  const user = useAuthStore((state) => state.user);
  const { policies, initializeMockData } = useMockDataStore();
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  const agentPolicies = policies.filter((p) => p.agentId === user?.id);
  const customerIds = new Set(agentPolicies.map((p) => p.customerId));
  
  // Mock customer data
  const customers = Array.from(customerIds).map((id) => {
    const customerPolicies = agentPolicies.filter((p) => p.customerId === id);
    return {
      id,
      name: `Customer ${id}`,
      email: `customer${id}@example.com`,
      phone: `+250 788 ${id}${id}${id} ${id}${id}${id}`,
      policiesCount: customerPolicies.length,
      totalPremium: customerPolicies.reduce((sum, p) => sum + p.premium, 0),
    };
  });

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Customers</h1>
        <p className="text-gray-600">Manage your customer relationships</p>
      </motion.div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search customers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Desktop: Cards, Mobile: Table */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer, index) => (
          <motion.div
            key={customer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <User className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{customer.name}</CardTitle>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Customer ID: {customer.id}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4" />
                  {customer.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4" />
                  {customer.phone}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-800">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{customer.policiesCount} Policies</span>
                  </div>
                  <Badge variant="secondary">
                    FRW {customer.totalPremium.toLocaleString()}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Mobile: Data Table */}
      <div className="md:hidden">
        <DataTable
          data={filteredCustomers}
          columns={[
            {
              key: "name",
              header: "Name",
              sortable: true,
            },
            {
              key: "email",
              header: "Email",
              sortable: true,
            },
            {
              key: "policiesCount",
              header: "Policies",
              sortable: true,
            },
            {
              key: "totalPremium",
              header: "Total Premium",
              sortable: true,
              render: (value) => `FRW ${Number(value).toLocaleString()}`,
            },
          ]}
        />
      </div>

      {filteredCustomers.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <User className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No customers found</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

