import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-8 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-orange-500">Foodly</h1>
        <div className="space-x-6">
          <Link
            href="/login"
            className="text-gray-600 hover:text-orange-500 font-medium"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition-all"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center mt-20 px-4">
        <h2 className="text-5xl font-extrabold text-gray-900 mb-6">
          Hungry?{" "}
          <span className="text-orange-500">We&apos;ve Got You Covered.</span>
        </h2>
        <p className="text-gray-600 text-xl max-w-2xl mb-10">
          Order your favorite meals from the best restaurants in Dhaka and get
          them delivered to your doorstep in minutes.
        </p>

        <div className="flex space-x-4">
          <button className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition-all">
            Order Now
          </button>
          <button className="border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-50 transition-all">
            View Menu
          </button>
        </div>

        {/* Simple Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-24 max-w-5xl">
          <div className="p-6 border rounded-xl hover:border-orange-200 transition-colors">
            <div className="text-3xl mb-3">🚀</div>
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-500">
              We deliver your food while it&apos;s still steaming hot.
            </p>
          </div>
          <div className="p-6 border rounded-xl hover:border-orange-200 transition-colors">
            <div className="text-3xl mb-3">🍱</div>
            <h3 className="text-xl font-bold mb-2">Quality Food</h3>
            <p className="text-gray-500">
              Only the best restaurants are partnered with us.
            </p>
          </div>
          <div className="p-6 border rounded-xl hover:border-orange-200 transition-colors">
            <div className="text-3xl mb-3">📍</div>
            <h3 className="text-xl font-bold mb-2">Live Tracking</h3>
            <p className="text-gray-500">
              Know exactly where your rider is at any time.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-10 border-t text-center text-gray-400 text-sm">
        © 2026 Foodly - Made with ❤️ for Food Lovers
      </footer>
    </div>
  );
}
