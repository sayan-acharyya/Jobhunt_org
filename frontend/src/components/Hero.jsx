import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const serachJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <section
            className="relative w-full min-h-[80vh] flex items-center justify-center text-center bg-cover bg-center"
            style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80')`,
            }}
        >
            {/* Soft dark overlay for better contrast */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content */}
            <div className="relative flex flex-col items-center gap-6 px-4 text-white max-w-3xl z-10">

                {/* Tagline */}
                <span className="px-6 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium tracking-wide">
                    India’s Fastest-Growing Job Search Platform
                </span>

                {/* Heading */}
                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                    Search, Apply & <br /> Get Your{' '}
                    <span className="text-purple-400">Dream Job</span>
                </h1>

                {/* Description */}
                <p className="text-lg text-gray-200">
                    JobHunt connects job seekers and recruiters, offering smart search, easy applications,
                    real-time updates, and seamless hiring experiences for everyone.
                </p>

                {/* Search Bar */}
                <div className="flex w-[80%] shadow-lg border  pl-3 rounded-full items-center gap-4 mx-auto bg-white">
                    <input
                        type="text"
                        placeholder="Find your dream jobs"
                        onChange={(e) => setQuery(e.target.value)}
                        className="outline-none border-none w-full text-gray-800 placeholder-gray-500"
                    />
                    <Button
                        onClick={serachJobHandler}
                        className="rounded-r-full bg-[#6A38C2] hover:bg-purple-600 text-white"
                    >
                        <h1 className="flex items-center gap-1">
                            <Search className="h-3 w-3" />Search
                        </h1>
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
