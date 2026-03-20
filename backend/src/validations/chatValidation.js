import { z } from "zod";

const sessionIdSchema = z
  .string()
  .min(8)
  .max(120)
  .regex(/^[a-zA-Z0-9-_]+$/);

export const askQuestionSchema = {
  body: z.object({
    sessionId: sessionIdSchema,
    question: z.string().trim().min(3).max(2000),
    clientContext: z.record(z.any()).optional(),
  }),
};

export const sessionParamsSchema = {
  params: z.object({
    sessionId: sessionIdSchema,
  }),
};
