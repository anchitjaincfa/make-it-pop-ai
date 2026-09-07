export type AppMode = "demo" | "connected";

const truthy = new Set(["1", "true", "yes", "on"]);

export function getAppMode(): AppMode {
  return truthy.has((process.env.NEXT_PUBLIC_USE_DEMO_DATA ?? "true").toLowerCase())
    ? "demo"
    : "connected";
}

export function isDemoMode(): boolean {
  return getAppMode() === "demo";
}
