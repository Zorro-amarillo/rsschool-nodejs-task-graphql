import { parse, execute } from 'graphql';
import { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { createGqlResponseSchema, gqlResponseSchema } from './schemas.js';
import { Schema } from './schema.js';
import { validateQuery } from './validation.js';

const plugin: FastifyPluginAsyncTypebox = async (fastify) => {
  const { prisma } = fastify;

  fastify.route({
    url: '/',
    method: 'POST',
    schema: {
      ...createGqlResponseSchema,
      response: {
        200: gqlResponseSchema,
      },
    },
    async handler(req) {
      const { query, variables } = req.body;
      const queryDocument = parse(query);

      const validationErrors = validateQuery(Schema, queryDocument);

      if (validationErrors.length > 0) {
        return { errors: validationErrors };
      }

      const result = await execute({
        schema: Schema,
        document: queryDocument,
        variableValues: variables,
        contextValue: { prisma }
      });

      return result;
    },
  });
};

export default plugin;
