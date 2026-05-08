"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "../store/authStore";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { token } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const publicRoutes = ["/login"];

    if (
      !token &&
      !publicRoutes.includes(pathname)
    ) {
      router.push("/login");
    }
  }, [token, pathname, router]);

  return <>{children}</>;
}