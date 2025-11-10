"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AlertCircle } from "lucide-react";

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function FormField({ label, error, required, children, className }: FormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
        {required && <span className="text-error-500 ml-1">*</span>}
      </label>
      {children}
      {error && (
        <div className="flex items-center gap-1 text-sm text-error-500">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

interface ValidationMessageProps {
  message: string;
  type?: "error" | "warning" | "info";
}

export function ValidationMessage({ message, type = "error" }: ValidationMessageProps) {
  const colors = {
    error: "text-error-500 bg-error-50 dark:bg-error-950/30 border-error-200 dark:border-error-800",
    warning: "text-warning-500 bg-warning-50 dark:bg-warning-950/30 border-warning-200 dark:border-warning-800",
    info: "text-primary-500 bg-primary-50 dark:bg-primary-950/30 border-primary-200 dark:border-primary-800",
  };

  return (
    <div className={cn("flex items-center gap-2 p-2 rounded-md border text-sm", colors[type])}>
      <AlertCircle className="w-4 h-4" />
      <span>{message}</span>
    </div>
  );
}

