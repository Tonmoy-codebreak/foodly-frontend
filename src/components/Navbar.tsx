import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo Section */}
          <div className="shrink-0 flex items-center">
            <Link
              href="/"
              className="text-2xl font-bold text-orange-600 tracking-tight"
            >
              FOODLY
            </Link>
          </div>

          {/* Navigation Links (Desktop) */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link
              href="/"
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              href="/profile"
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Profile
            </Link>
            <Link
              href="/register"
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Offers
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <Link
              href="/login"
              className="text-gray-700 font-medium hover:text-gray-900"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="bg-orange-600 text-white px-5 py-2 rounded-full font-medium hover:bg-orange-700 transition-all shadow-sm"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
