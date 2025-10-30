import mongoose, { Schema, model } from "mongoose";

const UserSchema = new Schema({
    firstName: {
        type: String
    },
    lastName: {
        type: String
    },
    age: {
        type: Number
    },
    companyId: {
        type: String
    }
});

export const UserModel = mongoose.models.User || model('User', UserSchema);