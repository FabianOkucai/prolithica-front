"use client"
import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function SignInPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Add actual authentication logic
    // For now, just navigate to dashboard on form submission
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-md overflow-hidden kenya-flag-border ">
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

        {/* Sign In Section */}
        <div className="w-3/5 bg-white flex flex-col items-center justify-center p-1 relative rounded-r-3x1">
          <div className="mb-4">
            <img 
              src="/assets/parliament.png" 
              alt="Parliament Logo" 
              className="w-52 h-18 object-contain"
            />
          </div>

          <div className="w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-center text-gray-900">
              Sign in to your account
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email address
                </label>
                <input 
                  type="email" 
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input 
                    type="password" 
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button 
                    type="button"
                    className="absolute inset-y-0 right-0 px-2 flex items-center text-gray-400 hover:text-green-600"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                    </svg>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    id="remember-me"
                    className="h-3 w-3 text-green-600 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-xs text-gray-700">
                    Remember me
                  </label>
                </div>
                <div className="text-xs">
                  <a href="/auth/forgotpassword" className="text-green-600 hover:underline">
                    Forgot your password?
                  </a>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full py-2 px-3 bg-black text-white rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                Sign in
              </button>

              <div className="text-center mt-4">
                <span className="text-xs text-gray-600">Don&apos;t have an account? </span>
                <a href="/auth/signup" className="text-xs text-green-600 hover:underline font-medium">
                  Sign up
                </a>
              </div>
            </form>
            
            {/* Kenyan Flag Strip */}
            <div className="absolute top-0 right-0 h-full w-3 overflow-hidden rounded-r-3xl">
              <div className="h-1/3 bg-black"></div>
              <div className="h-1/19 bg-white border-x border-gray-200"></div>
              <div className="h-1/4 bg-red-800"></div>
              <div className="h-1/19 bg-white border-x border-gray-200"></div>
              <div className="h-1/3 bg-[#0a5a0c]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

