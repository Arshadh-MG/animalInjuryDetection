import React from "react";
import RevealOnScroll from "./RevealOnScroll.jsx";

const Grid = () => {
  return (
    <div className="px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Card 1 */}
        <RevealOnScroll direction="left" delay={60} className="h-full">
          <div className="group flex flex-col justify-between h-80 rounded-2xl p-7 
        bg-gradient-to-br from-emerald-50 to-white
        border border-emerald-100
        shadow-sm hover:shadow-xl hover:-translate-y-2 
        transition-all duration-300">

            <div>
              <div className="text-3xl mb-4">📷</div>

              <p className="text-emerald-600 text-sm font-semibold tracking-wider">
                INPUT
              </p>

              <h2 className="text-2xl font-bold mt-2 text-slate-900">
                Image & Webcam Capture
              </h2>

              <p className="text-slate-600 mt-3 leading-relaxed text-sm">
                Capture an animal image using your webcam or upload a photo.
                The image is instantly prepared and sent for AI analysis.
              </p>
            </div>

            <div className="flex gap-2 mt-6 flex-wrap text-xs">
              <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full">
                React
              </span>
              <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full">
                Webcam API
              </span>
              <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full">
                Image Upload
              </span>
            </div>
          </div>
        </RevealOnScroll>


        {/* Card 2 */}
        <RevealOnScroll direction="up" delay={120} className="h-full">
          <div className="group flex flex-col justify-between h-80 rounded-2xl p-7 
        bg-gradient-to-br from-emerald-50 to-white
        border border-emerald-100
        shadow-sm hover:shadow-xl hover:-translate-y-2 
        transition-all duration-300">

            <div>
              <div className="text-3xl mb-4">🧠</div>

              <p className="text-emerald-600 text-sm font-semibold tracking-wider">
                PROCESSING
              </p>

              <h2 className="text-2xl font-bold mt-2 text-slate-900">
                AI Injury Detection
              </h2>

              <p className="text-slate-600 mt-3 leading-relaxed text-sm">
                A Python model running on Flask analyzes the image to detect
                the animal species and identify possible injuries using
                computer vision.
              </p>
            </div>

            <div className="flex gap-2 mt-6 flex-wrap text-xs">
              <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full">
                Python
              </span>
              <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full">
                Flask
              </span>
              <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full">
                Computer Vision
              </span>
            </div>
          </div>
        </RevealOnScroll>


        {/* Card 3 */}
        <RevealOnScroll direction="right" delay={180} className="h-full">
          <div className="group flex flex-col justify-between h-80 rounded-2xl p-7 
        bg-gradient-to-br from-emerald-50 to-white
        border border-emerald-100
        shadow-sm hover:shadow-xl hover:-translate-y-2 
        transition-all duration-300">

            <div>
              <div className="text-3xl mb-4">🚨</div>

              <p className="text-emerald-600 text-sm font-semibold tracking-wider">
                OUTPUT
              </p>

              <h2 className="text-2xl font-bold mt-2 text-slate-900">
                Alert & Location Mapping
              </h2>

              <p className="text-slate-600 mt-3 leading-relaxed text-sm">
                The system displays the detected animal and injury status.
                If an injury is found, an alert appears and the location
                is shown on the map for quick assistance.
              </p>
            </div>

            <div className="flex gap-2 mt-6 flex-wrap text-xs">
              <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full">
                Detection Result
              </span>
              <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full">
                Injury Alert
              </span>
              <span className="px-3 py-1 bg-white border border-emerald-100 rounded-full">
                Map View
              </span>
            </div>
          </div>
        </RevealOnScroll>

      </div>
    </div>
  );
};

export default Grid;
