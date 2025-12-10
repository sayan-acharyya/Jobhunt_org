import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import Navbar from '@/components/shared/Navbar'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import AdminJobsTable from '@/components/Admin/AdminJobsTable'
import { BriefcaseBusiness, Building2 } from 'lucide-react'
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs'
import { setSearchJobByText } from '@/redux/jobSlice'

const AdminJobs = () => {
    useGetAllAdminJobs();
    const [input, setInput] = useState("")
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(setSearchJobByText(input))
    }, [input])

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
            <Navbar />
            <div className="max-w-6xl mx-auto px-4 py-10">
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-100 p-3 rounded-xl shadow-sm">
                            <BriefcaseBusiness className="text-purple-700 h-6 w-6" />
                        </div>
                        <h1 className="text-3xl font-bold text-purple-800 tracking-tight">
                            Manage Job Listing
                        </h1>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <Input
                            className="sm:w-72 w-full shadow-sm border-gray-300 focus:ring-2 focus:ring-blue-500"
                            placeholder="Search by job title or role"
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <Button
                            onClick={() => navigate("/admin/jobs/create")}
                            className="bg-purple-600 hover:bg-purple-700 transition-all shadow-md"
                        >
                            + New Job
                        </Button>
                    </div>
                </div>

                {/* Jobs Table */}
                <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 border border-gray-100">
                    <AdminJobsTable />
                </div>
            </div>
        </div>
    )
}

export default AdminJobs
