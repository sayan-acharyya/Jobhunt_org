import ApplicantsTable from '@/components/Admin/ApplicantsTable'
import Navbar from '@/components/shared/Navbar'
import { setApplicants } from '@/redux/applicationSliuce'
import axios from 'axios'
import { ArrowLeft } from 'lucide-react'

import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'

const Applicants = () => {
    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();
    const { applicants } = useSelector(store => store.application);

    useEffect(() => {
        const fetchAllApplicants = async () => {
            try {
                const res = await axios.get(`http://localhost:8000/api/v1/application/${params.id}/applicants`, { withCredentials: true });
                dispatch(setApplicants(res.data.job))

            } catch (error) {
                console.log(error);

            }
        }
        fetchAllApplicants();
    }, []);

    return (
        <div>
            <Navbar />
            <div className='max-w-7xl mx-auto'>
                <h1 className='font-bold text-xl my-5 flex gap-2 items-center'>
                    <ArrowLeft className='p-1 rounded-full hover:bg-gray-200 duration-200 ' size={30} onClick={() => { navigate("/admin/jobs") }} />
                    Applicants ({applicants?.applications?.length})
                </h1>
                <ApplicantsTable />
            </div>
        </div>
    )
}

export default Applicants