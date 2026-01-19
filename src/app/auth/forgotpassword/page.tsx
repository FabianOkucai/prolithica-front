"use client"
import React from "react"
import Link from "next/link"

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-md overflow-hidden kenya-flag-border">
        <div className="flex flex-col lg:flex-row w-full">

          {/* Green Card Section */}
          <div className="w-2/5 bg-[#0a5a0c] text-white flex flex-col justify-center items-center text-center relative rounded-3xl p-10">
            <div className="px-2 lg:px-4 max-w-md text-center">
              <h1 className="text-2xl leading-tight text-white font-bold">
                <span className="text-[#f59e0b]">Welcome</span> to Parliament&apos;s
              </h1>
              <h1 className="text-2xl leading-tight text-white font-bold">
                Workflow Management
              </h1>
              <h1 className="text-2xl leading-tight text-white font-bold">
                System
              </h1>

              <p className="text-white/90 text-sm font-light leading-relaxed mt-4">
                Streamlining parliamentary processes for efficient
              </p>
              <p className="text-white/90 text-sm font-light leading-relaxed">
                governance and better service delivery
              </p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[80px] bg-[url('/assets/african_pattern.png')] bg-cover bg-bottom bg-no-repeat opacity-30 brightness-0 invert"></div>
          </div>

          {/* Forgot Password Section */}
          <div className="w-3/5 bg-white flex flex-col items-center justify-center p-1 relative rounded-r-3xl">
            <div className="mb-1">
              <img
                src="/assets/parliament.png"
                alt="Parliament Logo"
                className="w-32 h-16 object-contain"
              />
            </div>

            <div className="w-full max-w-md">
              <h2 className="text-xl font-bold mb-4 text-center text-gray-900">
                Reset Your Password
              </h2>
              <p className="text-center text-gray-500 mb-4 text-xs leading-relaxed">
                Enter the email address associated with your account, and we&apos;ll send you a link to reset your password.
              </p>

              <form className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 px-3 bg-black text-white rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  Send Reset Link
                </button>

                <div className="text-center mt-4">
                  <span className="text-xs text-gray-600">Remember your password? </span>
                  <a
                    href="/auth/signin"
                    className="text-xs text-green-600 hover:underline font-medium"
                  >
                    Sign in
                  </a>
                </div>
              </form>
            </div>

            {/* Kenyan Flag Strip */}
            <div className="absolute top-0 right-0 h-full w-3 overflow-hidden rounded-r-3xl flex flex-col">
              <div className="flex-1 bg-black"></div>
              <div className="h-3 bg-white border-x border-gray-200"></div>
              <div className="flex-1 bg-green-800"></div>
              <div className="h-3 bg-white border-x border-gray-200"></div>
              <div className="flex-1 bg-[#800000]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}