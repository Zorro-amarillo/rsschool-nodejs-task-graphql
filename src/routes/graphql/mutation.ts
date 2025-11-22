import { GraphQLObjectType, GraphQLNonNull } from "graphql";
import { UserType } from "./types/user.js";
import { CreateUserInput } from "./inputs/create-user.js";
import { GraphQLContext } from "./context.js";
import { PostType } from "./types/post.js";
import { CreatePostInput } from "./inputs/create-post.js";
import { CreateUserArgs } from "./inputs/create-user.js";
import { CreatePostArgs } from "./inputs/create-post.js";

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
    },

    createPost: {
      type: PostType,
      args: {
        dto: { type: new GraphQLNonNull(CreatePostInput) }
      },
      resolve: async (_parent, { dto }: CreatePostArgs, context: GraphQLContext) => {
        return context.prisma.post.create({
          data: dto,
        });
      }
    }
  })
});