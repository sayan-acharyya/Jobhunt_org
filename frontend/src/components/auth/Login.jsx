import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { RadioGroup } from "../ui/radio-group";
import { toast } from "sonner";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import store from "@/redux/store";
import { Loader, Loader2 } from "lucide-react";

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { loading,user } = useSelector(store => store.auth);

    const [input, setInput] = useState({
        email: "",
        password: "",
        role: "",
    });

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            dispatch(setLoading(true))
            const res = await axios.post("http://localhost:8000/api/v1/user/login", input, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true,
            })
            if (res.data.success) {
                navigate("/");
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        } finally {
            dispatch(setLoading(false))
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
            <form onSubmit={handleSubmit}>
                <div className="flex justify-center items-center mt-20 px-4">

                    <Card className="w-full max-w-md shadow-2xl border-none bg-white/95 backdrop-blur-md rounded-2xl">
                        <CardHeader>
                            <CardTitle className="text-center text-3xl font-bold tracking-wide">
                                <span className="text-black">Sign</span>
                                <span className="text-purple-600">In</span>
                            </CardTitle>
                            <p className="text-center text-gray-500 text-sm mt-2">
                                Welcome back! Please login to continue.
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-5">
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
                                    className="focus-visible:ring-blue-500"
                                />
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
                                    className="focus-visible:ring-blue-500"
                                />
                            </div>

                            {/* Role */}
                            <div className='flex items-center justify-between'>
                                <RadioGroup className="flex items-center gap-4 ">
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
                            </div>
                        </CardContent>

                        <CardFooter className="flex flex-col gap-3">
                            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full">
                                {
                                    loading ? <span className="flex gap-2 items-center"><Loader2 className="mr-2 h-4 w-4 animate-spin" />Please wait </span> : "Login"
                                }
                            </Button>
                            <p className="text-center text-sm text-gray-500">
                                Don’t have an account?{" "}
                                <span onClick={() => navigate("/signup")} className="text-blue-600 font-medium hover:underline cursor-pointer">
                                    Sign Up
                                </span>
                            </p>
                        </CardFooter>
                    </Card>

                </div>
            </form>
        </div>
    );
};

export default Login;
