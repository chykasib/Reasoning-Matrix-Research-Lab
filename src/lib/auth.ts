import { SignJWT, jwtVerify } from "jose";

export const COOKIE = "lab_session";
const key = () => new TextEncoder().encode(process.env.AUTH_SECRET ?? "");

export async function createSession(email: string) {
  return new SignJWT({}).setProtectedHeader({ alg: "HS256" }).setSubject(email.toLowerCase()).setIssuedAt().setExpirationTime("7d").sign(key());
}

export async function verifySession(token: string) {
  const secret = process.env.AUTH_SECRET;
  const admin = process.env.ADMIN_EMAIL?.toLowerCase();
  if (!secret || secret.length < 32 || !admin) return null;
  try {
    const { payload } = await jwtVerify(token, key());
    return payload.sub === admin ? payload : null;
  } catch {
    return null;
  }
}
