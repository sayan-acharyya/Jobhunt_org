import React from "react";
import Navbar from "@/components/shared/Navbar";
import JobHuntFooter from "@/components/shared/Footer";
import { Briefcase, Users, Globe, Workflow } from "lucide-react";

import heroImage from "../../assets/office-hero.avif"; // office/job-related hero image
import team1 from "../../assets/team1.jpg";
import team2 from "../../assets/team2.jpg";
import team3 from "../..//assets/team3.avif";

const AboutUs = () => {
  const features = [
    {
      icon: <Briefcase className="w-8 h-8 text-purple-600" />,
      title: "Thousands of Jobs",
      description: "We connect candidates with thousands of job opportunities worldwide.",
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: "Expert Recruiters",
      description: "Our team ensures you meet the best recruiters and companies.",
    },
    {
      icon: <Globe className="w-8 h-8 text-purple-600" />,
      title: "Global Reach",
      description: "JobHunt helps candidates land roles both locally and internationally.",
    },
  ];

  const team = [
    { image: team1, name: "Alice Johnson", role: "CEO" },
    { image: team2, name: "Michael Brown", role: "CTO" },
    { image: team3, name: "Emma Wilson", role: "HR Head" },
  ];

  return (
    <div className="bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative w-full h-[400px] bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold">
            About <span className="text-purple-500">JobHunt</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            Connecting talented candidates with top companies and building successful careers.
          </p>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition-all duration-300 text-center">
            <h3 className="text-2xl font-bold text-purple-600 mb-4">Our Vision</h3>
            <p className="text-gray-500">
              To be the leading platform connecting talented professionals with the right
              opportunities, creating a world where everyone can achieve their career dreams.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition-all duration-300 text-center">
            <h3 className="text-2xl font-bold text-purple-600 mb-4">Our Mission</h3>
            <p className="text-gray-500">
              To empower job seekers and employers through innovative technology, expert
              guidance, and seamless connections, enabling career growth and organizational
              success.
            </p>
          </div>
        </div>
      </section>

      {/* About Features */}
      <section className="py-8 max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Why Choose <span className="text-purple-600">Us</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition-all duration-300 text-center">
              <div className="mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-200">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Meet Our <span className="text-purple-600">Team</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-8 px-4">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden w-72 hover:scale-105 transition-transform duration-300">
              <img src={member.image} alt={member.name} className="h-56 w-full object-cover" />
              <div className="p-4 text-center">
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-gray-500">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <JobHuntFooter />
    </div>
  );
};

export default AboutUs;
