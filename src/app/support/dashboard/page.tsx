"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  HelpCircle, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  Users, 
  TrendingUp, 
  Search,
  Filter,
  Download,
  Eye,
  MessageCircle,
  UserCheck,
  AlertCircle,
  Phone,
  Mail,
  Calendar,
  BarChart3,
  FileText,
  Settings
} from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function SupportDashboard() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");

  const stats = [
    {
      title: t("support.openTickets") || "Open Tickets",
      value: "24",
      change: "+12%",
      icon: MessageSquare,
      color: "text-primary-600",
      bgColor: "bg-primary-100 dark:bg-primary-900/30",
    },
    {
      title: t("support.resolvedToday") || "Resolved Today",
      value: "18",
      change: "+8%",
      icon: CheckCircle2,
      color: "text-accent-600",
      bgColor: "bg-accent-100 dark:bg-accent-900/30",
    },
    {
      title: t("support.pending") || "Pending",
      value: "6",
      change: "-3%",
      icon: Clock,
      color: "text-warning-600",
      bgColor: "bg-warning-100 dark:bg-warning-900/30",
    },
    {
      title: t("support.activeUsers") || "Active Users",
      value: "1,234",
      change: "+5%",
      icon: Users,
      color: "text-secondary-600",
      bgColor: "bg-secondary-100 dark:bg-secondary-900/30",
    },
  ];

  const recentTickets = [
    {
      id: "TKT-001",
      user: "Mukamana Jean",
      email: "mukamana@example.com",
      phone: "+250788123456",
      subject: "Policy renewal issue",
      description: "Unable to renew my motor insurance policy. Payment keeps failing.",
      status: "open",
      priority: "high",
      category: "Billing",
      createdAt: "2 hours ago",
      assignedTo: "Niyonsaba Esther",
      lastActivity: "1 hour ago",
    },
    {
      id: "TKT-002",
      user: "Nkurunziza James",
      email: "nkurunziza@example.com",
      phone: "+250788234567",
      subject: "Payment not processing",
      description: "MTN MoMo payment is not going through. Error message appears.",
      status: "in-progress",
      priority: "medium",
      category: "Payment",
      createdAt: "4 hours ago",
      assignedTo: "Niyonsaba Esther",
      lastActivity: "30 minutes ago",
    },
    {
      id: "TKT-003",
      user: "Uwimana Marie",
      email: "uwimana@example.com",
      phone: "+250788345678",
      subject: "Claim status inquiry",
      description: "Want to know the status of my claim submitted last week.",
      status: "resolved",
      priority: "low",
      category: "Claims",
      createdAt: "1 day ago",
      assignedTo: "Niyonsaba Esther",
      lastActivity: "2 hours ago",
    },
    {
      id: "TKT-004",
      user: "Rwanda Insurance",
      email: "contact@rwandainsurance.rw",
      phone: "+250788456789",
      subject: "Agent registration issue",
      description: "New agent registration form is not submitting properly.",
      status: "open",
      priority: "high",
      category: "Technical",
      createdAt: "3 hours ago",
      assignedTo: "Unassigned",
      lastActivity: "3 hours ago",
    },
    {
      id: "TKT-005",
      user: "Mukamana Alice",
      email: "alice@example.com",
      phone: "+250788567890",
      subject: "Password reset not working",
      description: "Password reset email is not being received.",
      status: "in-progress",
      priority: "medium",
      category: "Account",
      createdAt: "5 hours ago",
      assignedTo: "Niyonsaba Esther",
      lastActivity: "1 hour ago",
    },
  ];

  // Filter tickets
  const filteredTickets = recentTickets.filter((ticket) => {
    const matchesSearch = 
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || ticket.status === filterStatus;
    const matchesPriority = filterPriority === "all" || ticket.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Ticket statistics data for chart
  const ticketStatsData = [
    { day: "Mon", open: 12, resolved: 8 },
    { day: "Tue", open: 15, resolved: 10 },
    { day: "Wed", open: 18, resolved: 12 },
    { day: "Thu", open: 14, resolved: 15 },
    { day: "Fri", open: 20, resolved: 18 },
    { day: "Sat", open: 8, resolved: 6 },
    { day: "Sun", open: 5, resolved: 4 },
  ];

  const handleViewTicket = (ticketId: string) => {
    toast.info(`Viewing ticket ${ticketId}`, {
      description: "Ticket details view coming soon!",
    });
  };

  const handleAssignTicket = (ticketId: string) => {
    toast.success(`Ticket ${ticketId} assigned to you!`);
  };

  const handleResolveTicket = (ticketId: string) => {
    toast.success(`Ticket ${ticketId} marked as resolved!`);
  };

  const handleExportTickets = () => {
    toast.success("Exporting tickets...", {
      description: "CSV file will be downloaded shortly.",
    });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {t("support.dashboard") || "Support Dashboard"}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {t("support.manageTickets") || "Manage customer support tickets and inquiries"}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExportTickets}>
              <Download className="w-4 h-4 mr-2" />
              {t("common.export") || "Export"}
            </Button>
            <Button className="bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </CardTitle>
                  <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    <span className="text-accent-600 dark:text-accent-400">{stat.change}</span> from last week
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Ticket Statistics Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Ticket Statistics</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Weekly ticket trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ticketStatsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" className="dark:stroke-gray-700" />
                <XAxis dataKey="day" stroke="#6B7280" className="dark:stroke-gray-400" />
                <YAxis stroke="#6B7280" className="dark:stroke-gray-400" />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB' }} />
                <Line type="monotone" dataKey="open" stroke="#EF4444" strokeWidth={2} name="Open" />
                <Line type="monotone" dataKey="resolved" stroke="#10B981" strokeWidth={2} name="Resolved" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder={t("common.search") || "Search tickets..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterPriority} onValueChange={setFilterPriority}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priority</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      {/* Tickets List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-gray-900 dark:text-white">
                  {t("support.recentTickets") || "Recent Tickets"}
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  {filteredTickets.length} ticket(s) found
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredTickets.map((ticket, index) => (
                <motion.div
                  key={ticket.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="p-4 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white dark:bg-gray-900"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">{ticket.id}</h4>
                        <Badge
                          variant={
                            ticket.status === "resolved"
                              ? "success"
                              : ticket.status === "in-progress"
                              ? "warning"
                              : "default"
                          }
                        >
                          {ticket.status}
                        </Badge>
                        <Badge
                          variant={
                            ticket.priority === "high"
                              ? "destructive"
                              : ticket.priority === "medium"
                              ? "warning"
                              : "secondary"
                          }
                        >
                          {ticket.priority}
                        </Badge>
                        <Badge variant="outline">{ticket.category}</Badge>
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                        {ticket.subject}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                        {ticket.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <UserCheck className="w-3 h-3" />
                          <span>{ticket.user}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          <span>{ticket.email}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          <span>{ticket.phone}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{ticket.createdAt}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>Last: {ticket.lastActivity}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <UserCheck className="w-3 h-3" />
                          <span>Assigned: {ticket.assignedTo}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 ml-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewTicket(ticket.id)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                      {ticket.assignedTo === "Unassigned" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleAssignTicket(ticket.id)}
                        >
                          <UserCheck className="w-4 h-4 mr-2" />
                          Assign
                        </Button>
                      )}
                      {ticket.status !== "resolved" && (
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-accent-600 to-accent-500 hover:from-accent-700 hover:to-accent-600"
                          onClick={() => handleResolveTicket(ticket.id)}
                        >
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          Resolve
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Reply
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            {filteredTickets.length === 0 && (
              <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No tickets found matching your filters</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col">
                <FileText className="w-6 h-6 mb-2 text-primary-600 dark:text-primary-400" />
                <span className="text-gray-900 dark:text-white font-medium">View All Tickets</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <BarChart3 className="w-6 h-6 mb-2 text-primary-600 dark:text-primary-400" />
                <span className="text-gray-900 dark:text-white font-medium">Analytics</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Users className="w-6 h-6 mb-2 text-primary-600 dark:text-primary-400" />
                <span className="text-gray-900 dark:text-white font-medium">Team Management</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Settings className="w-6 h-6 mb-2 text-primary-600 dark:text-primary-400" />
                <span className="text-gray-900 dark:text-white font-medium">Settings</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
