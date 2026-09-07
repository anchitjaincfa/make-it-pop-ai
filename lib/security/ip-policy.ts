import { isIP } from "node:net";

export type IpDecision = { allowed: true } | { allowed: false; reason: string };

const parseIpv4 = (input: string): number | null => {
  if (!/^\d{1,3}(?:\.\d{1,3}){3}$/.test(input)) return null;
  const parts = input.split(".").map(Number);
  if (parts.some((part) => part > 255)) return null;
  return (((parts[0] * 256 + parts[1]) * 256 + parts[2]) * 256 + parts[3]) >>> 0;
};

const inIpv4Range = (value: number, base: number, bits: number) =>
  Math.floor(value / 2 ** (32 - bits)) === Math.floor(base / 2 ** (32 - bits));

function mappedIpv4(input: string): string | null {
  if (!input.startsWith("::ffff:")) return null;
  const suffix = input.slice(7);
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(suffix)) return suffix;
  const groups = suffix.split(":");
  if (groups.length !== 2 || groups.some((group) => !/^[a-f0-9]{1,4}$/.test(group))) return null;
  const high = Number.parseInt(groups[0], 16);
  const low = Number.parseInt(groups[1], 16);
  return `${high >>> 8}.${high & 255}.${low >>> 8}.${low & 255}`;
}

export function classifyIp(raw: string): IpDecision {
  const input = raw.trim().toLowerCase().split("%")[0];
  const version = isIP(input);
  if (!version) return { allowed: false, reason: "invalid IP address" };

  if (version === 4) {
    const value = parseIpv4(input)!;
    const blocked: Array<[string, number]> = [
      ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8],
      ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24],
      ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15],
      ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
    ];
    return blocked.some(([base, bits]) => inIpv4Range(value, parseIpv4(base)!, bits))
      ? { allowed: false, reason: "non-public IPv4 range" }
      : { allowed: true };
  }

  const mapped = mappedIpv4(input);
  if (mapped) return classifyIp(mapped);
  if (input === "::" || input === "::1") return { allowed: false, reason: "non-public IPv6" };
  const first = Number.parseInt(input.split(":")[0] || "0", 16);
  if ((first & 0xfe00) === 0xfc00 || (first & 0xffc0) === 0xfe80 || (first & 0xff00) === 0xff00 || input.startsWith("2001:db8:")) {
    return { allowed: false, reason: "non-public IPv6" };
  }
  return { allowed: true };
}
