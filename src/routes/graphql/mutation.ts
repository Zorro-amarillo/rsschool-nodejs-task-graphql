import { GraphQLObjectType, GraphQLNonNull } from "graphql";
import { GraphQLContext } from "./context.js";
import { UserType } from "./types/user.js";
import { PostType } from "./types/post.js";
import { ProfileType } from "./types/profile.js";
import { CreateUserArgs, CreateUserInput } from "./inputs/create-user.js";
import { CreatePostArgs, CreatePostInput } from "./inputs/create-post.js";
import { CreateProfileInput, CreateProfileArgs } from "./inputs/create-profile.js";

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
    },

    createProfile: {
      type: ProfileType,
      args: {
        dto: { type: new GraphQLNonNull(CreateProfileInput) }
      },
      resolve: async (_parent, { dto }: CreateProfileArgs, context: GraphQLContext) => {
        return await context.prisma.profile.create({
          data: dto,
        });
      }
    }
  })
});