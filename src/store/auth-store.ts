import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ROLES, type Role } from "@/lib/constants";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatar?: string;
  phone?: string;
  verified: boolean;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; user?: User }>;
  logout: () => void;
  register: (data: RegisterData) => Promise<{ success: boolean; user?: User }>;
  setUser: (user: User) => void;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: Role;
  phone?: string;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        // Mock login - in real app, this would call an API
        const mockUsers: User[] = [
          {
            id: "1",
            email: "customer@bimalink.rw",
            name: "Mukamana Jean",
            role: ROLES.CUSTOMER,
            verified: true,
            phone: "+250788123456",
          },
          {
            id: "2",
            email: "agent@bimalink.rw",
            name: "Nkurunziza James",
            role: ROLES.AGENT,
            verified: true,
            phone: "+250788234567",
          },
          {
            id: "3",
            email: "admin@bimalink.rw",
            name: "Uwimana Marie",
            role: ROLES.SUPERADMIN,
            verified: true,
            phone: "+250788345678",
          },
          {
            id: "4",
            email: "insurer@bimalink.rw",
            name: "Rwanda Insurance",
            role: ROLES.INSURER,
            verified: true,
            phone: "+250788456789",
          },
          {
            id: "5",
            email: "support@bimalink.rw",
            name: "Niyonsaba Esther",
            role: ROLES.SUPPORT,
            verified: true,
            phone: "+250788567890",
          },
        ];

        const user = mockUsers.find((u) => u.email === email);
        if (user && password === "password") {
          set({ user, isAuthenticated: true });
          return { success: true, user };
        }
        return { success: false };
      },
      register: async (data: RegisterData) => {
        // Mock registration
        const newUser: User = {
          id: Date.now().toString(),
          email: data.email,
          name: data.name,
          role: data.role,
          phone: data.phone,
          verified: false,
        };
        set({ user: newUser, isAuthenticated: true });
        return { success: true, user: newUser };
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      setUser: (user: User) => {
        set({ user, isAuthenticated: true });
      },
    }),
    {
      name: "bimalink-auth",
    }
  )
);

