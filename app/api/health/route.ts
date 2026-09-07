import { NextResponse } from "next/server";
import { getAppMode } from "@/lib/app-mode";
export const dynamic = "force-dynamic";
type Capability = "demo" | "configured" | "disabled";
const complete = (names: readonly string[]) => names.every((name) => Boolean(process.env[name]?.trim()));
export function GET() {
  const demo = getAppMode() === "demo";
  const capabilities: Record<string, Capability> = {
    demoData: demo ? "demo" : "disabled",
    persistence: complete(["SUPABASE_URL", "SUPABASE_ANON_KEY"]) ? "configured" : "disabled",
    generation: process.env.AI_PROVIDER_API_KEY?.trim() ? "configured" : demo ? "demo" : "disabled",
    liveWebIngestion: "disabled", email: "disabled", billing: "disabled",
  };
  return NextResponse.json({ status: "ok", service: "make-it-pop-ai", version: process.env.APP_VERSION ?? "dev", environment: process.env.APP_ENV ?? "development", capabilities, note: "Configuration state only; this does not prove dependency readiness." }, { headers: { "Cache-Control": "no-store" } });
}
