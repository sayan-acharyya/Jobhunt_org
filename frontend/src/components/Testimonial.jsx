import React from "react";

 const testimonialsData = [
  {
    image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
    name: "Briar Martin",
    handle: "@neilstellar",
    review:
      "JobHunt helped me land my dream job with an incredible team. Highly recommended!",
  },
  {
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
    name: "Avery Johnson",
    handle: "@averywrites",
    review:
      "The application process was seamless. I found exactly what I was looking for.",
  },
  {
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60",
    name: "Jordan Lee",
    handle: "@jordantalks",
    review:
      "Thanks to JobHunt, I could connect with top recruiters and secure a great position.",
  },
  {
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60",
    name: "Avery Johnson",
    handle: "@averywrites",
    review: "The platform is user-friendly and helped me explore multiple opportunities.",
  },
  {
    image: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=200",
    name: "Samantha Green",
    handle: "@sammigreen",
    review:
      "JobHunt made the job search process smooth and stress-free. Highly effective platform!",
  },
  {
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200",
    name: "Michael Brown",
    handle: "@mikebrown",
    review:
      "The variety of job listings and ease of application is what impressed me the most.",
  },
  {
    image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=200",
    name: "Emma Wilson",
    handle: "@emmawilson",
    review:
      "I quickly found multiple opportunities matching my skill set. JobHunt rocks!",
  },
  {
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
    name: "David Clark",
    handle: "@dclark",
    review:
      "Professional, user-friendly, and highly efficient. JobHunt is my go-to platform.",
  },
  {
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200",
    name: "Olivia Taylor",
    handle: "@oliviataylor",
    review:
      "I landed my dream role within a month thanks to JobHunt. Highly recommend it!",
  },
  {
    image: "https://images.unsplash.com/photo-1531462537111-36f02f94d6b0?q=80&w=200",
    name: "Liam Scott",
    handle: "@liamscott",
    review:
      "The application process was simple, and the notifications kept me on track. Excellent service!",
  },
  {
    image: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?q=80&w=200",
    name: "Sophia Martinez",
    handle: "@sophiam",
    review:
      "A fantastic platform for job seekers. I appreciate the real-time updates and variety.",
  },
  {
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200",
    name: "Ethan Harris",
    handle: "@ethanh",
    review:
      "JobHunt connects you to the best opportunities with ease. The UI is clean and simple.",
  },
];


// Single testimonial card
const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 w-72 shrink-0 bg-white">
      <div className="flex gap-3 items-center mb-3">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="font-semibold text-gray-800">{testimonial.name}</span>
          <span className="text-sm text-gray-500">{testimonial.handle}</span>
        </div>
      </div>
      <p className="text-gray-700 text-sm">{testimonial.review}</p>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section className="py-16 bg-gray-50  ">
      <div className="text-center mb-10 ">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          What <span className="text-purple-600">Our Candidates Say</span>
        </h2>
        <p className="text-gray-500 mt-2 text-lg">
          Real reviews from people who found their dream jobs with JobHunt.
        </p>
      </div>

      <div className="relative overflow-hidden">
        <style>{`
          @keyframes marqueeScroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .marquee-inner {
            animation: marqueeScroll 30s linear infinite;
          }
          .marquee-reverse {
            animation-direction: reverse;
          }
        `}</style>

        {/* First scrolling row */}
        <div className="overflow-hidden">
          <div className="marquee-inner flex min-w-[200%] gap-6 px-6">
            {[...testimonialsData, ...testimonialsData].map((testimonial, i) => (
              <TestimonialCard key={i} testimonial={testimonial} />
            ))}
          </div>
        </div>

        {/* Second scrolling row (reverse) */}
        <div className="overflow-hidden mt-6">
          <div className="marquee-inner marquee-reverse flex min-w-[200%] gap-6 px-6">
            {[...testimonialsData, ...testimonialsData].map((testimonial, i) => (
              <TestimonialCard key={i + 100} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
