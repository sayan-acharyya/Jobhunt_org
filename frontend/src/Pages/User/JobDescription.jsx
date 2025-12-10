import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setSingleJob } from "@/redux/jobSlice";
import { toast } from "sonner";

const JobDescription = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);
  const { singleJob } = useSelector((store) => store.job);

  const params = useParams();
  const jobId = params.id;

  const [isApplying, setIsApplying] = useState(false);

  const handleBack = () => {
    window.history.back();
  };

  // 🟣 Fetch job details
  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/v1/job/get/${jobId}`,
          { withCredentials: true }
        );
        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleJob();
  }, [jobId, dispatch]);

  // 🟢 Compute isApplied dynamically
  const isApplied = singleJob?.applications?.some(
    (application) => application.applicant === user?._id
  );

  // 🟠 Apply Job Function
  const applyJobHandler = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/v1/application/apply/${jobId}`, { withCredentials: true });
      console.log(res.data);

      if (res.data.success) {
        setIsApplying(true);
        const updatedSingleJob = { ...singleJob, applications: [...singleJob.applications, { applicant: user?._id }] }
        dispatch(setSingleJob(updatedSingleJob)); // helps us to real time UI update
        toast.success(res.data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f3e8ff] via-[#f9f9ff] to-[#e3f2fd] relative overflow-hidden">
      {/* Background design */}
      <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/uploads/geometry2.png')] opacity-10"></div>
      <div className="absolute top-20 -left-20 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30"></div>

      {/* Main content */}
      <div className="relative max-w-6xl mx-auto py-16 px-4">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            onClick={handleBack}
            variant="outline"
            className="flex items-center gap-2 border-gray-300 text-gray-700 hover:bg-gray-100 rounded-lg bg-white/70 backdrop-blur-md shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </div>

        {/* Job Info Card */}
        <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h1 className="font-extrabold text-3xl text-gray-800 tracking-tight">
                {singleJob?.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 mt-4">
                <Badge className="text-blue-700 font-semibold border border-blue-200 bg-blue-50 px-3 py-1 rounded-full shadow-sm">
                  {singleJob?.position} Positions
                </Badge>
                <Badge className="text-[#F83002] font-semibold border border-red-200 bg-red-50 px-3 py-1 rounded-full shadow-sm">
                  {singleJob?.jobType}
                </Badge>
                <Badge className="text-[#7209b7] font-semibold border border-purple-200 bg-purple-50 px-3 py-1 rounded-full shadow-sm">
                  {singleJob?.salary} LPA
                </Badge>
              </div>
            </div>

            <Button
              onClick={isApplied || isApplying ? null : applyJobHandler}
              disabled={isApplied || isApplying}
              className={`px-6 py-2 text-white font-semibold rounded-xl shadow-md transition-all duration-200 ${isApplied
                ? "bg-gray-400 cursor-not-allowed"
                : isApplying
                  ? "bg-purple-400 cursor-wait"
                  : "bg-purple-600 hover:bg-purple-700 hover:shadow-lg"
                }`}
            >
              {isApplied
                ? "Already Applied"
                : isApplying
                  ? "Applying..."
                  : "Apply Now"}
            </Button>
          </div>
        </div>

        {/* Description Card */}
        <div className="bg-white/90 backdrop-blur-md mt-8 p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-200">
          <h1 className="border-b-2 border-gray-200 font-semibold text-xl text-gray-700 pb-3">
            Job Description
          </h1>

          <div className="mt-6 space-y-3 text-gray-800 leading-relaxed">
            <h1 className="font-bold text-lg my-1">
              Role:{" "}
              <span className="pl-4 font-normal text-gray-700">
                {singleJob?.title}
              </span>
            </h1>
            <h1 className="font-bold text-lg my-1">
              Location:{" "}
              <span className="pl-4 font-normal text-gray-700">
                {singleJob?.location}
              </span>
            </h1>
            <h1 className="font-bold text-lg my-1">
              Description:{" "}
              <span className="pl-4 font-normal text-gray-700">
                {singleJob?.description}
              </span>
            </h1>
            <h1 className="font-bold text-lg my-1">
              Requirements:{" "}
              <span className="pl-4 font-normal text-gray-700">
                {singleJob?.requirements}
              </span>
            </h1>
            <h1 className="font-bold text-lg my-1">
              Experience:{" "}
              <span className="pl-4 font-normal text-gray-700">
                {singleJob?.experienceLevel}+ yrs
              </span>
            </h1>
            <h1 className="font-bold text-lg my-1">
              Salary:{" "}
              <span className="pl-4 font-normal text-gray-700">
                {singleJob?.salary} LPA
              </span>
            </h1>
            <h1 className="font-bold text-lg my-1">
              Total Applicants:{" "}
              <span className="pl-4 font-normal text-gray-700">
                {singleJob?.applications?.length}
              </span>
            </h1>
            <h1 className="font-bold text-lg my-1">
              Posted Date:{" "}
              <span className="pl-4 font-normal text-gray-700">
                {singleJob?.createdAt?.split("T")[0]}
              </span>
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDescription;
