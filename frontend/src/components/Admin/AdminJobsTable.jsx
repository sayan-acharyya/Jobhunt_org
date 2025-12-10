import React, { useEffect, useState } from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Delete, Edit2, Eye, MoreHorizontal, Trash } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import { setAllAdminJobs } from '@/redux/jobSlice'
import axios from 'axios'

const AdminJobsTable = () => {
    const { allAdminJobs, searchJobByText } = useSelector(store => store.job);

    const [filterJobs, setFilterJobs] = useState(allAdminJobs);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    useEffect(() => {

        const filteredJobs = allAdminJobs.filter((job) => {
            if (!searchJobByText) {
                return true;
            };
            return job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) || job?.company?.name.toLowerCase().includes(searchJobByText.toLowerCase());

        });
        setFilterJobs(filteredJobs);
    }, [allAdminJobs, searchJobByText])

    //delete job 
    const handleDelete = async (jobId) => {
        try {
            const res = await axios.delete("http://localhost:8000/api/v1/job/delete", {
                data: { id: jobId },
                withCredentials: true,
            });

            if (res.data.success) {
                toast.success("Job deleted successfully");
                const updatedJobs = allAdminJobs.filter(job => job._id !== jobId);
                dispatch(setAllAdminJobs(updatedJobs)); // update redux state
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete job");
        }
    };
    return (
        <div className="rounded-2xl border border-gray-200 bg-white shadow-md overflow-hidden">
            <Table>

                <TableHeader className="bg-gray-50">
                    <TableRow>
                        <TableHead className="text-gray-700 font-semibold">Company Name</TableHead>
                        <TableHead className="text-gray-700 font-semibold">Role</TableHead>
                        <TableHead className="text-gray-700 font-semibold">Date</TableHead>
                        <TableHead className="text-right text-gray-700 font-semibold">Action</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {filterJobs.map((job) => (
                        <TableRow
                            key={job._id}
                            className="hover:bg-gray-50 transition-all duration-200"
                        >
                            <TableCell className="font-medium text-gray-800">
                                {job.company?.name}
                            </TableCell>
                            <TableCell className="text-gray-700">{job.title}</TableCell>
                            <TableCell className="text-gray-500">
                                {job.createdAt.split('T')[0]}
                            </TableCell>
                            <TableCell className="text-right">
                                <Popover>
                                    <PopoverTrigger>
                                        <MoreHorizontal className="cursor-pointer text-gray-600 hover:text-gray-900 transition" />
                                    </PopoverTrigger>
                                    <PopoverContent className="w-36 p-2">
                                        <div
                                            onClick={() => navigate(`/admin/jobs/${job._id}`)}
                                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-100 cursor-pointer transition"
                                        >
                                            <Edit2 className="w-4 text-blue-600" />
                                            <span>Edit</span>
                                        </div>
                                        <div
                                            onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-green-100 cursor-pointer transition"
                                        >
                                            <Eye className="w-4 text-green-600" />
                                            <span>Applicants</span>
                                        </div>
                                        <div
                                            onClick={() => handleDelete(job._id)}
                                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-red-100 cursor-pointer transition"
                                        >
                                            <Trash className="w-4 text-red-600" />
                                            <span>Delete</span>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

export default AdminJobsTable
