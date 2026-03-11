import React from 'react'

const Section = () => {
    return (
        <section className="mt-[90px] px-10 text-center">

            <span className="text-emerald-500 font-semibold 
            border border-emerald-400/40
            hover:shadow-xl hover:-translate-y-1 transition
            inline-block text-xl px-8 py-3 rounded-full shadow-md">
                Protecting Animals with the Power of AI
            </span>

            <div className="py-20 max-w-4xl mx-auto">

                 <div className="flex justify-center my-10">

                    <div className="relative w-24 h-24 flex items-center justify-center">

                        {/* glow */}
                        <div className="absolute w-24 h-24 rounded-full bg-emerald-400/20 blur-xl animate-pulse"></div>

                        {/* rotating ring */}
                        <div className="absolute w-20 h-20 border border-emerald-400/40 rounded-full animate-spin"></div>

                        {/* icon */}
                        <span className="text-3xl animate-bounce">🐾</span>

                    </div>

                </div>

                {/* First line */}
                <p className="text-6xl font-semibold text-slate-900">
                    <span className="bg-gradient-to-b from-emerald-400 via-emerald-200 to-emerald-400
                    bg-[length:100%_200%] bg-clip-text text-transparent animate-shimmer">
                        AI-powered detection to help identify
                    </span>
                </p>

                {/* Animation in the middle */}
               

                {/* Second line */}
                <p className="text-3xl px-4 py-5 font-medium text-slate-900">
                    injuries in animals and support faster care for those who cannot speak for themselves.
                </p>

                <p className="text-md font-thin max-w-2xl mx-auto">
                    This platform uses artificial intelligence to analyze images and assist in recognizing possible injuries in animals. By providing quick insights,
                    it helps caretakers and rescuers respond faster and support better animal welfare.
                </p>

            </div>

        </section>
    )
}

export default Section