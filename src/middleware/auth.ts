import { Request, Response, NextFunction } from "express";
import { JwtUtil, JwtPayload } from "../utils/jwt";

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  const decoded = JwtUtil.verifyToken(token);
  if (!decoded) return res.status(403).json({ message: "Invalid token" });

  req.user = decoded;
  next();
};

export const authorizeRole = (role: string | number) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.user?.role !== role) {
      return res.status(403).json({ message: "Forbidden: insufficient role" });
    }
    next();
  };
};
