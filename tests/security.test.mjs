import assert from "node:assert/strict";
import test from "node:test";
import { classifyIp } from "../lib/security/ip-policy.ts";
import { validateFetchUrl } from "../lib/security/url-policy.ts";

test("allows a public IPv4 address", () => assert.equal(classifyIp("8.8.8.8").allowed, true));
test("blocks link-local metadata IPv4", () => assert.equal(classifyIp("169.254.169.254").allowed, false));
test("blocks dotted IPv4-mapped IPv6", () => assert.equal(classifyIp("::ffff:169.254.169.254").allowed, false));
test("blocks normalized hexadecimal IPv4-mapped IPv6 URL", () => assert.equal(validateFetchUrl("https://[::ffff:a9fe:a9fe]/").allowed, false));
test("handles brackets without passing them to IP parser", () => assert.equal(validateFetchUrl("https://[2606:4700:4700::1111]/").allowed, true));
test("blocks numeric loopback host normalized by URL", () => assert.equal(validateFetchUrl("https://2130706433/").allowed, false));
test("does not confuse normal numeric labels with an IP", () => assert.equal(validateFetchUrl("https://123.example.com/").allowed, true));
