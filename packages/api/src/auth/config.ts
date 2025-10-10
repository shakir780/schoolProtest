import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '../db/client';
import * as schema from '../db/schema';

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema,
    // schema: {
    //   users: schema.user,
    //   sessions: schema.session,
    //   accounts: schema.account,
    //   verifications: schema.verification,
    // },
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  user: {
    additionalFields: {
      name: { type: 'string', required: false },
      firstName: { type: 'string', required: true },
      lastName: { type: 'string', required: false },
      otherNames: { type: 'string', required: false },
      gender: { type: 'string', required: false },
      phone: { type: 'string', required: false },
      lgaId: { type: 'string', required: false },
      stateId: { type: 'string', required: false },
      currentEducation: { type: 'string', required: false },
      schoolName: { type: 'string', required: false },
    },
  },
  plugins: [],
  trustedOrigins: [process.env.BETTER_AUTH_URL || 'http://localhost:3003'],
  secret: process.env.BETTER_AUTH_SECRET!,
});
