import { GraphQLObjectType, GraphQLString, GraphQLNonNull, GraphQLFloat, GraphQLList, GraphQLFieldConfigMap } from "graphql";
import { ProfileType } from "./profile.js";
import { PostType } from "./post.js";
import { GraphQLContext } from "../context.js";
import { UUIDType } from "./uuid.js";

interface User {
  id: string;
  name: string;
  balance: number;
}

export const UserType = new GraphQLObjectType({
  name: 'User',
  fields: (): GraphQLFieldConfigMap<User, GraphQLContext> => ({
    id: { type: new GraphQLNonNull(UUIDType) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    balance: { type: new GraphQLNonNull(GraphQLFloat) },

    profile: {
      type: ProfileType,
      resolve: async (parent: User, _args, context: GraphQLContext) => {
        const profile = await context.prisma.profile.findUnique({
          where: {
            userId: parent.id,
          },
        });

        if (profile === null) {
          return null;
        }

        return profile;
      }
    },

    posts: {
      type: new GraphQLList(PostType),
      resolve: async (parent: User, _args, context: GraphQLContext) => {
        return await context.prisma.post.findMany({
          where: {
            authorId: parent.id
          }
        });
      }
    },

    userSubscribedTo: {
      type: new GraphQLList(UserType),
      resolve: async (parent: User, _args, context: GraphQLContext) => {
        return context.prisma.user.findMany({
          where: {
            subscribedToUser: {
              some: {
                subscriberId: parent.id,
              },
            },
          },
        });
      }
    },

    subscribedToUser: {
      type: new GraphQLList(UserType),
      resolve: async (parent: User, _args, context: GraphQLContext) => {
        return context.prisma.user.findMany({
          where: {
            userSubscribedTo: {
              some: {
                authorId: parent.id,
              },
            },
          },
        });
      }
    },
  })
});