"use client";
import { Toaster, toast } from "sonner";
import { useEffect } from "react";
import { useTheme } from "next-themes";
export default function CopyNotice({ count, message }: { count: number; message: string }) {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    toast.success(message, { id: "email" });
  }, [count, message]);
  return <Toaster position="bottom-center" theme={resolvedTheme === "dark" ? "dark" : "light"} />;
}
