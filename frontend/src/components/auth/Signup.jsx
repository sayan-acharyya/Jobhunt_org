import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectLabel } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import axios from "axios";

import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
const Signup = () => {
    const navigate = useNavigate();

    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: ""
    });
    const { loading, user } = useSelector(store => store.auth);
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();    //formdata object
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        if (input.file) {
            formData.append("file", input.file);
        }
        try {
            dispatch(setLoading(true));
            const res = await axios.post("http://localhost:8000/api/v1/user/register", formData, {
                headers: { 'Content-Type': "multipart/form-data" },
                withCredentials: true,
            })
            if (res.data.success) {
                navigate("/login");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        } finally {
            dispatch(setLoading(false));
        }

    }

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [])
    return (
        <div className="min-h-screen  ">
            <Navbar />

            <div className="flex justify-center items-center mt-20 px-4">
                <form onSubmit={handleSubmit}>
                    <Card className="w-full max-w-lg shadow-2xl border-none bg-white/95 backdrop-blur-md rounded-2xl">
                        <CardHeader>
                            <CardTitle className="text-center text-3xl font-bold tracking-wide">
                                <span className="text-black">Sign</span>
                                <span className="text-purple-600">Up</span>
                            </CardTitle>
                            <p className="text-center text-gray-500 text-sm mt-2">
                                Create your account to explore opportunities
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            {/* Username */}
                            <div className="space-y-2">
                                <Label htmlFor="fullname">Username</Label>
                                <Input
                                    id="fullname"
                                    type={"text"}
                                    value={input.fullname}
                                    name="fullname"
                                    onChange={changeEventHandler}
                                    placeholder="Enter your username"
                                    className="focus-visible:ring-blue-500"

                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={input.email}
                                    name="email"
                                    onChange={changeEventHandler}
                                    placeholder="Enter your email"
                                    className="focus-visible:ring-blue-500" />
                            </div>

                            {/* phone no */}
                            <div className="space-y-2">
                                <Label htmlFor="email">Phone No.</Label>
                                <Input
                                    id="Phone No."
                                    type="text"
                                    value={input.phoneNumber}
                                    name="phoneNumber"
                                    onChange={changeEventHandler}
                                    placeholder="Enter your Phone No."
                                    className="focus-visible:ring-blue-500" />
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={input.password}
                                    name="password"
                                    onChange={changeEventHandler}
                                    placeholder="Enter your password"
                                    className="focus-visible:ring-blue-500" />
                            </div>

                            {/* Role */}
                            <div className='flex items-center justify-between'>
                                <RadioGroup className="flex items-center gap-4  ">
                                    <div className="flex items-center space-x-2">
                                        <Input
                                            type="radio"
                                            name="role"
                                            value="student"
                                            checked={input.role === 'student'}
                                            onChange={changeEventHandler}
                                            className="cursor-pointer"
                                        />
                                        <Label htmlFor="r1">Student</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Input
                                            type="radio"
                                            name="role"
                                            value="recruiter"
                                            checked={input.role === 'recruiter'}
                                            onChange={changeEventHandler}
                                            className="cursor-pointer"
                                        />
                                        <Label htmlFor="r2">Recruiter</Label>
                                    </div>
                                </RadioGroup>
                                <div className="flex items-center gap-2 ml-10">
                                    <Label>Profile:</Label>
                                    <Input
                                        accept="image/*"
                                        type="file"
                                        onChange={changeFileHandler}
                                        className="cursor-pointer"
                                    />
                                </div>
                            </div>

                        </CardContent>

                        <CardFooter className="flex flex-col gap-3">
                            <Button

                                type="submit"
                                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full">
                                {
                                   loading? <span className="flex gap-2 items-center"><Loader2 className="mr-2 h-4 w-4 animate-spin" />Please wait </span> : "Sign in"
                                }
                            </Button>
                            <p className="text-center text-sm text-gray-500">
                                Already have an account?{" "}
                                <span onClick={() => navigate("/login")} className="text-blue-600 font-medium hover:underline cursor-pointer">
                                    Login
                                </span>
                            </p>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </div>
    );
};

export default Signup;
