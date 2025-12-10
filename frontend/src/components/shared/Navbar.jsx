import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { LogOut, User2 } from "lucide-react";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { setUser } from "@/redux/authSlice";
import { Badge } from "../ui/badge";

const Navbar = () => {
    const dispatch = useDispatch();
    const { loading, user } = useSelector((store) => store.auth);
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get("http://localhost:8000/api/v1/user/logout", { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/login");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }

    return (
        <header className="sticky top-0 bg-white z-50 shadow-sm border-b border-purple-100">
            <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

                {/* Left: Logo */}
                <Link to="/" className="flex items-center gap-2 group cursor-pointer">
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 group-hover:text-purple-700 transition-colors">
                        Job<span className="text-purple-700">Hunt</span>
                    </h1>
                </Link>

                {/* Right: Menus + Buttons */}
                <div className="flex items-center gap-8">
                    {/* Menu Items */}
                    <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                        {
                            user && user.role === 'recruiter' ? (
                                <>
                                    <li className="relative group cursor-pointer hover:text-purple-700 transition-colors"><Link to={"/admin/companies"}>Companies</Link>
                                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-700 transition-all group-hover:w-full"></span>
                                    </li>
                                    <li className="relative group cursor-pointer hover:text-purple-700 transition-colors"><Link to={"/admin/jobs"}>Jobs</Link>
                                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-700 transition-all group-hover:w-full"></span>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <Link to="/">
                                        <li className="relative group cursor-pointer hover:text-purple-700 transition-colors">
                                            Home
                                            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-700 transition-all group-hover:w-full"></span>
                                        </li>
                                    </Link>
                                    <Link to="/aboutus">
                                        <li className="relative group cursor-pointer hover:text-purple-700 transition-colors">
                                            About Us
                                            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-700 transition-all group-hover:w-full"></span>
                                        </li>
                                    </Link>
                                    <Link to="/jobs">
                                        <li className="relative group cursor-pointer hover:text-purple-700 transition-colors">
                                            Jobs
                                            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-700 transition-all group-hover:w-full"></span>
                                        </li>
                                    </Link>
                                    <Link to="/browse">
                                        <li className="relative group cursor-pointer hover:text-purple-700 transition-colors">
                                            Browse
                                            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-700 transition-all group-hover:w-full"></span>
                                        </li>
                                    </Link>
                                </>
                            )
                        }

                    </ul>

                    {/* Profile / Auth Buttons */}
                    {user ? (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Avatar className="cursor-pointer border-2 border-purple-600 hover:scale-105 transition-all">
                                    <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} />
                                    <AvatarFallback>SA</AvatarFallback>
                                </Avatar>
                            </PopoverTrigger>

                            <PopoverContent className="w-72 p-4 rounded-2xl shadow-lg border border-purple-100">
                                {/* User Info */}
                                <div className="flex items-center gap-3">
                                    <Avatar className="border border-gray-200">
                                        <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} />
                                        <AvatarFallback>SA</AvatarFallback>
                                    </Avatar>
                                    {
                                        user && user.role !== 'recruiter' ? (
                                            <div>
                                                <h4 className="font-semibold text-gray-900">
                                                    {user?.fullname}
                                                </h4>
                                                <p className="text-sm text-gray-500">
                                                    {user?.email}
                                                </p>
                                            </div>
                                        ) : (
                                            <div>
                                                <h4 className="font-semibold text-gray-900 flex  gap-3 items-center">
                                                    {user?.fullname}
                                                   <Badge className="bg-blue-700 text-white">Admin</Badge>

                                                </h4>
                                                <p className="text-sm text-gray-500">
                                                    {user?.email}
                                                </p>
                                            </div>
                                        )
                                    }

                                </div>

                                <Separator className="my-3" />

                                {/* Actions */}
                                {
                                    user && user.role !== 'recruiter' ? (
                                        <div className="flex flex-col gap-2">
                                            <button onClick={() => navigate("/profile")} className="flex items-center gap-2 p-2 rounded-md hover:bg-purple-50 text-purple-700 transition-colors">

                                                <User2 size={18} />
                                                <span className="font-medium">
                                                    View Profile
                                                </span>

                                            </button>
                                            <button
                                                onClick={logoutHandler}
                                                className="flex items-center gap-2 p-2 rounded-md hover:bg-red-50 text-red-600 transition-colors">
                                                <LogOut size={18} />
                                                <span className="font-medium">Logout</span>
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col gap-2">
                                            <button
                                                onClick={logoutHandler}
                                                className="flex items-center gap-2 p-2 rounded-md hover:bg-red-50 text-red-600 transition-colors">
                                                <LogOut size={18} />
                                                <span className="font-medium">Logout</span>
                                            </button>
                                        </div>
                                    )
                                }

                            </PopoverContent>
                        </Popover>
                    ) : (
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                onClick={() => navigate("/signup")}
                                className="border-2 border-purple-700 text-purple-700 hover:bg-purple-600 hover:text-white font-semibold px-5 py-2 rounded-full transition-all"
                            >
                                Sign up
                            </Button>
                            <Button
                                onClick={() => navigate("/login")}
                                className="bg-purple-700 hover:bg-white hover:text-purple-700 border-2 border-purple-700 text-white font-semibold px-5 py-2 rounded-full transition-all"
                            >
                                Sign in
                            </Button>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
