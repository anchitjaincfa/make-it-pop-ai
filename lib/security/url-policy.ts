import { domainToASCII } from "node:url";
import { classifyIp } from "./ip-policy";

export type UrlDecision = { allowed: true; url: URL; hostname: string } | { allowed: false; reason: string };
const internalSuffixes = ["localhost", ".localhost", ".local", ".internal", ".home", ".lan"];
const strictIpv4 = /^\d{1,3}(?:\.\d{1,3}){3}$/;

export function validateFetchUrl(input: string): UrlDecision {
  if (!input || input.length > 2048) return { allowed: false, reason: "invalid URL length" };
  let url: URL;
  try { url = new URL(input); } catch { return { allowed: false, reason: "invalid URL" }; }
  if (url.protocol !== "https:") return { allowed: false, reason: "HTTPS is required" };
  if (url.username || url.password) return { allowed: false, reason: "credentials are forbidden" };
  if (url.hash) return { allowed: false, reason: "fragments are forbidden" };
  if (url.port && url.port !== "443") return { allowed: false, reason: "port is not allowed" };

  const serializedHostname = url.hostname.replace(/\.$/, "");
  const bracketed = serializedHostname.startsWith("[") && serializedHostname.endsWith("]");
  const rawHostname = bracketed ? serializedHostname.slice(1, -1) : serializedHostname;
  const hostname = rawHostname.includes(":") ? rawHostname.toLowerCase() : domainToASCII(rawHostname).toLowerCase();
  if (!hostname || internalSuffixes.some((suffix) => hostname === suffix || hostname.endsWith(suffix))) {
    return { allowed: false, reason: "internal hostname is forbidden" };
  }
  if (/^[0-9.]+$/.test(hostname) && !strictIpv4.test(hostname)) {
    return { allowed: false, reason: "ambiguous IPv4 form" };
  }
  if (hostname.includes(":") || strictIpv4.test(hostname)) {
    const decision = classifyIp(hostname);
    if (!decision.allowed) return decision;
  }
  return { allowed: true, url, hostname };
}

export function validateResolvedAddresses(addresses: readonly string[]): { allowed: true } | { allowed: false; reason: string } {
  if (!addresses.length) return { allowed: false, reason: "hostname did not resolve" };
  for (const address of addresses) {
    const decision = classifyIp(address);
    if (!decision.allowed) return { allowed: false, reason: `DNS returned ${decision.reason}` };
  }
  return { allowed: true };
}