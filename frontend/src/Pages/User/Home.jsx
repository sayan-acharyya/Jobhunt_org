import React, { useEffect } from 'react'
import Navbar from '../../components/shared/Navbar'
import Footer from '../../components/shared/Footer'
import Hero from '@/components/Hero'
import CategoryCrausal from '@/components/CategoryCrausal'
import Latestjob from '@/components/Latestjob'
import Testimonials from '@/components/Testimonial'
import SuccessGallery from '@/components/SuccessStories'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'


const Home = () => {
    useGetAllJobs();
    const navigate = useNavigate();
    const { user } = useSelector(store => store.auth);
    useEffect(() => {
        if (user?.role === 'recruiter') {
            navigate("/admin/companies")
        }
    }, []);
    return (
        <div>
            <Navbar />
            <Hero />
            <CategoryCrausal />
            <Latestjob />
            <SuccessGallery />
            <Testimonials />

            <Footer />
        </div>
    )
}

export default Home