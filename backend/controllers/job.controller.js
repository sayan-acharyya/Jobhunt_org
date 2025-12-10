import { Company } from "../models/company.model.js";
import { Job } from "../models/job.model.js";

// admin post krega job
export const postJob = async (req, res) => {
    try {
        const {
            title,
            description,
            requirements,
            salary,
            location,
            jobType,
            experience,
            position,
            companyId,
        } = req.body;

        const userId = req.id;

        // 🔹 Basic validation (companyId optional now)
        if (!title || !description || !requirements || !salary || !location || !jobType || !experience || !position) {
            return res.status(400).json({
                message: "Something is missing.",
                success: false,
            });
        }

        // ✅ Prepare job data safely
        const jobData = {
            title,
            description,
            requirements: requirements.split(","),
            salary: Number(salary),
            location,
            jobType,
            experienceLevel: experience,
            position,
            created_by: userId,
        };

        // ✅ Only assign company if it’s a valid ObjectId string
        if (companyId && companyId.trim() !== "") {
            jobData.company = companyId;
        }

        // 🟣 Create job
        const job = await Job.create(jobData);

        return res.status(201).json({
            message: "New job created successfully.",
            job,
            success: true,
        });
    } catch (error) {
        console.error("Error creating job:", error);
        return res.status(500).json({
            message: "Internal server error.",
            success: false,
        });
    }
};

// student k liye
export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
            ]
        };
        const jobs = await Job.find(query).populate({
            path: "company"
        }).sort({ createdAt: -1 });
        if (!jobs) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
// student
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId)
            .populate({
                path: "applications"
            });
        if (!job) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({ job, success: true });
    } catch (error) {
        console.log(error);
    }
}
// admin kitne job create kra hai abhi tk
export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate({
            path: 'company',
            createdAt: -1
        });
        if (!jobs) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
// DELETE JOB
export const deleteJob = async (req, res) => {
    try {
        const { id } = req.body; // job id from request body

        if (!id) {
            return res.status(400).json({
                message: "Job ID is required.",
                success: false,
            });
        }

        const job = await Job.findByIdAndDelete(id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false,
            });
        }

        return res.status(200).json({
            message: "Job deleted successfully.",
            success: true,
        });
    } catch (error) {
        console.error("Error deleting job:", error);
        return res.status(500).json({
            message: "Internal server error.",
            success: false,
        });
    }
};

// UPDATE JOB
export const updateJob = async (req, res) => {
    try {
        const { id } = req.params; // Job ID from params
        const {
            title,
            description,
            requirements,
            salary,
            location,
            jobType,
            experience,
            position,
            companyId,
        } = req.body;

        // Build update data safely
        const updateData = {
            title,
            description,
            requirements: requirements ? requirements.split(",") : [],
            salary: Number(salary),
            location,
            jobType,
            experienceLevel: experience,
            position,
        };

        // Only add company if it's a valid ObjectId string
        if (companyId && companyId.trim() !== "") {
            updateData.company = companyId;
        }

        const updatedJob = await Job.findByIdAndUpdate(id, updateData, { new: true });

        if (!updatedJob) {
            return res.status(404).json({
                message: "Job not found.",
                success: false,
            });
        }

        return res.status(200).json({
            message: "Job updated successfully.",
            job: updatedJob,
            success: true,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal server error.",
            success: false,
        });
    }
};

