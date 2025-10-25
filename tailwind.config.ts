import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        treebrown: "rgb(64, 63, 37)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: "#d4af37",
        "gold-light": "#f4d03f",
        "dark-green": "#0d1a0d",
        "forest-green": "#1a2e1a",
        "charcoal": "#0a0a0a",
        "text-light": "#f5f5f5",
        "text-gray": "#e8e8e8",
        "text-muted": "#d0d0d0",
        "text-placeholder": "rgba(255, 255, 255, 0.6)",
      },
      fontFamily: {
        'cinzel': ['Cinzel', 'serif'],
        'cormorant': ['Cormorant Garamond', 'serif'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "treasure-gradient": "linear-gradient(135deg, #0d1a0d 0%, #1a2e1a 30%, #0a0a0a 70%, #000000 100%)",
        "gold-gradient": "linear-gradient(135deg, #d4af37, #f4d03f)",
        "border-gradient": "linear-gradient(45deg, #d4af37, #ffffff, #d4af37)",
        "scrollbar-gradient": "linear-gradient(180deg, #d4af37, #ffffff)",
        "scrollbar-hover-gradient": "linear-gradient(180deg, #ffffff, #d4af37)",
      },
      animation: {
        'shimmer': 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { opacity: '0.5' },
          '50%': { opacity: '1' },
          '100%': { opacity: '0.5' },
        },
      },
      // spacing: {
      //   '15': '3.75rem',
      //   '18': '4.5rem',
      //   '22': '5.5rem',
      //   '26': '6.5rem',
      //   '30': '7.5rem',
      //   '34': '8.5rem',
      //   '38': '9.5rem',
      //   '42': '10.5rem',
      //   '46': '11.5rem',
      //   '50': '12.5rem',
      //   '54': '13.5rem',
      //   '58': '14.5rem',
      //   '62': '15.5rem',
      //   '66': '16.5rem',
      //   '70': '17.5rem',
      //   '74': '18.5rem',
      //   '78': '19.5rem',
      //   '82': '20.5rem',
      //   '86': '21.5rem',
      //   '90': '22.5rem',
      //   '94': '23.5rem',
      //   '98': '24.5rem',
      // },
      fontSize: {
        '3.5xl': '2.125rem',
        '4.5xl': '2.5rem',
      },
      letterSpacing: {
        'widest': '0.2em',
        'widest-lg': '0.3em',
      },
      boxShadow: {
        'gold': '0 4px 15px rgba(0, 0, 0, 0.3)',
        'gold-hover': '0 6px 20px rgba(212, 175, 55, 0.4)',
        'gold-focus': '0 0 10px rgba(212, 175, 55, 0.3)',
        'gold-button': '0 5px 15px rgba(212, 175, 55, 0.4)',
        'content': '0 0 30px rgba(212, 175, 55, 0.3), inset 0 0 30px rgba(255, 255, 255, 0.1)',
        'text-hover': '0 8px 25px rgba(0, 0, 0, 0.4)',
        'nav-hover': '0 10px 30px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
};
export default config;
