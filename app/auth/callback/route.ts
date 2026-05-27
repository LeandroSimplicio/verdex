import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { createInsForgeServerClient } from "@/lib/insforge-server";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const code = params.get("insforge_code");
  const errorParam = params.get("error");

  if (errorParam || !code) {
    return NextResponse.redirect(
      new URL(`/sign-in?error=${errorParam ?? "oauth_failed"}`, request.url)
    );
  }

  const cookieStore = await cookies();
  const codeVerifier = cookieStore.get("insforge_code_verifier")?.value;

  if (!codeVerifier) {
    return NextResponse.redirect(
      new URL("/sign-in?error=missing_verifier", request.url)
    );
  }

  const insforge = createInsForgeServerClient();
  const { data, error: exchangeError } = await insforge.auth.exchangeOAuthCode(
    code,
    codeVerifier
  );

  if (exchangeError || !data) {
    return NextResponse.redirect(
      new URL(
        `/sign-in?error=${exchangeError?.message ?? "exchange_failed"}`,
        request.url
      )
    );
  }

  cookieStore.set("insforge_code_verifier", "", { maxAge: 0, path: "/" });

  const response = NextResponse.redirect(new URL("/dashboard", request.url));

  response.cookies.set("insforge_access_token", data.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 15,
  });

  if (data.refreshToken) {
    response.cookies.set("insforge_refresh_token", data.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }

  return response;
}
