import 'express';

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        accountId: string;
      };
    }
  }
}

export {};
