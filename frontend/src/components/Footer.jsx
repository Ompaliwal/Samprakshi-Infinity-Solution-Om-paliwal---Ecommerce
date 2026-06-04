import {
    FaInstagram,
    FaFacebookF,
    FaXTwitter,
    FaYoutube,
  } from "react-icons/fa6";
  
  const Footer = () => {
    return (
      <footer className="bg-slate-950 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
  
            {/* Brand */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                ShopEase
              </h2>
  
              <p className="text-slate-400 leading-relaxed max-w-md">
                Discover premium products with fast shipping,
                secure checkout, and an exceptional shopping
                experience tailored for modern customers.
              </p>
  
              {/* Newsletter */}
              <div className="mt-8">
                <h3 className="text-sm font-medium mb-3">
                  Subscribe to our newsletter
                </h3>
  
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm w-full outline-none focus:border-blue-500"
                  />
  
                  <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-lg text-sm font-medium whitespace-nowrap">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
  
            {/* Shop */}
            <div>
              <h3 className="font-semibold mb-4 text-white">
                Shop
              </h3>
  
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    New Arrivals
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Best Sellers
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Featured Products
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Sale Items
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Support */}
            <div>
              <h3 className="font-semibold mb-4 text-white">
                Support
              </h3>
  
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact Us
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    FAQs
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Shipping Policy
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Returns & Refunds
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Company */}
            <div>
              <h3 className="font-semibold mb-4 text-white">
                Company
              </h3>
  
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    About Us
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Careers
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
  
          {/* Divider */}
          <div className="border-t border-slate-800 my-10" />
  
          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
  
            <p className="text-sm text-slate-500 text-center md:text-left">
              © {new Date().getFullYear()} ShopEase.
              All rights reserved.
            </p>
  
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaInstagram />
              </a>
  
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaFacebookF />
              </a>
  
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaXTwitter />
              </a>
  
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;