import { z } from 'zod';

const positiveAmount = z.number({ invalid_type_error: 'Valor deve ser numérico.' })
  .positive('Valor deve ser maior que zero.');

export const depositSchema = z.object({
  amount: positiveAmount,
  description: z.string().max(255).optional(),
});

export const withdrawSchema = z.object({
  amount: positiveAmount,
  description: z.string().max(255).optional(),
});

export const transferSchema = z.object({
  amount: positiveAmount,
  receiverAccountNumber: z.string().min(6, 'Número da conta inválido.'),
  description: z.string().max(255).optional(),
});
