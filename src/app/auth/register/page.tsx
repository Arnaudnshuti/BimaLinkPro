"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Briefcase, Building2 } from "lucide-react";

export default function RegisterPage() {
  const roles = [
    {
      title: "Customer",
      description: "Browse and purchase insurance policies",
      href: "/auth/register/customer",
      icon: User,
      gradient: "from-primary-500 to-secondary-500",
    },
    {
      title: "Agent",
      description: "Manage customers and earn commissions",
      href: "/auth/register/agent",
      icon: Briefcase,
      gradient: "from-accent-500 to-primary-500",
    },
    {
      title: "Insurer",
      description: "Manage products and claims",
      href: "/auth/register/insurer",
      icon: Building2,
      gradient: "from-secondary-500 to-accent-500",
    },
  ];

  return (
    <div className="w-full max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Create Your Account
        </h1>
        <p className="text-gray-600">Choose your account type to get started</p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map((role, index) => (
          <motion.div
            key={role.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <Link href={role.href}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-primary-500">
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${role.gradient} mx-auto mb-6 flex items-center justify-center text-white`}
                  >
                    <role.icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {role.title}
                  </h3>
                  <p className="text-gray-600 mb-6">{role.description}</p>
                  <Button variant="outline" className="w-full">
                    Sign Up as {role.title}
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <span className="text-gray-600">Already have an account? </span>
        <Link href="/auth/login" className="text-primary-600 hover:underline font-medium">
          Sign in
        </Link>
      </div>
    </div>
  );
}

