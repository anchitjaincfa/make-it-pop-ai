import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
export function hashShareToken(token: string): string { if (!token || token.length > 512) throw new Error("Invalid share token"); return createHash("sha256").update(token, "utf8").digest("hex"); }
export function createShareToken(): { token: string; digest: string } { const token = randomBytes(32).toString("base64url"); return { token, digest: hashShareToken(token) }; }
export function verifyShareToken(token: string, digest: string): boolean { if (!/^[a-f0-9]{64}$/i.test(digest)) return false; try { const a=Buffer.from(hashShareToken(token),"hex"), b=Buffer.from(digest,"hex"); return a.length===b.length && timingSafeEqual(a,b); } catch { return false; } }
