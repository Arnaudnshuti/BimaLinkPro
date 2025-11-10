"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

interface PolicyFeature {
  name: string;
  policies: {
    [key: string]: boolean | string | number;
  };
}

interface PolicyComparisonProps {
  policies: Array<{
    id: string;
    name: string;
    premium: number;
    coverage: number;
    insurer: string;
  }>;
  features: PolicyFeature[];
}

export function PolicyComparison({ policies, features }: PolicyComparisonProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Compare Policies</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4 font-semibold text-gray-900 dark:text-white">Feature</th>
                {policies.map((policy, index) => (
                  <th key={policy.id} className="text-center p-4 min-w-[200px]">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="font-semibold text-gray-900 dark:text-white">{policy.name}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        FRW {policy.premium.toLocaleString()}/year
                      </div>
                      <Badge variant="secondary" className="mt-2">
                        {policy.insurer}
                      </Badge>
                    </motion.div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="p-4 font-medium text-gray-900 dark:text-white">{feature.name}</td>
                  {policies.map((policy) => {
                    const value = feature.policies[policy.id];
                    return (
                      <td key={policy.id} className="p-4 text-center">
                        {typeof value === "boolean" ? (
                          value ? (
                            <Check className="w-5 h-5 text-accent-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-900 dark:text-white">{String(value)}</span>
                        )}
                      </td>
                    );
                  })}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

