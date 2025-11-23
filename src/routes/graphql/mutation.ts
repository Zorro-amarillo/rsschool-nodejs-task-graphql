import { GraphQLObjectType, GraphQLNonNull } from "graphql";
import { GraphQLContext } from "./context.js";
import { UserType } from "./types/user.js";
import { PostType } from "./types/post.js";
import { ProfileType } from "./types/profile.js";
import { CreateUserArgs, CreateUserInput } from "./inputs/create-user.js";
import { CreatePostArgs, CreatePostInput } from "./inputs/create-post.js";
import { CreateProfileInput, CreateProfileArgs } from "./inputs/create-profile.js";
import { ChangeUserArgs, ChangeUserInput } from "./inputs/change-user.js";
import { ChangePostArgs, ChangePostInput } from "./inputs/change-post.js";
import { ChangeProfileArgs, ChangeProfileInput } from "./inputs/change-profile.js";
import { UUIDType } from "./types/uuid.js";

export const MutationType = new GraphQLObjectType({
  name: 'Mutation',
  fields: () => ({
    createUser: {
      type: UserType,
      args: {
        dto: { type: new GraphQLNonNull(CreateUserInput) }
      },
      resolve: async (_parent, { dto }: CreateUserArgs, context: GraphQLContext) => {
        const user = await context.prisma.user.create({
          data: dto,
        });

        return user;
      }
    },

    createPost: {
      type: PostType,
      args: {
        dto: { type: new GraphQLNonNull(CreatePostInput) }
      },
      resolve: async (_parent, { dto }: CreatePostArgs, context: GraphQLContext) => {
        const post = await context.prisma.post.create({
          data: dto,
        });

        return post;
      }
    },

    createProfile: {
      type: ProfileType,
      args: {
        dto: { type: new GraphQLNonNull(CreateProfileInput) }
      },
      resolve: async (_parent, { dto }: CreateProfileArgs, context: GraphQLContext) => {
        const profile = await context.prisma.profile.create({
          data: dto,
        });

        return profile;
      }
    },

    deleteUser: {
      type: UUIDType,
      args: {
        id: { type: new GraphQLNonNull(UUIDType) }
      },
      resolve: async (_parent, { id } : { id: string }, context: GraphQLContext) => {
        await context.prisma.user.delete({
          where: {
            id,
          },
        });

        return id;
      }
    },

    deletePost: {
      type: UUIDType,
      args: {
        id: { type: new GraphQLNonNull(UUIDType) }
      },
      resolve: async (_parent, { id } : { id: string }, context: GraphQLContext) => {
        await context.prisma.post.delete({
          where: {
            id,
          },
        });

        return id;
      }
    },

    deleteProfile: {
      type: UUIDType,
      args: {
        id: { type: new GraphQLNonNull(UUIDType) }
      },
      resolve: async (_parent, { id } : { id: string }, context: GraphQLContext) => {
        await context.prisma.profile.delete({
          where: {
            id,
          },
        });

        return id;
      }
    },

    changeUser: {
      type: UserType,
      args: {
        id: { type: new GraphQLNonNull(UUIDType) },
        dto: { type: new GraphQLNonNull(ChangeUserInput) }
      },
      resolve: async (_parent, { id, dto }: ChangeUserArgs, context: GraphQLContext) => {
        return await context.prisma.user.update({
          where: { id },
          data: dto,
        });
      }
    },

    changePost: {
      type: PostType,
      args: {
        id: { type: new GraphQLNonNull(UUIDType) },
        dto: { type: new GraphQLNonNull(ChangePostInput) }
      },
      resolve: async (_parent, { id, dto }: ChangePostArgs, context: GraphQLContext) => {
        return context.prisma.post.update({
          where: { id },
          data: dto,
        });
      }
    },

    changeProfile: {
      type: ProfileType,
      args: {
        id: { type: new GraphQLNonNull(UUIDType) },
        dto: { type: new GraphQLNonNull(ChangeProfileInput) }
      },
      resolve: async (_parent, { id, dto }: ChangeProfileArgs, context: GraphQLContext) => {
        return await context.prisma.profile.update({
          where: { id },
          data: dto,
        });
      }
    },

    subscribeTo: {
      type: UUIDType,
      args: {
        userId: { type: new GraphQLNonNull(UUIDType) },
        authorId: { type: new GraphQLNonNull(UUIDType) },
      },
      resolve: async (
        _parent,
        { userId, authorId }: { userId: string; authorId: string},
        context: GraphQLContext
      ) => {
        await context.prisma.subscribersOnAuthors.create({
          data: {
            subscriberId: userId,
            authorId,
          },
        });

        return userId;
      }
    },

    unsubscribeFrom: {
      type: UUIDType,
      args: {
        userId: { type: new GraphQLNonNull(UUIDType) },
        authorId: { type: new GraphQLNonNull(UUIDType) },
      },
      resolve: async (
        _parent,
        { userId, authorId }: { userId: string; authorId: string},
        context: GraphQLContext
      ) => {
        await context.prisma.subscribersOnAuthors.delete({
          where: {
            subscriberId_authorId: {
              subscriberId: userId,
              authorId,
            },
          },
        });

        return userId;
      }
    },
  })
});