import { Company } from "../models/company.model.js";
import cloudinary from "../utills/cloudinary.js";
import getDataUri from "../utills/datauri.js";
import { Job } from "../models/job.model.js";


export const registerCompany = async (req, res) => {
    try {
        const { CompanyName } = req.body;
        if (!CompanyName) {
            return res.status(400).json({
                success: false,
                message: "Company name is required"
            })
        }

        let company = await Company.findOne({ name: CompanyName });
        if (company) {
            return res.status(400).json({
                success: false,
                message: "Company with this name is already exists"
            })
        }

        company = await Company.create({
            name: CompanyName,
            userId: req.id
        })

        return res.status(201).json({
            success: true,
            message: "Company registered successfully.",
            company
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "error in registerCompany"
        })

    }
}

export const getCompany = async (req, res) => {
    try {
        const userId = req.id; //loggedin user id
        const companies = await Company.find({ userId });
        if (!companies) {
            return res.status(404).json({
                success: false,
                message: "Companies not found."
            })
        }

        return res.status(200).json({
            success: true,
            companies
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: true,
            message: "Error in getCompany."
        })
    }
}

export const getCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findById(companyId);

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found."
            })
        }

        return res.status(200).json({
            success: true,
            company
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: true,
            message: "error in getCompanyById"
        })

    }
}

export const updateCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body;
 
        const file = req.file;
        // idhar cloudinary ayega
        const fileUri = getDataUri(file);
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
        const logo = cloudResponse.secure_url;
    
        const updateData = { name, description, website, location, logo };

        const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }
        return res.status(200).json({
            message:"Company information updated.",
            success:true
        })

    } catch (error) {
        console.log(error);
    }
}

export const deleteCompany = async (req, res) => {
    try {
        const companyId = req.params.id;

        // 1️⃣ Find the company
        const company = await Company.findById(companyId);
        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found.",
            });
        }

        // 2️⃣ Delete all jobs related to that company
        await Job.deleteMany({ company: companyId });

        // 3️⃣ Delete the company itself
        await Company.findByIdAndDelete(companyId);

        return res.status(200).json({
            success: true,
            message: "Company and all related jobs deleted successfully.",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Error in deleteCompany.",
        });
    }
};





