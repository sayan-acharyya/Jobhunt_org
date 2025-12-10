import React from 'react'
import LatestJobCard from '../components/LatestJobCard'
import { useSelector } from 'react-redux'

 

const Latestjob = () => {
    const {allJobs} = useSelector(store=>store.job);
     
    
    return (
        <section className="w-full py-5">
            {/* Section Header */}
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                    Latest & Top <span className="text-blue-600">Job Openings</span>
                </h2>
                <p className="text-gray-500 mt-2 text-lg">
                    Discover thousands of new job opportunities waiting for you.
                </p>
            </div>

            {/* Job Cards Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-6">
                {allJobs.slice(0,6).map((item, index) => (
                    <LatestJobCard key={index} job={item}/>
                ))}
            </div>
        </section>
    )
}

export default Latestjob
