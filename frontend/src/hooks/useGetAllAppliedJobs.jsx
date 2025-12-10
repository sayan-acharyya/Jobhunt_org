import React, { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setAllAppliedJobs } from '@/redux/jobSlice';

const useGetAllAppliedJobs = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchAppliedJobs = async () => {
            try {
                const res = await axios.get("http://localhost:8000/api/v1/application/get",{withCredentials:true});
                if(res.data.success){   
                    dispatch(setAllAppliedJobs(res.data.application))
                }
            } catch (error) {
                console.log(error);
                
            }
        }
        fetchAppliedJobs();
    }, [])
}

export default useGetAllAppliedJobs;