import { GraphQLInputObjectType, GraphQLString, GraphQLFloat } from "graphql";

export interface ChangeUserArgs {
  id: string,
  dto: {
    name?: string,
    balance?: number,
  }
}

export const ChangeUserInput = new GraphQLInputObjectType({
  name: 'ChangeUserInput',
  fields: () => ({
    name: { type: GraphQLString },
    balance: { type: GraphQLFloat },
  }),
});