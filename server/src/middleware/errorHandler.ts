import type { ErrorRequestHandler } from "express";
import { Prisma } from "../generated/prisma/client.js";

const errorHandler: ErrorRequestHandler = (err, _, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }

  if (
    err instanceof Prisma.PrismaClientKnownRequestError &&
    err.code === "P2025"
  ) {
    return res.status(404).json({
      error: "Note not found",
    });
  }

  console.error(err);

  return res.status(500).json({ error: "Internal server error" });
};

export { errorHandler };
