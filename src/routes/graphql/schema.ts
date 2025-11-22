import { GraphQLSchema } from "graphql";
import { QueryType } from "./query.js";

export const Schema: GraphQLSchema = new GraphQLSchema({
  query: QueryType
});