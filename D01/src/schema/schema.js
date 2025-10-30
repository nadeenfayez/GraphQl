import { GraphQLError, GraphQLInt, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import { UserModel } from "../../DB/models/User.model.js";
import { CompanyModel } from "../../DB/models/Company.model.js";
import mongoose from "mongoose";

const UserType = new GraphQLObjectType({
    name: 'user',
    fields: {
        firstName: {type: GraphQLString},
        lastName: {type: GraphQLString},
        age: {type: GraphQLInt},
        company: {
            type: GraphQLString,
            resolve: async (parent) => {
                if(!mongoose.Types.ObjectId.isValid(parent.companyId)) throw new GraphQLError("Invalid ID format");
                const company = await CompanyModel.findById(parent.companyId);
                return company?.name || "Unknown Company";
            }
        }
    }
});

const CompanyType = new GraphQLObjectType({
    name: 'company',
    fields: {
        name: {type: GraphQLString}
    }
});


export const schema = new GraphQLSchema({
    query: new GraphQLObjectType({
        name: 'Query',
        fields: {
            users: {
                type: new GraphQLList(UserType),
                resolve: async () => {
                    const users = await UserModel.find();
                    return users;
                }
            },
            user: {
                type: UserType,
                args: {id: {type: new GraphQLNonNull(GraphQLString)}},
                resolve: async (parent, args) => {
                    const {id} = args;
                    if(!mongoose.Types.ObjectId.isValid(id)) throw new GraphQLError("Invalid ID format");
                    const user = await UserModel.findById(id);
                    if(!user) throw new GraphQLError("User not found");
                    return user;
                }
            },
            companies: {
                type: new GraphQLList(CompanyType),
                resolve: async () => {
                    const companies = await CompanyModel.find();
                    return companies;
                }
            }
        }
    })
});
