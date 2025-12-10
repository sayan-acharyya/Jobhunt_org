import React from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '../ui/table'
import { MoreHorizontal } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { toast } from 'sonner'

const shortlistingStatus = ['Accepted', 'Rejected']

const ApplicantsTable = () => {

    const { applicants } = useSelector(store => store.application);


    const statusHandler = async (status, id) => {
        console.log('called');
        try {
            axios.defaults.withCredentials = true;
            const res = await axios.post(`http://localhost:8000/api/v1/application/status/${id}/update`, { status });
            console.log(res);
            if (res.data.success) {
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response.data.message);
        }
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold mb-4">Applicants Overview</h2>
            <Table>
                <TableCaption>A list of your recent applied users</TableCaption>
                <TableHeader>
                    <TableRow className="bg-gray-50 hover:bg-gray-100">
                        <TableHead className="font-semibold">Full Name</TableHead>
                        <TableHead className="font-semibold">Email</TableHead>
                        <TableHead className="font-semibold">Contact</TableHead>
                        <TableHead className="font-semibold">Resume</TableHead>
                        <TableHead className="font-semibold">Date</TableHead>
                        <TableHead className="text-right font-semibold">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        applicants && applicants?.applications?.map((item) => (
                            <TableRow
                                key={item._id}
                                className="hover:bg-gray-50 transition-all"
                            >
                                <TableCell className="font-medium">{item?.applicant?.fullname}</TableCell>
                                <TableCell>{item?.applicant?.email}</TableCell>
                                <TableCell>{item?.applicant?.phoneNumber}</TableCell>
                                <TableCell>
                                    {
                                        item.applicant?.profile?.resume ?
                                            <a
                                                className="text-blue-600 underline hover:text-blue-800"
                                                href={item?.applicant?.profile?.resume}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {item?.applicant?.profile?.resumeOriginalName}
                                            </a>
                                            : <span className="text-gray-500">NA</span>
                                    }
                                </TableCell>
                                <TableCell>{item?.applicant.createdAt.split("T")[0]}</TableCell>
                                <TableCell className="text-right">
                                    <Popover>
                                        <PopoverTrigger>
                                            <Button variant="ghost" size="sm" className="rounded-full hover:bg-gray-200">
                                                <MoreHorizontal />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-36 p-2 rounded-xl shadow-md">
                                            {
                                                shortlistingStatus.map((status, index) => (
                                                    <div
                                                        onClick={() => statusHandler(status, item?._id)}
                                                        key={index}
                                                        className={`flex items-center gap-2 p-2 rounded-md 
                                                                     ${status === 'Accepted' ? "hover:bg-green-200 text-green-500 font-semibold" : "hover:bg-red-200 text-red-500 font-semibold"} 
                                                                 cursor-pointer`}
                                                    >
                                                        {status}
                                                    </div>
                                                ))
                                            }
                                        </PopoverContent>
                                    </Popover>
                                </TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>

            </Table>
        </div>
    )
}

export default ApplicantsTable;
