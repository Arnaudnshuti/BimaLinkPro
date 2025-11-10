"use client";

import { useMemo } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface PasswordStrengthMeterProps {
  password: string;
}

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const strength = useMemo(() => {
    let score = 0;
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password),
    };

    if (checks.length) score++;
    if (checks.uppercase) score++;
    if (checks.lowercase) score++;
    if (checks.number) score++;
    if (checks.special) score++;

    return { score, checks };
  }, [password]);

  const getStrengthLabel = () => {
    if (strength.score === 0) return { label: "", color: "" };
    if (strength.score <= 2) return { label: "Weak", color: "text-error-500" };
    if (strength.score <= 3) return { label: "Fair", color: "text-warning-500" };
    if (strength.score <= 4) return { label: "Good", color: "text-primary-500" };
    return { label: "Strong", color: "text-accent-500" };
  };

  const strengthInfo = getStrengthLabel();

  if (!password) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">Password Strength</span>
        {strengthInfo.label && (
          <span className={cn("font-medium", strengthInfo.color)}>{strengthInfo.label}</span>
        )}
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full transition-all duration-300",
            strength.score <= 2 && "bg-error-500",
            strength.score === 3 && "bg-warning-500",
            strength.score === 4 && "bg-primary-500",
            strength.score === 5 && "bg-accent-500"
          )}
          style={{ width: `${(strength.score / 5) * 100}%` }}
        />
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className={cn("flex items-center gap-1", strength.checks.length ? "text-accent-500" : "text-gray-400")}>
          {strength.checks.length ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
          <span>8+ characters</span>
        </div>
        <div className={cn("flex items-center gap-1", strength.checks.uppercase ? "text-accent-500" : "text-gray-400")}>
          {strength.checks.uppercase ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
          <span>Uppercase</span>
        </div>
        <div className={cn("flex items-center gap-1", strength.checks.lowercase ? "text-accent-500" : "text-gray-500")}>
          {strength.checks.lowercase ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
          <span>Lowercase</span>
        </div>
        <div className={cn("flex items-center gap-1", strength.checks.number ? "text-accent-500" : "text-gray-400")}>
          {strength.checks.number ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
          <span>Number</span>
        </div>
        <div className={cn("flex items-center gap-1", strength.checks.special ? "text-accent-500" : "text-gray-400")}>
          {strength.checks.special ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
          <span>Special char</span>
        </div>
      </div>
    </div>
  );
}

