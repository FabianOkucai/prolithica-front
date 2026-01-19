"use client"
import React, { useState } from "react"
import Link from "next/link"

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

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

          {/* Sign Up Section */}
          <div className="w-3/5 bg-white flex flex-col items-center justify-center p-1 relative rounded-r-3x1">
            <div className="mb-1">
              <img
                src="/assets/parliament.png"
                alt="Parliament Logo"
                className="w-32 h-16 object-contain"
              />
            </div>

            <div className="w-full max-w-md">
              <h2 className="text-xl font-bold mb-4 text-center text-gray-900">
                Create your account
              </h2>

              <form className="space-y-4">
                <div>
                  <label htmlFor="fullname" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullname"
                    placeholder="Enter your full name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      placeholder="Create a strong password"
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 px-2 flex items-center text-gray-400 hover:text-green-600 cursor-pointer"
                    >
                      {showPassword ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" x2="22" y1="2" y2="22" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirm-password"
                      placeholder="Confirm your password"
                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 px-2 flex items-center text-gray-400 hover:text-green-600 cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" x2="22" y1="2" y2="22" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 px-3 bg-black text-white rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 mt-2"
                >
                  Sign Up
                </button>

                <div className="text-center text-xs mt-4">
                  <span className="text-gray-600">Already have an account? </span>
                  <a
                    href="/auth/signin"
                    className="text-green-600 hover:underline font-medium"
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