import { NextResponse, type NextRequest } from "next/server";

export const config = { matcher: "/" };

export function proxy(request: NextRequest) {
  const choice = request.cookies.get("language")?.value;
  const country = request.headers.get("x-vercel-ip-country") ?? "";
  const prefersFrench = /^fr\b/i.test(request.headers.get("accept-language") ?? "");
  const frenchDefault = ["MA", "FR", "DZ", "TN", "MC", "SN", "CI"].includes(country) || prefersFrench;

  if (choice === "en" || (choice !== "fr" && !frenchDefault)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/fr";
  const response = NextResponse.redirect(url);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
