"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthStore } from "@/store/auth-store";
import { toast } from "sonner";
import { Mail, CheckCircle2 } from "lucide-react";

export default function VerifyEmailPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleOtpChange = (index: number, value: string) => {
    // Only allow numbers
    const numericValue = value.replace(/\D/g, "");
    if (numericValue.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = numericValue;
    setOtp(newOtp);

    // Auto-focus next input when digit is entered
    if (numericValue && index < 5) {
      setTimeout(() => {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }, 0);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    const otpCode = otp.join("");
    if (otpCode.length === 6) {
      // Mock verification - in real app, verify with backend
      if (user) {
        setUser({ ...user, verified: true });
        toast.success("Email verified!", {
          description: "Your account has been verified",
        });
        
        const roleRoutes: Record<string, string> = {
          customer: "/customer/dashboard",
          agent: "/agent/dashboard",
          superadmin: "/admin/dashboard",
          insurer: "/insurer/dashboard",
        };
        
        router.push(roleRoutes[user.role] || "/customer/dashboard");
      }
    } else {
      toast.error("Please enter the complete OTP code");
    }
  };

  const handleResend = () => {
    setTimer(60);
    setCanResend(false);
    toast.info("OTP code resent to your email");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <Card className="shadow-xl border-0 bg-gray-50 dark:bg-gray-900">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-primary-600" />
          </div>
          <CardTitle className="text-3xl font-bold">Verify Your Email</CardTitle>
          <CardDescription>
            We&apos;ve sent a 6-digit code to {user?.email || "your email"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-2 justify-center">
            {otp.map((digit, index) => (
              <Input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                placeholder="0"
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-14 text-center text-2xl font-bold placeholder:text-gray-500 dark:placeholder:text-gray-400 placeholder:opacity-90"
              />
            ))}
          </div>
          <Button onClick={handleVerify} className="w-full" size="lg">
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Verify Email
          </Button>
          <div className="text-center text-sm text-gray-600">
            Didn&apos;t receive the code?{" "}
            {canResend ? (
              <button
                onClick={handleResend}
                className="text-primary-600 hover:underline font-medium"
              >
                Resend
              </button>
            ) : (
              <span>Resend in {timer}s</span>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

