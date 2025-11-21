import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTwitter, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Grid: brand (1), quick+customer (2), newsletter (3) */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 mb-10">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-3">
              Vastra Fashion
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Elegant fashion for the modern you. Discover luxury that speaks to your style.
            </p>
            <div className="flex items-center space-x-3">
              <a href="#" className="p-2 rounded-md hover:text-white hover:bg-gray-800 dark:hover:bg-gray-700 transition">
                <FaInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-md hover:text-white hover:bg-gray-800 dark:hover:bg-gray-700 transition">
                <FaFacebookF className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-md hover:text-white hover:bg-gray-800 dark:hover:bg-gray-700 transition">
                <FaTwitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links + Customer Care grouped */}
          <div className="md:col-span-1 lg:col-span-2">
            <div className="grid grid-cols-2 gap-10">
              {/* Quick Links */}
              <div>
                <h4 className="font-serif font-semibold mb-4 text-gray-900 dark:text-white">
                  Quick Links
                </h4>
                <ul className="space-y-2">
                  <li><Link to="/" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Home</Link></li>
                  <li><Link to="/about" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">About Us</Link></li>
                  <li><Link to="/women" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Women</Link></li>
                  <li><Link to="/men" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Men</Link></li>
                  <li><Link to="/kids" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Kids</Link></li>
                  <li><Link to="/brands" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Brands</Link></li>
                </ul>
              </div>

              {/* Customer Care */}
              <div>
                <h4 className="font-serif font-semibold mb-4 text-gray-900 dark:text-white">
                  Customer Care
                </h4>
                <ul className="space-y-2">
                  <li><Link to="/contact" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Contact Us</Link></li>
                  <li><a href="#" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Shipping Info</a></li>
                  <li><a href="#" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Returns</a></li>
                  <li><a href="#" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">FAQ</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-semibold mb-4 text-gray-900 dark:text-white">
              Stay Connected
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 items-center" aria-label="Subscribe">
              <input
                type="email"
                placeholder="Your email"
                required
                className="flex-1 min-w-0 px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button type="submit" className="inline-flex items-center justify-center px-3 py-2 rounded-md bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:opacity-90 transition">
                <FaEnvelope className="h-4 w-4" />
              </button>
            </form>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left">
              © {new Date().getFullYear()} Vastra Fashion. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <Link to="/terms" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Terms</Link>
              <Link to="/privacy" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition">Privacy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
