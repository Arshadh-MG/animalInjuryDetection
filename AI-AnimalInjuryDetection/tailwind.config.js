/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './index.html',
  ],
   theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'Outfit', 'sans-serif'],
        quick: ['Quicksand', 'Outfit', 'sans-serif'],
      },
     
      animation: {
        typewriter: 'typewriter 4s steps(30) 1s forwards, blink 0.75s step-end infinite',
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
         typewriter: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        blink: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: 'currentColor' },
        },
        
        shimmer: {
          "0%": { backgroundPosition: "0 200%" },
          "100%": { backgroundPosition: "0 -200%" },
        },
      },
    },
  },
}
