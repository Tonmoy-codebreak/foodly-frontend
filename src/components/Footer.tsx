// src/components/Footer.tsx
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Foodly</h3>
          <p className="text-gray-400">
            Foodly is your ultimate guide to delicious meals, recipes, and local
            food spots. Bringing flavors to your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-white">
                Menu
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <Link href="#" className="hover:text-white">
              <FaFacebookF />
            </Link>
            <Link href="#" className="hover:text-white">
              <FaInstagram />
            </Link>
            <Link href="#" className="hover:text-white">
              <FaTwitter />
            </Link>
          </div>
          <p className="mt-4 text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Foodly. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
