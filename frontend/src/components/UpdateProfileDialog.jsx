import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Loader2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const UpdateProfileDialog = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false);
    const { user } = useSelector(store => store.auth);

    const [input, setInput] = useState({
        fullname: user?.fullname || "",
        email: user?.email || "",
        phoneNumber: user?.phoneNumber || "",
        bio: user?.profile?.bio || "",
        skills: user?.profile?.skills?.map(skill => skill) || "",
        file: user?.profile?.resume || ""
    });
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, file })
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("bio", input.bio);
        formData.append("skills", input.skills);
        if (input.file) {
            formData.append("file", input.file);
        }
        try {
            setLoading(true);
            const res = await axios.post("http://localhost:8000/api/v1/user/profile/update", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        } finally{
            setLoading(false);
        }
        setOpen(false);
        console.log(input);
    }






    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold text-gray-800">
                        Update Profile
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={submitHandler}
                    className="mt-4 space-y-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="fullname" className="text-right text-gray-700 font-medium">
                            Name:
                        </Label>
                        <Input
                            id="name"
                            name="fullname"
                            value={input.fullname}
                            onChange={changeEventHandler}
                            className="col-span-3"
                            placeholder="Enter your name..."
                        />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right text-gray-700 font-medium">
                            Email
                        </Label>
                        <Input
                            id="email"
                            name="email"
                            value={input.email}
                            onChange={changeEventHandler}
                            type={"email"}
                            className="col-span-3"
                            placeholder="Enter your email..."
                        />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="phoneNumber" className="text-right text-gray-700 font-medium">
                            Phone Number:
                        </Label>
                        <Input
                            id="phoneNumber"
                            name="phoneNumber"
                            value={input.phoneNumber}
                            onChange={changeEventHandler}
                            className="col-span-3"
                            placeholder="Enter your phone number..."
                        />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="bio" className="text-right text-gray-700 font-medium">
                            Bio:
                        </Label>
                        <Input
                            id="bio"
                            name="bio"
                            value={input.bio}
                            onChange={changeEventHandler}
                            className="col-span-3"
                            placeholder="Change Bio...."
                        />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="skills" className="text-right text-gray-700 font-medium">
                            Skills:
                        </Label>
                        <Input
                            id="skills"
                            name="skills"
                            value={input.skills}
                            onChange={changeEventHandler}
                            className="col-span-3"
                            placeholder="Show Your Skills...."
                        />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="resuma" className="text-right text-gray-700 font-medium">
                            Resume:
                        </Label>
                        <Input
                            id="resuma"
                            name="resuma"
                            type={"file"}
                            onChange={fileChangeHandler}
                            accept="application/pdf"
                            className="col-span-3"

                        />
                    </div>
                    <DialogFooter className={"mt-8"}>
                        <Button type="submit" className="  bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg w-full">
                            {
                                loading ? <span className="flex gap-2 items-center"><Loader2 className="mr-2 h-4 w-4 animate-spin" />Please wait </span> : "Update Profile"
                            }
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default UpdateProfileDialog
