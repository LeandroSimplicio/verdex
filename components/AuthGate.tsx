"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

const publicPaths = ["/", "/sign-in", "/sign-up", "/auth"];

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    const isPublic = publicPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));

    if (!isPublic && !user) {
      router.replace("/sign-up");
    }
  }, [user, loading, pathname, router]);

  if (loading) {
    return (
      <div className="relative min-h-screen bg-[#030207] text-[#f8f7fa] font-sans flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}
