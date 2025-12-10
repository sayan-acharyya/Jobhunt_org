import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { deleteJob, getAdminJobs, getAllJobs, getJobById, postJob, updateJob } from "../controllers/job.controller.js";


const router = express.Router();

router.post("/post", isAuthenticated, postJob);
router.get("/get", getAllJobs);
router.get("/getadminjobs", isAuthenticated, getAdminJobs);
router.get("/get/:id", isAuthenticated, getJobById);
router.delete('/delete', isAuthenticated, deleteJob);
router.put("/update/:id", isAuthenticated, updateJob);
export default router;