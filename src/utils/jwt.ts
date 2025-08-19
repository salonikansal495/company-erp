import jwt, { Secret, SignOptions } from "jsonwebtoken";

const secret: Secret = process.env.JWT_SECRET || "supersecretkey";

export interface JwtPayload {
  id: number;
  companyId: number;
  role: string | number;
}

export class JwtUtil {
  static generateToken(
    payload: JwtPayload,
    expiresIn: string | number = "1d"
  ): string {
    const options: SignOptions = { expiresIn: expiresIn as any };
    // Cast payload explicitly to object for TypeScript
    return jwt.sign(payload as object, secret, options);
  }

  static verifyToken(token: string): JwtPayload | null {
    try {
      return jwt.verify(token, secret) as JwtPayload;
    } catch {
      return null;
    }
  }
}
