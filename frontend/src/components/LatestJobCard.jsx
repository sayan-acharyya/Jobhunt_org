import React from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'
import { Briefcase, MapPin } from 'lucide-react'

const LatestJobCard = ({job}) => {
    const navigate = useNavigate();

    return (
        <div
            // onClick={() => navigate(`/description/${job._id}`)}
            className="p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-gray-100 cursor-pointer group"
        >
            {/* Company Info */}
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h1 className="font-semibold text-lg text-gray-800 group-hover:text-blue-600 transition-colors">
                        {/* {job?.company?.name} */}
                         {job?.company?.name}
                    </h1>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                        <MapPin size={14} /> {job?.location}
                    </div>
                </div>

                {/* Company Logo (Optional Placeholder) */}
                <img
                    src="https://www.logo.wine/a/logo/Google/Google-Logo.wine.svg"
                    alt="company-logo"
                    className="w-10 h-10 object-contain"
                />
            </div>

            {/* Job Title & Description */}
            <div>
                <h2 className="font-bold text-xl text-gray-900 mb-1">
                    {/* {job?.title} */}
                   {job?.title}
                </h2>
                <p className="text-sm text-gray-600 line-clamp-2">
                    {job?.description}
                   
                </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 mt-4">
                <Badge className="text-blue-700 font-semibold border border-blue-200 bg-blue-50">
                   {job?.position} Positions
                </Badge>
                <Badge className="text-[#F83002] font-semibold border border-red-200 bg-red-50">
                     {job?.jobType}
                </Badge>
                <Badge className="text-[#7209b7] font-semibold border border-purple-200 bg-purple-50">
                     {job?.salary} LPA
                </Badge>
            </div>

            {/* Bottom Section */}
            <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Briefcase size={15} />
                   {job?.experienceLevel}+ Years Experience
                </div>
                <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5 py-1"
                     onClick={()=> navigate(`/description/${job?._id}`)}
                >
                    See Details
                </Button>
            </div>
        </div>
    )
}

export default LatestJobCard;
