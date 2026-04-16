"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Role = "public" | "customer" | "provider" | "admin";

const Navbar = () => {
  const [role, setRole] = useState<Role>("public");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedRole = (localStorage.getItem("role") as Role) || "public";
    setRole(storedRole);
    setMounted(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    setRole("public");
  };

  // 🚫 prevent hydration mismatch
  if (!mounted) return null;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="shrink-0 flex items-center">
            <Link
              href="/"
              className="text-2xl font-bold text-orange-600 tracking-tight"
            >
              FOODLY
            </Link>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex space-x-8 items-center">
            {/* PUBLIC */}
            {role === "public" && (
              <>
                <Link href="/" className="nav-link">
                  Home
                </Link>
                <Link href="/meals" className="nav-link">
                  Browse Meals
                </Link>
                <Link href="/login" className="nav-link">
                  Login
                </Link>
                <Link href="/register" className="nav-link">
                  Register
                </Link>
              </>
            )}

            {/* CUSTOMER */}
            {role === "customer" && (
              <>
                <Link href="/" className="nav-link">
                  Home
                </Link>
                <Link href="/meals" className="nav-link">
                  Browse Meals
                </Link>
                <Link href="/cart" className="nav-link">
                  Cart
                </Link>
                <Link href="/orders" className="nav-link">
                  My Orders
                </Link>
                <Link href="/profile" className="nav-link">
                  Profile
                </Link>
              </>
            )}

            {/* PROVIDER */}
            {role === "provider" && (
              <>
                <Link href="/provider/dashboard" className="nav-link">
                  Dashboard
                </Link>
                <Link href="/provider/menu" className="nav-link">
                  Menu
                </Link>
                <Link href="/provider/orders" className="nav-link">
                  Orders
                </Link>
                <Link href="/profile" className="nav-link">
                  Profile
                </Link>
              </>
            )}

            {/* ADMIN */}
            {role === "admin" && (
              <>
                <Link href="/admin" className="nav-link">
                  Dashboard
                </Link>
                <Link href="/admin/users" className="nav-link">
                  Users
                </Link>
                <Link href="/admin/orders" className="nav-link">
                  Orders
                </Link>
                <Link href="/admin/categories" className="nav-link">
                  Categories
                </Link>
              </>
            )}
          </div>

          {/* Right Side Buttons */}
          <div className="flex items-center space-x-4">
            {role === "public" ? (
              <>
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
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-full font-medium hover:bg-red-700 transition-all shadow-sm"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
