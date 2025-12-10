import React, { useEffect, useState } from 'react'
import { ArrowLeft, Loader2, Settings2, Trash2 } from 'lucide-react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import Navbar from '@/components/shared/Navbar'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useSelector } from 'react-redux'
import { Button } from '@/components/ui/button'
import useGetCompanyById from '@/hooks/useGetCompanyById'

const CompanySetup = () => {
    const params = useParams();
    useGetCompanyById(params.id);
    const [input, setInput] = useState({
        name: "",
        description: "",
        website: "",
        location: "",
        file: null
    });
    const { singleCompany } = useSelector(store => store.company);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, file });
    }

    // 🟣 Update company handler
    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", input.name);
        formData.append("description", input.description);
        formData.append("website", input.website);
        formData.append("location", input.location);
        if (input.file) {
            formData.append("file", input.file);
        }
        try {
            setLoading(true);
            const res = await axios.put(
                `http://localhost:8000/api/v1/company/update/${params.id}`,
                formData,
                {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    withCredentials: true
                }
            );
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/companies");
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    // 🧨 Delete company handler
    const deleteCompanyHandler = async () => {
        if (!window.confirm("Are you sure you want to delete this company? This will remove all related jobs as well.")) return;

        try {
            setDeleting(true);
            const res = await axios.delete(
                `http://localhost:8000/api/v1/company/delete/${params.id}`,
                { withCredentials: true }
            );
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/companies");
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Error deleting company");
        } finally {
            setDeleting(false);
        }
    };

    useEffect(() => {
        setInput({
            name: singleCompany.name || "",
            description: singleCompany.description || "",
            website: singleCompany.website || "",
            location: singleCompany.location || "",
            file: singleCompany.file || null
        })
    }, [singleCompany]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
            <Navbar />
            <div className="max-w-3xl mx-auto my-12 bg-white rounded-2xl shadow-xl border border-purple-100 overflow-hidden">
                <form onSubmit={submitHandler} className="p-10">
                    <div className="flex items-center justify-between mb-10">
                        <Button
                            onClick={() => navigate("/admin/companies")}
                            variant="outline"
                            className="flex items-center gap-2 text-gray-600 border-2 border-purple-200 hover:bg-purple-50 hover:text-purple-700 transition-all duration-200 rounded-xl px-4 py-2"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span>Back</span>
                        </Button>
                        <h1 className="text-2xl font-bold text-purple-700 flex gap-2 items-center">
                            Company Setup <Settings2 className="mt-2" size={20} />
                        </h1>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label className="text-purple-700 font-medium">Company Name</Label>
                            <Input
                                type="text"
                                name="name"
                                value={input.name}
                                onChange={changeEventHandler}
                                className="h-11 border-2 border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-300 rounded-xl placeholder:text-gray-400 transition-all duration-200"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-purple-700 font-medium">Description</Label>
                            <Input
                                type="text"
                                name="description"
                                value={input.description}
                                onChange={changeEventHandler}
                                className="h-11 border-2 border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-300 rounded-xl placeholder:text-gray-400 transition-all duration-200"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-purple-700 font-medium">Website</Label>
                            <Input
                                type="text"
                                name="website"
                                value={input.website}
                                onChange={changeEventHandler}
                                className="h-11 border-2 border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-300 rounded-xl placeholder:text-gray-400 transition-all duration-200"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-purple-700 font-medium">Location</Label>
                            <Input
                                type="text"
                                name="location"
                                value={input.location}
                                onChange={changeEventHandler}
                                className="h-11 border-2 border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-300 rounded-xl placeholder:text-gray-400 transition-all duration-200"
                            />
                        </div>
                        <div className="space-y-2 sm:col-span-2">
                            <Label className="text-purple-700 font-medium">Logo</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={changeFileHandler}
                                className="border-2 border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-300 rounded-xl transition-all duration-200 cursor-pointer"
                            />
                        </div>
                    </div>

                    {/* Update Button */}
                    {loading ? (
                        <Button className="w-full my-6 bg-purple-600 hover:bg-purple-700 text-white h-11 rounded-xl shadow-md flex items-center justify-center gap-2">
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Please wait
                        </Button>
                    ) : (
                        <Button
                            type="submit"
                            className="w-full my-6 bg-purple-600 hover:bg-purple-700 text-white h-11 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 font-semibold"
                        >
                            Update
                        </Button>
                    )}

                    {/* Delete Button */}
                    <Button
                        type="button"
                        onClick={deleteCompanyHandler}
                        disabled={deleting}
                        className="w-full bg-red-600 hover:bg-red-700 text-white h-11 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 font-semibold flex items-center justify-center gap-2"
                    >
                        {deleting ? (
                            <>
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <Trash2 className="h-5 w-5" />
                                Delete Company
                            </>
                        )}
                    </Button>
                </form>
            </div>
        </div>
    )
}

export default CompanySetup
