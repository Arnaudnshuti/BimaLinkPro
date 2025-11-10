"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Users, TrendingUp, Star, CheckCircle2 } from "lucide-react";

export default function LandingPage() {
  const { t } = useTranslation();
  const stats = [
    { label: "Policies Issued", value: "10,000+", icon: Shield },
    { label: "Active Agents", value: "500+", icon: Users },
    { label: "Customer Rating", value: "4.9★", icon: Star },
  ];

  const trustBadges = [
    { name: "BNR Compliant", icon: CheckCircle2 },
    { name: "MTN MoMo", icon: CheckCircle2 },
    { name: "Airtel Money", icon: CheckCircle2 },
  ];

  const roles = [
    {
      title: "Customer",
      description: "Browse and purchase insurance policies",
      href: "/auth/register/customer",
      gradient: "from-primary-500 to-secondary-500",
    },
    {
      title: "Agent",
      description: "Manage customers and earn commissions",
      href: "/auth/register/agent",
      gradient: "from-accent-500 to-primary-500",
    },
    {
      title: "Insurer",
      description: "Manage products and claims",
      href: "/auth/register/insurer",
      gradient: "from-secondary-500 to-accent-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-primary-50/40 to-secondary-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              Digital Insurance for Rwanda
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              Simple. Fast. Trusted.
            </p>
            <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
              Rwanda&apos;s next-generation Insurance Distribution & Agent
              Management Platform
            </p>
          <Link href="/auth/register">
            <Button size="lg" className="text-lg px-8 py-6">
              {t("landing.getStarted")}
            </Button>
          </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon className="w-12 h-12 mx-auto mb-4 text-primary-600" />
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selector Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Choose Your Path
            </h2>
            <p className="text-xl text-gray-600">
              Get started with the right account type
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {roles.map((role, index) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="h-full"
              >
                <Link href={role.href}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-primary-500">
                    <CardContent className="p-8">
                      <div
                        className={`w-16 h-16 rounded-lg bg-gradient-to-br ${role.gradient} mb-6 flex items-center justify-center text-white text-2xl font-bold`}
                      >
                        {role.title[0]}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {role.title}
                      </h3>
                      <p className="text-gray-600">{role.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Trusted & Compliant
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {trustBadges.map((badge) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-2 text-gray-700"
              >
                <badge.icon className="w-5 h-5 text-accent-500" />
                <span className="font-medium">{badge.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 BimaLink. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
