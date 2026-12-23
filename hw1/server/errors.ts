import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';

export class HttpError extends Error {
  constructor(public readonly status: number, message: string) { super(message); }
}
export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  void _next; // Express identifies error middleware by its four-argument signature.
  if (error instanceof ZodError) { res.status(400).json({ error: 'Invalid request' }); return; }
  if (error instanceof HttpError) { res.status(error.status).json({ error: error.message }); return; }
  if (error instanceof SyntaxError && 'body' in error) { res.status(400).json({ error: 'Malformed JSON' }); return; }
  res.status(500).json({ error: 'Internal server error' });
};
