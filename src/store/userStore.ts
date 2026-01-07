"use client";

import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { User } from "@/types";

export type UserRole = "vendor" | "customer" | "admin" | null;

export interface UserState {
  user: User | null;
  accessToken: string | null;
  role: UserRole;

  setUser: (user: User, accessToken: string, role?: UserRole) => void;
  setUserRole: (role: UserRole) => void;
  setAccessToken: (token: string) => void;

  logout: () => void;

  hydrate: () => boolean;                // ⬅️ CHANGED (returns boolean)
  refreshAuthToken: () => Promise<string | null>;
}

// persistent storage setup
const storage = {
  getItem: (name: string) => {
    if (typeof window === "undefined") return null;
    const item = localStorage.getItem(name);
    try {
      return item ? JSON.parse(item) : null;
    } catch {
      return null; // corrupted JSON
    }
  },
  setItem: (name: string, value: any) => {
    if (typeof window !== "undefined")
      localStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: (name: string) => {
    if (typeof window !== "undefined") localStorage.removeItem(name);
  },
};

export const useUserStore = create<UserState>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        accessToken: null,
        role: null,

        setUser: (user, accessToken, role) => {
          set({
            user,
            accessToken,
            role: role || (user.user_type as UserRole),
          });
        },

        setUserRole: (role: UserRole) => {
          set({ role });
        },

        setAccessToken: (token) => {
          set({ accessToken: token });
        },

        logout: () => {
          const { removeAuthCookies } = require("@/lib/auth/cookies");
          removeAuthCookies();
          set({ user: null, accessToken: null, role: null });
        },


        // ✅ UPDATED hydrate()
        hydrate: () => {
          try {
            // If user is already in memory, we are good (prevents logout on race conditions)
            if (get().user) return true;

            const persisted = storage.getItem("hagull-user-storage");

            // Zustand persist wraps state in { state: ... }
            if (!persisted || !persisted.state || !persisted.state.user) {
              return false; // ❌ corrupted or missing data
            }

            set({
              user: persisted.state.user,
              role: persisted.state.role || null,
              accessToken: persisted.state.accessToken || null,
            });

            return true; // ✅ valid
          } catch (err) {
            return false; // ❌ JSON error or unreadable storage
          }
        },


        refreshAuthToken: async () => {
          try {
            const res = await fetch("/api/auth/refresh-token", {
              method: "POST",
              credentials: "include",
            });
            const data = await res.json();

            if (!res.ok || !data.accessToken) {
              get().logout();
              return null;
            }

            get().setAccessToken(data.accessToken);
            return data.accessToken;
          } catch {
            get().logout();
            return null;
          }
        },
      }),
      {
        name: "hagull-user-storage",
        storage,
        partialize: (state) => ({
          user: state.user,
          role: state.role,
          accessToken: state.accessToken // ✅ Persist token to prevent logout on refresh
        }),
      }

    )
  )
);
