import { GraphQLObjectType, GraphQLNonNull } from "graphql";
import { UserType } from "./types/user.js";
import { CreateUserInput } from "./inputs/create-user.js";
import { GraphQLContext } from "./context.js";

interface CreateUserArgs {
  dto: {
    name: string,
    balance: number,
  }
}

export const MutationType = new GraphQLObjectType({
  name: 'Mutation',
  fields: () => ({
    createUser: {
      type: UserType,
      args: {
        dto: { type: new GraphQLNonNull(CreateUserInput) }
      },
      resolve: async (_parent, { dto }: CreateUserArgs, context: GraphQLContext) => {
        return await context.prisma.user.create({
          data: dto,
        });
      }
    }
  })
});