import mongoose, { Schema, model } from 'mongoose';

const CompanySchema = new Schema({
    name: {
        type: String
    }
});

export const CompanyModel = mongoose.models.Company || model('Company', CompanySchema);