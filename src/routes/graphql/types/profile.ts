import { GraphQLBoolean, GraphQLInt, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { MemberTypeType } from "./member-type.js";
import { GraphQLContext } from "../context.js";

interface Profile {
  id: string,
  isMale: boolean,
  yearOfBirth: number,
  userId: string,
  memberTypeId: string,
}

export const ProfileType = new GraphQLObjectType({
  name: 'Profile',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLString) },
    isMale: { type: new GraphQLNonNull(GraphQLBoolean) },
    yearOfBirth: { type: new GraphQLNonNull(GraphQLInt) },
    userId: { type: new GraphQLNonNull(GraphQLString) },
    memberTypeId: { type: new GraphQLNonNull(GraphQLString) },

    memberType: {
      type: MemberTypeType,
      resolve: async (parent: Profile, _args, context: GraphQLContext) => {
        const memberType = await context.prisma.memberType.findUnique({
          where: {
            id: parent.memberTypeId,
          },
        });

        if (memberType === null) {
          return null;
        }

        return memberType;
      }
    },
  }),
});