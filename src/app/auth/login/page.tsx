"use client";

// React & Next.js
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Third-party libraries
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// Internal components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SocialLoginButtons } from "@/components/auth/social-login-buttons";

// Internal utilities
import { useAuthStore } from "@/store/auth-store";
import { loginSchema, type LoginFormData } from "@/lib/validation";
import { FormField } from "@/components/forms/form-validation";
import { cn } from "@/lib/utils";

// Icons
import { Mail, Lock, LogIn } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);

    try {
      const result = await login(data.email, data.password);
      if (result.success && result.user) {
        toast.success("Welcome back!", {
          description: `Logged in as ${result.user.name}`,
        });
        
        // Redirect based on role
        const roleRoutes: Record<string, string> = {
          customer: "/customer/dashboard",
          agent: "/agent/dashboard",
          superadmin: "/admin/dashboard",
          insurer: "/insurer/dashboard",
          support: "/support/dashboard",
        };
        
        router.push(roleRoutes[result.user.role] || "/customer/dashboard");
      } else {
        toast.error("Invalid credentials", {
          description: "Please check your email and password",
        });
      }
    } catch (error) {
      toast.error("Login failed", {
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
            Welcome Back
          </CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-400">
            Sign in to your BimaLink account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              label="Email Address"
              error={errors.email?.message}
              required
            >
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <Input
                  id="email"
                  type="email"
                  placeholder="mukamana@example.com"
                  {...register("email")}
                  className={cn("pl-10 h-10", errors.email && "border-error-500 focus-visible:ring-error-500")}
                />
              </div>
            </FormField>
            <FormField
              label="Password"
              error={errors.password?.message}
              required
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex-1" />
                <Link
                  href="/auth/forgot-password"
                  className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  {...register("password")}
                  className={cn("pl-10 h-10", errors.password && "border-error-500 focus-visible:ring-error-500")}
                />
              </div>
            </FormField>
            <Button 
              type="submit" 
              className="w-full h-10 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-medium shadow-md hover:shadow-lg transition-all duration-200" 
              disabled={loading}
            >
              <LogIn className="mr-2 h-4 w-4" />
              {loading ? "Signing in..." : "Sign In"}
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200 dark:border-gray-700" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-gray-50 dark:bg-gray-900 px-2 text-gray-500 dark:text-gray-400">Or continue with</span>
              </div>
            </div>
            <SocialLoginButtons />
          </form>
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">Don&apos;t have an account? </span>
            <Link href="/auth/register" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

