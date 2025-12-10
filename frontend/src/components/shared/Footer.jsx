import React from "react";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const JobHuntFooter = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-black">Job<span className="text-purple-600">Hunt</span></h2>
          <p className="text-gray-500 mt-2 text-sm">
            Discover your dream job with ease. JobHunt connects talented people
            with top companies across the world.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="text-gray-500 hover:text-blue-600 transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-600 transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-600 transition">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-600 transition">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li><a href="#" className="hover:text-blue-600 transition">Home</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Jobs</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">About Us</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Contact</a></li>
          </ul>
        </div>

        {/* Job Categories */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Categories</h3>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li><a href="#" className="hover:text-blue-600 transition">Frontend Developer</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Backend Developer</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Data Science</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Full Stack Developer</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Contact</h3>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>Email: <a href="mailto:info@jobhunt.com" className="hover:text-blue-600">info@jobhunt.com</a></li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Kolkata, India</li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 mt-10 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} <span className="font-semibold text-black">Job<span className="text-purple-700">Hunt</span></span>. All rights reserved.
      </div>
    </footer>
  );
};

export default JobHuntFooter;
