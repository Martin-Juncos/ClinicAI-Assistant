import { z } from "zod";

export const ingestDocumentSchema = {
  body: z.object({
    title: z.string().trim().min(3).max(120).optional().or(z.literal("")),
  }),
};
