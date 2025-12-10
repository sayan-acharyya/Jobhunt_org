import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

const Job = ({ job }) => {
  const navigate = useNavigate();
  const applyJobHandler = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/v1/application/apply/${job._id}`, { withCredentials: true });


      if (res.data.success) {
        toast.success(res.data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  }

  
  return (
    <div className="max-w-md mx-auto bg-white border border-gray-100 rounded-2xl shadow-lg p-6 overflow-hidden">
      {/* Top section */}
      <div className="flex items-center justify-between text-gray-500 text-sm">
        <p>{daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}</p>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full border-gray-200 hover:bg-gray-50"
        >
          <Bookmark className="w-4 h-4 text-gray-600" />
        </Button>
      </div>

      {/* Company info */}
      <div className="flex items-center gap-3 mt-4">
        <Avatar className="w-12 h-12 border border-gray-200">
          <AvatarImage src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY-CR7b96Q3wjhmJ45l5QcUmYYS62VEJjR6w&s" />
        </Avatar>
        <div>
          <h1 className="text-lg font-semibold text-gray-800">
            {job?.company?.name}
          </h1>
          <p className="text-sm text-gray-500">{job?.location}</p>
        </div>
      </div>

      {/* Job info */}
      <div className="mt-4">
        <h2 className="text-xl font-bold text-gray-900">
          {job?.title}
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {job?.description}
        </p>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <Badge className="text-blue-700 font-semibold border border-blue-200 bg-blue-50 px-3 py-1">
          {job?.position} Positions
        </Badge>
        <Badge className="text-[#F83002] font-semibold border border-red-200 bg-red-50 px-3 py-1">
          {job?.jobType}
        </Badge>
        <Badge className="text-[#7209b7] font-semibold border border-purple-200 bg-purple-50 px-3 py-1">
          {job?.salary}LPA
        </Badge>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3 mt-5">
        <Button
          variant="outline"
          onClick={() => navigate(`/description/${job?._id}`)}
          className="rounded-full border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white transition-all"
        >
          Details
        </Button>
        <Button
          onClick={applyJobHandler}
          className="rounded-full bg-purple-600 hover:bg-purple-700 text-white">
          Apply Now
        </Button>
      </div>
    </div>
  );
};

export default Job;
