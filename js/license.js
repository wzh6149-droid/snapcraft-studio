import { CONFIG } from "./config.js";

function b64UrlToBytes(b64url) {
  let b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4) b64 += "=";
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function bytesToBigInt(bytes) {
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  return hex ? BigInt("0x" + hex) : 0n;
}

// ---------- Pure-JS SHA-256 (used only in file:/// fallback) ----------
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function sha256Pure(inputBytes) {
  const len = inputBytes.length;
  const bitLen = len * 8;
  const padLen = ((len + 9 + 63) & ~63);
  const buf = new Uint8Array(padLen);
  buf.set(inputBytes);
  buf[len] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(padLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const w = new Uint32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  for (let i = 0; i < padLen; i += 64) {
    for (let j = 0; j < 16; j++) w[j] = view.getUint32(i + j * 4, false);
    for (let j = 16; j < 64; j++) {
      const s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
      const s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
      w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let j = 0; j < 64; j++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[j] + w[j]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const ov = new DataView(out.buffer);
  [h0, h1, h2, h3, h4, h5, h6, h7].forEach((val, idx) => ov.setUint32(idx * 4, val, false));
  return out;
}

// ---------- Pure-JS NIST P-256 ECDSA Verify Fallback ----------
const P256_P = 0xffffffff00000001000000000000000000000000ffffffffffffffffffffffffn;
const P256_A = P256_P - 3n;
const P256_N = 0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551n;
const P256_GX = 0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296n;
const P256_GY = 0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5n;

function mod(a, m) {
  const r = a % m;
  return r >= 0n ? r : r + m;
}

function modInv(a, m) {
  let t = 0n, newT = 1n;
  let r = m, newR = mod(a, m);
  while (newR !== 0n) {
    const q = r / newR;
    [t, newT] = [newT, t - q * newT];
    [r, newR] = [newR, r - q * newR];
  }
  if (r > 1n) throw new Error("Not invertible");
  return t < 0n ? t + m : t;
}

function pointAdd(P, Q) {
  if (!P) return Q;
  if (!Q) return P;
  const [x1, y1] = P;
  const [x2, y2] = Q;
  if (x1 === x2) {
    if (mod(y1 + y2, P256_P) === 0n) return null;
    const s = mod((3n * x1 * x1 + P256_A) * modInv(2n * y1, P256_P), P256_P);
    const x3 = mod(s * s - 2n * x1, P256_P);
    const y3 = mod(s * (x1 - x3) - y1, P256_P);
    return [x3, y3];
  }
  const s = mod((y2 - y1) * modInv(x2 - x1, P256_P), P256_P);
  const x3 = mod(s * s - x1 - x2, P256_P);
  const y3 = mod(s * (x1 - x3) - y1, P256_P);
  return [x3, y3];
}

function scalarMul(k, P) {
  let res = null;
  let add = P;
  let n = mod(k, P256_N);
  while (n > 0n) {
    if (n & 1n) res = pointAdd(res, add);
    add = pointAdd(add, add);
    n >>= 1n;
  }
  return res;
}

export function verifyP256Fallback(publicJwk, signingBytes, sigBytes) {
  try {
    if (sigBytes.length !== 64) return false;
    const qx = bytesToBigInt(b64UrlToBytes(publicJwk.x));
    const qy = bytesToBigInt(b64UrlToBytes(publicJwk.y));
    const r = bytesToBigInt(sigBytes.slice(0, 32));
    const s = bytesToBigInt(sigBytes.slice(32, 64));
    if (r < 1n || r >= P256_N || s < 1n || s >= P256_N) return false;
    const z = bytesToBigInt(sha256Pure(signingBytes));
    const w = modInv(s, P256_N);
    const u1 = mod(z * w, P256_N);
    const u2 = mod(r * w, P256_N);
    const p1 = scalarMul(u1, [P256_GX, P256_GY]);
    const p2 = scalarMul(u2, [qx, qy]);
    const X = pointAdd(p1, p2);
    if (!X) return false;
    return mod(X[0], P256_N) === r;
  } catch {
    return false;
  }
}

// Expose for automated verification across both engines
window.__testFallbackVerify = function (token) {
  try {
    const parts = String(token || "").trim().split(".");
    if (parts.length !== 3 || parts[0] !== "SC1") return false;
    const signingBytes = new TextEncoder().encode("SC1." + parts[1]);
    const sigBytes = b64UrlToBytes(parts[2]);
    return verifyP256Fallback(CONFIG.publicJwk, signingBytes, sigBytes);
  } catch {
    return false;
  }
};

export async function verifyLicenseToken(rawToken) {
  try {
    const token = String(rawToken || "").trim();
    const parts = token.split(".");
    if (parts.length !== 3 || parts[0] !== "SC1") {
      return { valid: false, reason: "format" };
    }
    const payloadB64 = parts[1];
    const sigB64 = parts[2];
    const sigBytes = b64UrlToBytes(sigB64);
    if (sigBytes.length !== 64) {
      return { valid: false, reason: "siglen" };
    }
    const payloadStr = new TextDecoder().decode(b64UrlToBytes(payloadB64));
    const payload = JSON.parse(payloadStr);
    if (!payload || payload.p !== CONFIG.productCode) {
      return { valid: false, reason: "product" };
    }

    const signingBytes = new TextEncoder().encode("SC1." + payloadB64);
    let ok = false;

    if (window.crypto && window.crypto.subtle && CONFIG.publicJwk.x && CONFIG.publicJwk.y) {
      try {
        const key = await window.crypto.subtle.importKey(
          "jwk",
          CONFIG.publicJwk,
          { name: "ECDSA", namedCurve: "P-256" },
          false,
          ["verify"]
        );
        ok = await window.crypto.subtle.verify(
          { name: "ECDSA", hash: "SHA-256" },
          key,
          sigBytes,
          signingBytes
        );
      } catch {
        ok = verifyP256Fallback(CONFIG.publicJwk, signingBytes, sigBytes);
      }
    } else {
      ok = verifyP256Fallback(CONFIG.publicJwk, signingBytes, sigBytes);
    }

    if (!ok) return { valid: false, reason: "signature" };
    return { valid: true, token, payload };
  } catch {
    return { valid: false, reason: "parse" };
  }
}

export async function loadSavedLicense() {
  const saved = localStorage.getItem(CONFIG.storageKeyLicense);
  if (!saved) return { valid: false };
  const res = await verifyLicenseToken(saved);
  if (!res.valid) {
    localStorage.removeItem(CONFIG.storageKeyLicense);
    return { valid: false };
  }
  return res;
}

export function saveLicense(token) {
  localStorage.setItem(CONFIG.storageKeyLicense, String(token).trim());
}

export function clearLicense() {
  localStorage.removeItem(CONFIG.storageKeyLicense);
}
