"use client";

// React & Next.js
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Third-party libraries
import { motion } from "framer-motion";
import { toast } from "sonner";

// Internal components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PasswordStrengthMeter } from "@/components/password-strength-meter";
import { SocialLoginButtons } from "@/components/auth/social-login-buttons";

// Internal utilities
import { useAuthStore } from "@/store/auth-store";
import { ROLES } from "@/lib/constants";
import { registerSchema, type RegisterFormData } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/forms/form-validation";
import { z } from "zod";
import { cn } from "@/lib/utils";

// Icons
import { User, Mail, Lock, Phone } from "lucide-react";

export default function CustomerRegisterPage() {
  const router = useRouter();
  const register = useAuthStore((state) => state.register);
  const [loading, setLoading] = useState(false);

  const customerRegisterSchema = registerSchema.merge(
    z.object({
      phone: z.string().optional(),
    })
  );

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterFormData & { phone?: string }>({
    resolver: zodResolver(customerRegisterSchema),
    mode: "onBlur",
  });

  const password = watch("password");

  const onSubmit = async (data: RegisterFormData & { phone?: string }) => {
    setLoading(true);

    try {
      const result = await register({
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        role: ROLES.CUSTOMER,
      });
      
      if (result.success && result.user) {
        toast.success("Account created!", {
          description: "Redirecting to verification...",
        });
        router.push("/auth/verify-email");
      }
    } catch (error) {
      toast.error("Registration failed", {
        description: "An error occurred. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <Card className="shadow-xl border-0 bg-gray-50 dark:bg-gray-900">
        <CardHeader className="space-y-1 pb-6">
          <CardTitle className="text-3xl font-bold text-center text-gray-900 dark:text-white">
            Create Customer Account
          </CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-400">
            Sign up to browse and purchase insurance policies
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              label="Amazina Yuzuye"
              error={errors.name?.message}
              required
            >
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Mukamana Jean"
                  {...registerField("name")}
                  className={cn("pl-10 h-10", errors.name && "border-error-500 focus-visible:ring-error-500")}
                />
              </div>
            </FormField>
            <FormField
              label="Imeyili"
              error={errors.email?.message}
              required
            >
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <Input
                  id="email"
                  type="email"
                  placeholder="mukamana@example.com"
                  {...registerField("email")}
                  className={cn("pl-10 h-10", errors.email && "border-error-500 focus-visible:ring-error-500")}
                />
              </div>
            </FormField>
            <FormField
              label="Numero ya Telefoni"
              error={errors.phone?.message}
            >
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+250 788 123 456"
                  {...registerField("phone")}
                  className={cn("pl-10 h-10", errors.phone && "border-error-500 focus-visible:ring-error-500")}
                />
              </div>
            </FormField>
            <FormField
              label="Ijambobanga"
              error={errors.password?.message}
              required
            >
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  {...registerField("password")}
                  className={cn("pl-10 h-10", errors.password && "border-error-500 focus-visible:ring-error-500")}
                />
              </div>
              {password && <PasswordStrengthMeter password={password} />}
            </FormField>
            <Button 
              type="submit" 
              className="w-full h-10 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-medium shadow-md hover:shadow-lg transition-all duration-200" 
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200 dark:border-gray-700" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white dark:bg-gray-900 px-2 text-gray-500">Or continue with</span>
              </div>
            </div>
            <SocialLoginButtons />
          </form>
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">Already have an account? </span>
            <Link href="/auth/login" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

