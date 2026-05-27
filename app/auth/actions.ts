"use server";

import { createInsForgeServerClient } from "@/lib/insforge-server";

export async function resendCode(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { success: false, error: "Email is required." };

  const insforge = createInsForgeServerClient();
  const { error } = await insforge.auth.resendVerificationEmail({
    email,
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/sign-in`,
  });

  if (error) {
    return { success: false, error: error.message ?? "Failed to resend code." };
  }

  return { success: true, message: "Verification code resent." };
}
