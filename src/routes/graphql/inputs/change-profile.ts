import { GraphQLBoolean, GraphQLInputObjectType, GraphQLInt, GraphQLString } from "graphql";

export interface ChangeProfileArgs {
  id: string,
  dto: {
    isMale: boolean,
    yearOfBirth: number,
    memberTypeId: string,
  }
}

export const ChangeProfileInput = new GraphQLInputObjectType({
  name: 'ChangeProfileInput',
  fields: () => ({
    isMale: { type: GraphQLBoolean },
    yearOfBirth: { type: GraphQLInt },
    memberTypeId: { type: GraphQLString },
  }),
});