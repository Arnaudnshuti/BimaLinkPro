"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/auth-store";
import { useThemeStore } from "@/store/theme-store";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LogOut, User, Moon, Sun, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { NotificationCenter } from "@/components/notifications/notification-center";
import { ProfileDropdown } from "@/components/layout/profile-dropdown";

const languages = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "rw", name: "Kinyarwanda" },
  { code: "sw", name: "Kiswahili" },
];

export function Header() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();
  const { theme, toggleTheme } = useThemeStore();
  const { i18n, t } = useTranslation();

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const handleLogout = () => {
    logout();
    toast.success(t("common.logout") || "Logged out successfully");
    router.push("/auth/login");
  };

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    toast.success(`Language changed to ${languages.find((l) => l.code === lang)?.name}`);
  };

  return (
    <header className="h-16 border-b border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">BimaLink</h1>
      </div>
      <div className="flex items-center gap-4">
        {/* Notification Center */}
        <NotificationCenter />

        {/* Language Switcher */}
        <Select value={i18n.language} onValueChange={handleLanguageChange}>
          <SelectTrigger className="w-[140px]">
            <Globe className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {languages.map((lang) => (
              <SelectItem key={lang.code} value={lang.code}>
                {lang.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Dark Mode Toggle */}
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
          <Moon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        </div>

        <ProfileDropdown />
      </div>
    </header>
  );
}
