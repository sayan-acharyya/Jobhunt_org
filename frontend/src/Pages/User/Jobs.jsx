// import React, { useState, useMemo, useEffect } from "react";
// import Navbar from "@/components/shared/Navbar";
// import FilterCard from "@/components/FilterCard";
// import Job from "@/components/Job";
// import JobHuntFooter from "@/components/shared/Footer";
// import { useDispatch, useSelector } from "react-redux";
// import { Search } from "lucide-react";
// import useGetAllJobs from "@/hooks/useGetAllJobs";
// import { setSearchedQuery } from "@/redux/jobSlice";

// const Jobs = () => {
//   // const { allJobs } = useSelector((store) => store.job);
//   // const [searchTerm, setSearchTerm] = useState("");

//   // // 🟣 Filter jobs based on search
//   // const filteredJobs = useMemo(() => {
//   //   if (!searchTerm.trim()) return allJobs;

//   //   const lowerSearch = searchTerm.toLowerCase();
//   //   return allJobs?.filter(
//   //     (job) =>
//   //       job?.title?.toLowerCase().includes(lowerSearch) ||
//   //       job?.company?.name?.toLowerCase().includes(lowerSearch) ||
//   //       job?.location?.toLowerCase().includes(lowerSearch)
//   //   );
//   // }, [allJobs, searchTerm]);

//   const { allJobs, searchedQuery } = useSelector(store => store.job);
//   const [filterJobs, setFilterJobs] = useState(allJobs);

//   useEffect(() => {
//     if (searchedQuery) {
//       const filteredJobs = allJobs.filter((job) => {
//         return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//           job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//           job.location.toLowerCase().includes(searchedQuery.toLowerCase())
//       })
//       setFilterJobs(filteredJobs)
//     } else {
//       setFilterJobs(allJobs)
//     }
//   }, [allJobs, searchedQuery]);
//   useGetAllJobs();

//   const dispatch = useDispatch();
//   useEffect(() => {
//     return () => {
//       dispatch(setSearchedQuery(""));
//     }
//   }, [])

//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50">
//       {/* Navbar */}
//       <Navbar />

//       {/* Main content */}
//       <div className="flex-1 w-full px-4 md:px-8 mt-6">
//         <div className="flex flex-col md:flex-row gap-6">
//           {/* Left Sidebar (Filter) */}
//           <div className="w-full md:w-1/4 lg:w-[22%]">
//             <FilterCard />
//           </div>

//           {/* Right Section (Job Cards + Search Bar) */}
//           <div className="flex-1 flex flex-col">
//             {/* 🔍 Search Bar */}
//             {/* <div className="relative mb-6 w-full">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder="Search by job title, company, or location..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-700 shadow-sm"
//               />
//             </div> */}

//             {/* Job Cards */}
//             {filterJobs?.length === 0 ? (
//               <span className="text-gray-500 text-lg">
//                 No jobs found matching your search.
//               </span>
//             ) : (
//               <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {filterJobs?.map((item, index) => (
//                   <Job key={index} job={item} />
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="mt-10">
//         <JobHuntFooter />
//       </div>
//     </div>
//   );
// };

// export default Jobs;
import React, { useState, useEffect } from "react";
import Navbar from "@/components/shared/Navbar";
import FilterCard from "@/components/FilterCard";
import Job from "@/components/Job";
import JobHuntFooter from "@/components/shared/Footer";
import { useDispatch, useSelector } from "react-redux";
import { Search } from "lucide-react";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { setSearchedQuery } from "@/redux/jobSlice";
import { motion } from 'framer-motion';

const Jobs = () => {
  const { allJobs, searchedQuery } = useSelector(store => store.job);
  const [filterJobs, setFilterJobs] = useState(allJobs);
  const dispatch = useDispatch();

  useGetAllJobs();

  // Filter job list when search changes
  useEffect(() => {
    if (searchedQuery.trim() !== "") {
      const filtered = allJobs.filter(job =>
        job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchedQuery.toLowerCase())
      );
      setFilterJobs(filtered);
    } else {
      setFilterJobs(allJobs);
    }
  }, [allJobs, searchedQuery]);

  // Clear search on component unmount
  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <div className="flex-1 w-full px-4 md:px-8 mt-6">
        <div className="flex flex-col md:flex-row gap-6">

          {/* Left Sidebar (Filter) */}
          <div className="w-full md:w-1/4 lg:w-[22%]">
            <FilterCard />
          </div>

          {/* Right Section (Search Bar + Job Cards) */}
          <div className="flex-1 flex flex-col">

            {/* 🔍 Search Bar (Right Side Only) */}
            <div className="relative mb-6 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by job title, company, or location..."
                value={searchedQuery}
                onChange={(e) => dispatch(setSearchedQuery(e.target.value))}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl 
                  focus:outline-none focus:ring-2 focus:ring-purple-500 
                  focus:border-purple-500 text-gray-700 shadow-sm"
              />
            </div>

            {/* Job Cards */}
            {filterJobs?.length === 0 ? (
              <span className="text-gray-500 text-lg">
                No jobs found matching your search.
              </span>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterJobs.map((item, index) => (
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                    key={index}>
                    <Job job={item} />
                  </motion.div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-10">
        <JobHuntFooter />
      </div>
    </div>
  );
};

export default Jobs;
