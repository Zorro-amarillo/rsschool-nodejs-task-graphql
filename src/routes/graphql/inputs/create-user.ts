import { GraphQLFloat, GraphQLNonNull, GraphQLInputObjectType, GraphQLString } from "graphql";

export interface CreateUserArgs {
  dto: {
    name: string,
    balance: number,
  }
}

export const CreateUserInput = new GraphQLInputObjectType({
  name: 'CreateUserInput',
  fields: () => ({
    name: { type: new GraphQLNonNull(GraphQLString) },
    balance: { type: new GraphQLNonNull(GraphQLFloat) },
  }),
});