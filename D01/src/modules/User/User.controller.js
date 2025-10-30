import mongoose from "mongoose";
import { UserModel } from "../../../DB/models/User.model.js";

export const addUser = async (req, res) => {
    try {
        const {firstName, lastName, age, companyId} = req.body;

        if(!mongoose.Types.ObjectId.isValid(companyId)) return res.status(400).json({message: "Invalid company ID format"});

        const addedUser = await UserModel.insertOne({firstName, lastName, age, companyId});

        if(!addedUser) return res.status(500).json({message: "Failed to add user"});
        
        res.status(201).json({
            message: "User added successfully",
            user: addedUser
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


export const deleteUser = async (req, res) => {
    try {
        const {id} = req.body;

        if(!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({message: "Invalid ID format"});

        const existedUser = await UserModel.findById(id);

        if(!existedUser) return res.status(404).json({message: "User not found"});

        const deletedUser = await UserModel.deleteOne({_id: id});

        if(!deletedUser.deletedCount) return res.status(500).json({message: "Failed to delete user"});
        
        res.status(200).json({message: "User deleted successfully"});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


export const updateUser = async (req, res) => {
    try {
        const {id, firstName, lastName, age, companyId} = req.body;

        if(!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({message: "Invalid ID format"});
        if(!mongoose.Types.ObjectId.isValid(companyId)) return res.status(400).json({message: "Invalid company ID format"});

        const existedUser = await UserModel.findById(id);

        if(!existedUser) return res.status(404).json({message: "User not found"});

        const updatedUser = await UserModel.findByIdAndUpdate(id, {firstName, lastName, age, companyId}, {new: true});
        
        if(!updatedUser) return res.status(500).json({message: "Failed to update user"});
        
        res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};