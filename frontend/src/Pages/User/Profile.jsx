import React, { useState } from "react";
import Navbar from "@/components/shared/Navbar";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Contact, Mail, Pen } from "lucide-react";
import AppliedJobTable from "@/components/AppliedJobTable";
import UpdateProfileDialog from "@/components/UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAllAppliedJobs from "@/hooks/useGetAllAppliedJobs";

const skills = ["C++", "Java", "Python", "Web Development"];
const isResume = true;
const Profile = () => {
  useGetAllAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector(store => store.auth);


  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm my-8 p-8">
        {/* Top Section */}
        <div className="flex flex-wrap justify-between items-center gap-6">
          <div className="flex items-center gap-5">
            <Avatar className="h-24 w-24 border-2 border-purple-300 shadow-sm">
              <AvatarImage src={user?.profile?.profilePhoto || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrJ2R9O5THIdzGHJl3RjnK2Bxzj20iYSsMQA&s"} />
            </Avatar>
            <div>
              <h1 className="font-semibold text-2xl text-gray-800">{user?.fullname}</h1>
              <p className="text-gray-500 max-w-md text-sm">
                {user?.profile?.bio}
              </p>
            </div>
          </div>

          <Button
            onClick={() => setOpen(true)}
            variant="outline"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-400 transition-all duration-300"
          >
            <Pen className="w-4 h-4 text-purple-600" />
            Edit
          </Button>
        </div>

        {/* Contact Info */}
        <div className="my-6 space-y-2">
          <div className="flex items-center gap-3 text-gray-700">
            <Mail className="text-purple-500 w-5 h-5" />
            <span className="text-sm md:text-base">{user?.email}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <Contact className="text-purple-500 w-5 h-5" />
            <span className="text-sm md:text-base">+91 {user?.phoneNumber}</span>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <h2 className="font-bold text-gray-800 mb-2">Skills:</h2>
          <div className="flex flex-wrap gap-2">
            {user?.profile?.skills.length !== 0 ? (
              user?.profile?.skills.map((item, index) => (
                <Badge
                  key={index}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-3 py-1 rounded-full"
                >
                  {item}
                </Badge>
              ))
            ) : (
              <span className="text-gray-500">NA</span>
            )}
          </div>
        </div>

        {/* Resume Section */}
        <div className="flex items-center gap-3">
          <Label className="text-md font-bold text-gray-800">Resume:</Label>
          {isResume ? (
            <a
              href={user.profile.resume}
              target="blank"
              rel="noopener noreferrer"
              className="text-blue-600 cursor-pointer hover:underline hover:text-blue-500 text-sm md:text-base"
            >
              {user?.profile?.resumeOriginalName}
            </a>
          ) : (
            <span className="text-gray-500">NA</span>
          )}
        </div>
      </div>

      {/* Applied Job Section */}
      <div className="max-w-7xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm mb-8 p-8">
        <h1 className="text-xl font-bold text-gray-800 mb-4">Applied <span className="text-purple-600">Job</span></h1>
        {/* application table */}
        <AppliedJobTable />
      </div>
      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
