import { Search } from 'lucide-react'
import React from 'react'

const HowItWorks = () => {
  return (
    <div className="min-h-52">

      <div className="flex gap-2 justify-center items-center">
        <Search className="text-emerald-500 shrink-0" />
        <span className="w-[28ch]">
          <span className="inline-block text-center font-semibold text-2xl text-emerald-500 overflow-hidden whitespace-nowrap animate-typewriter">
            Want to see how it works?
          </span>
        </span>
      </div>

      <div className="flex py-20 max-w-6xl mx-auto items-center">

        {/* STEP 1 */}
        <div className="flex flex-col items-center text-center">
          <div className="w-[92px] h-[92px]    hover:-translate-y-1 rounded-full border border-emerald-500
            hover:bg-transparent hover:text-emerald-500 transition cursor-pointer
          text-2xl text-white bg-emerald-500 flex items-center justify-center">
            1
          </div>
          <span className="mt-3 font-medium text-slate-700">
            Upload Image 
          </span>
          <p className="text-sm text-gray-500 max-w-[120px]">
            Upload a photo of the animal for analysis
          </p>
        </div>

        <div className="flex-1 border-b-2 border-gray-300"></div>

        {/* STEP 2 */}
        <div className="flex flex-col items-center text-center">
          <div className="w-[92px] h-[92px] rounded-full border hover:-translate-y-1  border-emerald-500
         hover:bg-transparent hover:text-emerald-500 transition cursor-pointer
          text-2xl text-white bg-emerald-500 flex items-center justify-center">
            2
          </div>
          <span className="mt-3 font-medium text-slate-700">
            AI Analysis
          </span>
          <p className="text-sm text-gray-500 max-w-[120px]">
            Our AI analyzes the image to detect possible injuries
          </p>
        </div>

        <div className="flex-1 border-b-2 border-gray-300"></div>

        {/* STEP 3 */}
        <div className="flex flex-col items-center text-center">
          <div className="w-[92px] h-[92px] rounded-full border border-emerald-500 
          hover:bg-transparent hover:text-emerald-500 transition
           hover:-translate-y-1
          cursor-pointer
          text-2xl text-white bg-emerald-500 flex items-center justify-center">
            3
          </div>
          <span className="mt-3 font-medium text-slate-700 leading-relaxed ">
            Get Insights
          </span>
          <p className="text-sm text-gray-500 max-w-[120px]">
            Receive quick insights to help the animal faster
          </p>
        </div>

      </div>

    </div>
  )
}

export default HowItWorks
