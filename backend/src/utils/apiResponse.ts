import type { Response } from "express";

type SuccessOptions<T> = {
  statusCode?: number;
  message: string;
  data?: T;
  meta?: Record<string, unknown>;
};

export const sendSuccess = <T>(response: Response, options: SuccessOptions<T>) => {
  const { statusCode = 200, message, data, meta } = options;

  response.status(statusCode).json({
    success: true,
    message,
    data: data ?? null,
    meta: meta ?? null
  });
};
