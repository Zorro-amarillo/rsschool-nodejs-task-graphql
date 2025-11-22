import { GraphQLList, GraphQLObjectType } from "graphql";
import { GraphQLContext } from "./context.js";
import { MemberTypeType } from "./types/member-type.js";
import { UserType } from "./types/user.js";
import { PostType } from "./types/post.js";
import { ProfileType } from "./types/profile.js";

export const QueryType = new GraphQLObjectType({
  name: 'Query',
  fields: () => ({
    memberTypes: {
      type: new GraphQLList(MemberTypeType),
      resolve: async (_parent, _args, context: GraphQLContext) => {
        return await context.prisma.memberType.findMany();
      }
    },

    users: {
      type: new GraphQLList(UserType),
      resolve: async (_parent, _args, context: GraphQLContext) => {
        return await context.prisma.user.findMany();
      }
    },

    posts: {
      type: new GraphQLList(PostType),
      resolve: async (_parent, _args, context: GraphQLContext) => {
        return await context.prisma.post.findMany();
      }
    },

    profiles: {
      type: new GraphQLList(ProfileType),
      resolve: async (_parent, _args, context: GraphQLContext) => {
        return await context.prisma.profile.findMany();
      }
    }
  })
});