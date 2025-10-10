import { Context } from 'hono';

export type User = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
  activeRole?: string;
  roles?: string[];
  permissions?: string[];
};

export type Session = {
  user: User;
  session: {
    id: string;
    userId: string;
    token: string;
    expiresAt: Date;
    ipAddress?: string | null;
    userAgent?: string | null;
  };
};

export type Variables = {
  user: User;
  session: Session;
};

export type AppContext = Context<{Variables: Variables}>;
