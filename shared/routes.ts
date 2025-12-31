
import { z } from 'zod';
import { insertUserSchema, insertNftSchema, insertUserRitualSchema, nfts, rituals, users, userRituals } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  users: {
    get: {
      method: 'GET' as const,
      path: '/api/users/:id',
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/users',
      input: insertUserSchema,
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
  nfts: {
    list: {
      method: 'GET' as const,
      path: '/api/nfts',
      responses: {
        200: z.array(z.custom<typeof nfts.$inferSelect>()),
      },
    },
    mint: {
      method: 'POST' as const,
      path: '/api/nfts/mint',
      input: insertNftSchema.extend({
        userId: z.number(),
      }),
      responses: {
        201: z.custom<typeof nfts.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
  rituals: {
    list: {
      method: 'GET' as const,
      path: '/api/rituals',
      responses: {
        200: z.array(z.custom<typeof rituals.$inferSelect>()),
      },
    },
    complete: {
      method: 'POST' as const,
      path: '/api/rituals/complete',
      input: insertUserRitualSchema,
      responses: {
        201: z.custom<typeof userRituals.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
  bot: {
    message: {
      method: 'POST' as const,
      path: '/api/bot/message',
      input: z.object({ message: z.string() }),
      responses: {
        200: z.object({ reply: z.string(), action: z.string().optional() }),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
