import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
      
        <div>
          <h3 className="font-bold text-gray-700 mb-4">Contact</h3>
          <p className="text-gray-600">Office #304-B, Amna Plaza, Main Peshawar Rd, Rawalpindi, Punjab</p>
          <p className="text-gray-600 mt-2">(+92) 337-7777860</p>
          <p className="text-gray-600 mt-2">
            <a href="mailto:info@ezitech.org" className="text-blue-500 hover:underline">
              info@ezitech.org
            </a>
          </p>
        </div>

        <div>
          <h3 className="font-bold text-gray-700 mb-4">Explore More</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-600 hover:text-blue-500">About Us</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-500">Partners</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-500">Portfolio</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-500">Careers</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-500">Blog</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-gray-700 mb-4">Internships</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-600 hover:text-blue-500">Strategy</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-500">eCommerce</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-500">Digital Marketing</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-500">Branding</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-500">Design</a></li>
          </ul>
        </div>

      
        <div>
          <h3 className="font-bold text-gray-700 mb-4">Updates</h3>
          <p className="text-gray-600 mb-4">Subscribe to our newsletter to get the latest news & updates.</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter email address"
              className="flex-grow px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600"
            >
              GO
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
