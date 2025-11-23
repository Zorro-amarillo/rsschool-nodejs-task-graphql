import { GraphQLInputObjectType, GraphQLString } from "graphql";

export interface ChangePostArgs {
  id: string,
  dto: {
    title: string,
    content: string,
  }
}

export const ChangePostInput = new GraphQLInputObjectType({
  name: 'ChangePostInput',
  fields: () => ({
    title: { type: GraphQLString },
    content: { type: GraphQLString },
  }),
});