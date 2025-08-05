import { PrismaService } from '@todo-monorepo/shared-data-access';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';

export const authModuleAsyncOptions = (prisma: PrismaService) => ({
  useFactory: () => ({
    auth: betterAuth({
      database: prismaAdapter(prisma, {
        provider: 'postgresql',
      }),
      session: {
        cookieCache: {
          enabled: true,
          maxAge: 5 * 60, // 5 minutes
        },
      },
    }),
  }),
});
