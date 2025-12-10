import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./utills/db.js";
import userRouter from "./routes/user.router.js"
import companyRouter from "./routes/company.router.js";
import jobRouter from "./routes/job.router.js";
import applicationRoute from "./routes/application.route.js"

dotenv.config();

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use(
    cors({
        origin: process.env.FRONTENT_URL,
        credentials: true,
    })
);

//all API
app.use("/api/v1/user", userRouter);
app.use("/api/v1/company", companyRouter);
app.use("/api/v1/job", jobRouter);
app.use("/api/v1/application", applicationRoute);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    connectDB();
    console.log(`✅ Server running on port ${PORT}`);
});
