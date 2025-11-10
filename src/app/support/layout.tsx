"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { ROLES } from "@/lib/constants";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { LayoutDashboard, HelpCircle, MessageSquare, Users } from "lucide-react";

const sidebarItems = [
  { title: "Dashboard", href: "/support/dashboard", icon: LayoutDashboard },
  { title: "Tickets", href: "/support/tickets", icon: MessageSquare },
  { title: "Users", href: "/support/users", icon: Users },
  { title: "Help Center", href: "/support/help", icon: HelpCircle },
];

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== ROLES.SUPPORT) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || user?.role !== ROLES.SUPPORT) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <div className="flex">
        <Sidebar items={sidebarItems} />
        <main className="flex-1 p-6 pb-20 md:pb-6">{children}</main>
      </div>
      <MobileNav items={sidebarItems} />
    </div>
  );
}

