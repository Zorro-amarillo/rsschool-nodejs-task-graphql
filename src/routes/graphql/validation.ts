import { DocumentNode, GraphQLSchema, specifiedRules, validate } from 'graphql';
import depthLimit from 'graphql-depth-limit';

const maxDepth = 5;

const validationWithDepth = [
  ...specifiedRules,
  depthLimit(maxDepth),
];

export const validateQuery = (schema: GraphQLSchema, query: DocumentNode) => {
  return validate(schema, query, validationWithDepth);
}