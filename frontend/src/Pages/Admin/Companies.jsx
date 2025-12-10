import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '@/components/shared/Navbar'
import CompaniesTable from '@/components/Admin/CompaniesTable'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import useGetAllCompinies from '@/hooks/useGetAllCompinies'
import { Building2, PlusCircle } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { setSearchCompanyByText } from '@/redux/companySlice'

const Companies = () => {
    useGetAllCompinies();
    const navigate = useNavigate();
    const [input, setInput] = useState("");
    const dispatch = useDispatch();

    
    
    useEffect(() => {
        dispatch(setSearchCompanyByText(input));
    }, [input]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
            <Navbar />

            <div className="max-w-6xl mx-auto px-6 py-10">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-5">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-100 p-3 rounded-xl shadow-sm">
                            <Building2 className="text-purple-700 h-6 w-6" />
                        </div>
                        <h1 className="text-3xl font-bold text-purple-800 tracking-tight">
                            Manage Companies
                        </h1>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <Input
                            placeholder="Search by company name..."
                            className="w-full sm:w-72 border-2 border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-300 rounded-xl placeholder:text-gray-400 transition-all duration-200"
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <Button
                            onClick={() => navigate("/admin/companies/create")}
                            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
                        >
                            <PlusCircle className="h-5 w-5" />
                            New Company
                        </Button>
                    </div>
                </div>

                {/* Companies Table Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-purple-100 p-6 transition-all duration-300 hover:shadow-2xl">
                    <CompaniesTable />
                </div>
            </div>
        </div>
    )
}

export default Companies
