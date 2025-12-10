import React from 'react'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from './ui/button'
import { setSearchedQuery } from '@/redux/jobSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const categories = [
    "Frontend Developer",
    "Backend Developer",
    "Data Science",
    "Graphic Designer",
    "FullStack Developer",
    "UI/UX Designer",
    "DevOps Engineer",
    "AI/ML Engineer",

]

const CategoryCrausal = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const serachJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <section className="w-full py-16 bg-gray-50">
            <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                    Explore Popular <span className="text-purple-600">Job Categories</span>
                </h2>
                <p className="text-gray-500 mt-2 text-lg">
                    Find jobs that match your skills and interests.
                </p>
            </div>

            <div className="max-w-4xl mx-auto">
                <Carousel className="w-full">
                    <CarouselContent className="flex items-center">
                        {categories.map((cat, index) => (
                            <CarouselItem key={index} className="basis-1/2 md:basis-1/3 lg:basis-1/4 flex justify-center">
                                <Button
                                    onClick={() => serachJobHandler(cat)}
                                    variant="outline"
                                    className="rounded-full border-purple-500 text-purple-700 hover:bg-purple-600 hover:text-white px-6 py-3 text-sm font-medium transition-all duration-200"
                                >
                                    {cat}
                                </Button>
                            </CarouselItem>
                        ))}
                    </CarouselContent>

                    <CarouselPrevious className="bg-white shadow-md hover:bg-purple-100 text-purple-700" />
                    <CarouselNext className="bg-white shadow-md hover:bg-purple-100 text-purple-700" />
                </Carousel>
            </div>
        </section>
    )
}

export default CategoryCrausal
