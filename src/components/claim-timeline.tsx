"use client";

import { CheckCircle2, Clock, XCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface TimelineStep {
  status: "completed" | "current" | "pending" | "error";
  title: string;
  description: string;
  date?: string;
}

interface ClaimTimelineProps {
  steps: TimelineStep[];
}

export function ClaimTimeline({ steps }: ClaimTimelineProps) {
  const getStepIcon = (status: TimelineStep["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-accent-500" />;
      case "current":
        return <Clock className="w-5 h-5 text-primary-600" />;
      case "error":
        return <XCircle className="w-5 h-5 text-error-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="relative">
      {steps.map((step, index) => (
        <div key={index} className="relative flex gap-4 pb-8 last:pb-0">
          {/* Timeline Line */}
          {index < steps.length - 1 && (
            <div
              className={cn(
                "absolute left-[11px] top-8 w-0.5 h-full",
                step.status === "completed" ? "bg-accent-500" : "bg-gray-200 dark:bg-gray-700"
              )}
            />
          )}

          {/* Icon */}
          <div
            className={cn(
              "relative z-10 flex items-center justify-center w-6 h-6 rounded-full",
              step.status === "completed" && "bg-accent-100 dark:bg-accent-900/30",
              step.status === "current" && "bg-primary-100 dark:bg-primary-900/30",
              step.status === "error" && "bg-error-100 dark:bg-error-900/30",
              step.status === "pending" && "bg-gray-100 dark:bg-gray-800"
            )}
          >
            {getStepIcon(step.status)}
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex-1"
          >
            <div
              className={cn(
                "font-semibold mb-1",
                step.status === "completed" && "text-gray-900 dark:text-white",
                step.status === "current" && "text-primary-600 dark:text-primary-400",
                step.status === "error" && "text-error-600 dark:text-error-400",
                step.status === "pending" && "text-gray-500 dark:text-gray-400"
              )}
            >
              {step.title}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{step.description}</p>
            {step.date && (
              <p className="text-xs text-gray-500 dark:text-gray-500">{step.date}</p>
            )}
          </motion.div>
        </div>
      ))}
    </div>
  );
}

