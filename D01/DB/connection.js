import mongoose from "mongoose";

export const connectDB = async () => {
    mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('DB connected'))
    .catch((err) => console.log('Error in DB connection', err));
};