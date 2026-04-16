"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ১. আপনার ব্যাকএন্ড এন্ডপয়েন্টে হিট করুন
      const response = await fetch("http://localhost:5000/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        // ২. সাকসেস হলে ডাটা localStorage-এ সেভ করুন
        // আপনার ব্যাকএন্ড রেসপন্স অবজেক্ট অনুযায়ী keys গুলো মিলিয়ে নিবেন
        localStorage.setItem("role", result.data.role);
        localStorage.setItem("email", result.data.email);

        // টোকেন থাকলে সেটিও সেভ করে রাখুন
        if (result.data.token) {
          localStorage.setItem("token", result.data.token);
        }

        alert("Login Successful!");

        // ৩. ন্যাপবার আপডেট করার জন্য উইন্ডো রিলোড বা রিডাইরেক্ট করুন
        window.location.href = "/";
      } else {
        alert(result.message || "Login failed!");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("সার্ভার কানেক্ট করা যাচ্ছে না। পোর্টে সমস্যা থাকতে পারে।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="text-gray-500 mt-2">
            Please enter your details to login
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-black"
              placeholder="example@gmail.com"
              required
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-semibold text-gray-700">
                Password
              </label>
              <a href="#" className="text-xs text-orange-600 hover:underline">
                Forgot password?
              </a>
            </div>
            <input
              type="password"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-black"
              placeholder="••••••••"
              required
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-orange-500 text-white py-3 rounded-lg font-bold shadow-md transform active:scale-[0.98] transition-all ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:bg-orange-600"
            }`}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-orange-600 font-bold hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
