"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, User, Mail, Phone, CheckCircle, XCircle } from "lucide-react";
import { DataTable, type Column } from "@/components/data-table";
import { toast } from "sonner";

export default function AgentsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock agents data
  const agents = [
    {
      id: "1",
      name: "Jane Agent",
      email: "agent@bimalink.rw",
      phone: "+250 788 123 456",
      status: "active",
      policiesSold: 45,
      totalEarnings: 675000,
    },
    {
      id: "2",
      name: "John Smith",
      email: "john@bimalink.rw",
      phone: "+250 788 234 567",
      status: "active",
      policiesSold: 32,
      totalEarnings: 480000,
    },
    {
      id: "3",
      name: "Mary Johnson",
      email: "mary@bimalink.rw",
      phone: "+250 788 345 678",
      status: "pending",
      policiesSold: 0,
      totalEarnings: 0,
    },
  ];

  const filteredAgents = agents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Agents</h1>
        <p className="text-gray-600">View and manage all registered agents</p>
      </motion.div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search agents..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Desktop: Cards */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-6">
        {filteredAgents.map((agent, index) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{agent.name}</CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Agent ID: {agent.id}</p>
                    </div>
                  </div>
                  <Badge variant={agent.status === "active" ? "success" : "warning"}>
                    {agent.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4" />
                  {agent.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4" />
                  {agent.phone}
                </div>
                <div className="pt-3 border-t border-gray-200 dark:border-gray-800 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Policies Sold:</span>
                    <span className="font-semibold">{agent.policiesSold}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Total Earnings:</span>
                    <span className="font-semibold">
                      FRW {agent.totalEarnings.toLocaleString()}
                    </span>
                  </div>
                </div>
                {agent.status === "pending" && (
                  <div className="flex gap-2 pt-2">
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => {
                        toast.success(`Agent ${agent.name} approved successfully!`);
                      }}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive" 
                      className="flex-1"
                      onClick={() => {
                        if (confirm(`Are you sure you want to reject ${agent.name}?`)) {
                          toast.success(`Agent ${agent.name} rejected.`);
                        }
                      }}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Mobile/Tablet: Data Table */}
      <div className="lg:hidden">
        <DataTable
          data={filteredAgents}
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
              key: "status",
              header: "Status",
              sortable: true,
              render: (value) => (
                <Badge variant={value === "active" ? "success" : "warning"}>{String(value)}</Badge>
              ),
            },
            {
              key: "policiesSold",
              header: "Policies",
              sortable: true,
            },
            {
              key: "totalEarnings",
              header: "Earnings",
              sortable: true,
              render: (value) => `FRW ${Number(value).toLocaleString()}`,
            },
          ]}
        />
      </div>
    </div>
  );
}

