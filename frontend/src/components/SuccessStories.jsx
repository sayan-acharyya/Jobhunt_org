import React from "react";
import s1 from "../assets/s1.jpg";
import s2 from "../assets/s2.jpg"
import s3 from "../assets/s3.jpg"
import s4 from "../assets/s4.jpg"
import s5 from "../assets/s5.jpg"
const galleryData = [
    
    {
        src: s2,
        title: "Backend Excellence",
        subtitle: "Engineers powering companies with expertise",
    },
    {
        src: s1,
        title: "Data Achievements",
        subtitle: "Data scientists making an impact with insights",
    },
    {
        src:s4 ,
        title: "Creative Wins",
        subtitle: "Designers bringing visions to life",
    },
    {
        src: s5,
        title: "FullStack Victories",
        subtitle: "Developers bridging frontend & backend seamlessly",
    },
];

const SuccessGallery = () => {
    return (
        <section className="py-16 bg-gray-50">
            <h1 className="text-3xl font-bold text-center mx-auto">
                Our Success <span className="text-purple-600">Stories</span>
            </h1>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                Celebrating the achievements of candidates who found their dream jobs
                with JobHunt.
            </p>

            <div className="flex items-center gap-4 h-[400px] w-full max-w-6xl mt-10 mx-auto overflow-hidden">
                {galleryData.map((item, index) => (
                    <div
                        key={index}
                        className="relative group flex-grow transition-all w-56 rounded-lg overflow-hidden h-[400px] duration-500 hover:w-full"
                    >
                        <img
                            className="h-full w-full object-cover object-center"
                            src={item.src}
                            alt={item.title}
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center text-center px-4">
                            <h2 className="text-white text-xl font-bold">{item.title}</h2>
                            <p className="text-white text-sm mt-2">{item.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SuccessGallery;
