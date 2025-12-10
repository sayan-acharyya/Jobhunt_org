import React, { useState } from 'react'

import { useNavigate } from 'react-router-dom'
import axios from 'axios'

import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import Navbar from '@/components/shared/Navbar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { setSingleCompany } from '@/redux/companySlice'

const CompanyCreate = () => {


    const navigate = useNavigate();
    const [companyName, setCompanyName] = useState("");
    const dispatch = useDispatch();
    const registerNewCompany = async () => {
        try {
            const res = await axios.post("http://localhost:8000/api/v1/company/register", { CompanyName:companyName }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });
            if (res?.data?.success) {
                dispatch(setSingleCompany(res.data.company));
                toast.success(res.data.message);
                const companyId = res?.data?.company?._id;     
                navigate(`/admin/companies/${companyId}`);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }  
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
            <Navbar />
            <div className="max-w-4xl mx-auto mt-16 bg-white p-10 rounded-2xl shadow-lg border border-purple-100">
                <div className="mb-10">
                    <h1 className="font-bold text-3xl text-purple-700 mb-2">Your Company Name</h1>
                    <p className="text-gray-500 text-base">
                        What would you like to give your company name? You can change this later.
                    </p>
                </div>

                <div className="space-y-3">
                    <Label className="text-purple-700 font-medium">Company Name</Label>
                    <Input
                        type="text"
                        className="my-2 h-11 border-2 border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-300 rounded-xl transition-all duration-200 placeholder:text-gray-400"
                        placeholder="Enter Company name here..."
                        onChange={(e) => setCompanyName(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-4 mt-10">
                    <Button
                        variant="outline"
                        onClick={() => navigate("/admin/companies")}
                        className="px-6 py-2 rounded-xl border-2 border-purple-300 text-purple-700 hover:bg-purple-100 transition-all duration-200 font-medium"
                    >
                        Cancel
                    </Button>
                    <Button
                        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 font-medium"
                    onClick={registerNewCompany}
                    >
                        Continue
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default CompanyCreate
