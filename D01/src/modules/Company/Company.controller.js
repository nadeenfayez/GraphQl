import mongoose from "mongoose";
import { CompanyModel } from "../../../DB/models/Company.model.js";

export const addCompany = async (req, res) => {
    try {
        const {name} = req.body;

        const addedCompany = await CompanyModel.insertOne({name});

        if(!addedCompany) return res.status(500).json({message: "Failed to add company"});
        
        res.status(201).json({
            message: "Company added successfully",
            company: addedCompany
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


export const deleteCompany = async (req, res) => {
    try {
        const {id} = req.body;

        if(!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({message: "Invalid ID format"});

        const existedCompany = await CompanyModel.findById(id);

        if(!existedCompany) return res.status(404).json({message: "Company not found"});

        const deletedCompany = await CompanyModel.deleteOne({_id: id});

        if(!deletedCompany.deletedCount) return res.status(500).json({message: "Failed to delete company"});
        
        res.status(200).json({message: "Company deleted successfully"});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


export const updateCompany = async (req, res) => {
    try {
        const {id, name} = req.body;

        if(!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({message: "Invalid ID format"});

        const existedCompany = await CompanyModel.findById(id);

        if(!existedCompany) return res.status(404).json({message: "Company not found"});

        const updatedCompany = await CompanyModel.findByIdAndUpdate(id, {name}, {new: true});
        
        if(!updatedCompany) return res.status(500).json({message: "Failed to update company"});
        
        res.status(200).json({
            message: "Company updated successfully",
            company: updatedCompany
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};