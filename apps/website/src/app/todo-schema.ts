import { z } from 'zod';

export const todoSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  description: z.string().min(1, { message: 'Description is required' }),
  dueDate: z.date().optional(),
});

export type TTodoSchema = z.infer<typeof todoSchema>;
