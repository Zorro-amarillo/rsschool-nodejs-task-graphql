import { GraphQLList, GraphQLNonNull, GraphQLObjectType } from "graphql";
import { GraphQLContext } from "./context.js";
import { MemberTypeType } from "./types/member-type.js";
import { UserType } from "./types/user.js";
import { PostType } from "./types/post.js";
import { ProfileType } from "./types/profile.js";
import { MemberTypeIdEnum } from "./types/member-type-id.js";
import { UUIDType } from "./types/uuid.js";

export const QueryType = new GraphQLObjectType({
  name: 'Query',
  fields: () => ({
    memberTypes: {
      type: new GraphQLList(MemberTypeType),
      resolve: async (_parent, _args, context: GraphQLContext) => {
        return await context.prisma.memberType.findMany();
      }
    },

    memberType: {
      type: MemberTypeType,
      args: { id: { type: new GraphQLNonNull(MemberTypeIdEnum) } },
      resolve: async (_parent, args: { id: string }, context: GraphQLContext) => {
        const memberType = await context.prisma.memberType.findUnique({
          where: {
            id: args.id,
          },
        });

        if (memberType === null) {
          return null;
        }

        return memberType;
      }
    },

    users: {
      type: new GraphQLList(UserType),
      resolve: async (_parent, _args, context: GraphQLContext) => {
        return await context.prisma.user.findMany();
      }
    },

    user: {
      type: UserType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: async (_parent, args: { id: string }, context: GraphQLContext) => {
        const user = await context.prisma.user.findUnique({
          where: {
            id: args.id,
          },
        });

        if (user === null) {
          return null;
        }

        return user;
      }
    },

    posts: {
      type: new GraphQLList(PostType),
      resolve: async (_parent, _args, context: GraphQLContext) => {
        return await context.prisma.post.findMany();
      }
    },

    post: {
      type: PostType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: async (_parent, args: { id: string }, context: GraphQLContext) => {
        const post = await context.prisma.post.findUnique({
          where: {
            id: args.id,
          },
        });

        if (post === null) {
          return null;
        }

        return post;
      }
    },

    profiles: {
      type: new GraphQLList(ProfileType),
      resolve: async (_parent, _args, context: GraphQLContext) => {
        return await context.prisma.profile.findMany();
      }
    },

    profile: {
      type: ProfileType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: async (_parent, args: { id: string }, context: GraphQLContext) => {
        const profile = await context.prisma.profile.findUnique({
          where: {
            id: args.id,
          },
        });

        if (profile === null) {
          return null;
        }

        return profile;
      }
    }
  })
});