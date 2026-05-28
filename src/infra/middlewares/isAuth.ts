import type { FastifyRequest } from "fastify";
import jwt, { type JwtPayload } from "jsonwebtoken";
import "dotenv/config.js";
import { UnauthorizedError } from "../../app/errors/unaouthorized-error.js";

interface TokenPayload extends JwtPayload {
  sub: string;
}

export function isAuth(req: FastifyRequest)  {

  try {

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new UnauthorizedError();
  }

  const [_, token] = authHeader.split(' ');
  const JWT_SECRET = String(process.env.JWT_SECRET);
  const { sub } = jwt.verify(String(token), JWT_SECRET) as TokenPayload;

  req.userId = sub


  } catch (error) {
    throw error;
  }

}
