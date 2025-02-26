import React from 'react'
import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-100 py-6 flex flex-col justify-center sm:py-12">
      <div className="relative py-3 sm:max-w-xl sm:mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-light-blue-500 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
        <div className="relative px-4 py-10 bg-white shadow-lg sm:rounded-3xl sm:p-20">
          <div className="max-w-md mx-auto">
            <div className="divide-y divide-gray-200">
              <div className="py-8 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                <h1 className="text-3xl font-bold text-center mb-8">React + Tailwind Starter</h1>
                <div className="text-center">
                  <button
                    onClick={() => setCount((count) => count + 1)}
                    className="px-4 py-2 font-semibold text-sm bg-cyan-500 text-white rounded-full shadow-sm hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 transition-all duration-200"
                  >
                    Count is {count}
                  </button>
                </div>
                <p className="text-center mt-4">
                  Edit <code className="text-sm font-mono bg-gray-100 p-1 rounded">src/App.tsx</code> and save to test HMR
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 