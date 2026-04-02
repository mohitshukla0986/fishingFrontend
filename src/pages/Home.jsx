import React, { useState } from 'react'
import axios from 'axios'

function Home() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const res = await axios.post('https://fishingbackend-4.onrender.com/api/auth/login', formData)
      setMessage(res.data.message)
      console.log('Response:', res.data)
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f2f2f2] flex flex-col items-center justify-center px-4">
      {/* Login Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-200 px-6 py-8">
        {/* Ghost Icon */}
        <div className="flex justify-center mb-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/c/c4/Snapchat_logo.svg"
            alt="Snapchat Logo"
            className="w-20 h-20 object-contain"
          />
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-normal text-center text-black mb-8">
          Log in to Snapchat
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="mb-4">
            <label className="block text-gray-600 text-lg font-semibold mb-3">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full h-16 rounded-2xl border border-gray-300 px-4 text-lg outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-gray-600 text-lg font-semibold mb-3">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full h-16 rounded-2xl border border-gray-300 px-4 text-lg outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
          </div>

          {/* Button */}
          <div className="flex justify-center mb-6">
            <button
              type="submit"
              disabled={loading}
              className="bg-sky-500 hover:bg-sky-600 text-white text-xl font-medium px-14 py-4 rounded-full shadow disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Log In'}
            </button>
          </div>
        </form>

        {/* Message */}
        {message && (
          <p className="text-center text-sm text-green-600 font-medium">{message}</p>
        )}

        {/* OR Divider */}
        <div className="flex items-center gap-4 mt-8 mb-8">
          <div className="flex-1 h-[1px] bg-gray-300"></div>
          <span className="text-gray-600 text-xl font-medium">OR</span>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>
      </div>

      {/* Bottom Signup */}
      <div className="mt-10 text-center">
        <p className="text-xl text-gray-800">
          New to Snapchat?{' '}
          <span className="font-semibold text-black cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  )
}

export default Home
