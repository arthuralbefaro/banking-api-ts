import { z } from 'zod';

export const updateUserSchema = z.object({
  name: z.string().min(3).optional(),
  email: z.string().email().optional(),
}).refine((data) => data.name || data.email, {
  message: 'Informe pelo menos um campo para atualização.',
});
