import type { Config } from "tailwindcss";
import plugin from 'tailwindcss/plugin';
import tailwindScrollbar from 'tailwind-scrollbar';

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-pally)', 'sans-serif'],
        display: ['var(--font-pally)', 'sans-serif'],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        lightBlue: "#ECF4FF",
        darkGray: "#413F3F",
        blue: "#4793FE",
        darkBlue: "#426096",
        blueStroke: '#98C3FF',
        purple: "#956CFC",
        green: "#57AE0C",
        inputText: '#7898D2',
        hoverGreen: "#479306",
        white: "#F1F7FF",
        skyBlue:"#D5EDFF",
        textColor: "#739DE9",
        orange:"#ED9A37",
        darkGreen:'#058D6E',
        lightGreen:'#00DCA9',
       lightOrange:'#FDAC40',
       darkOrange:'#C57306',
       pink:'#F181B9',
       greenLite:'#E2FFF8',
       // Darker brand green: white text on it passes WCAG AA contrast (4.9:1)
       deepGreen:'#3B7A05',
       // Text on lightGreen tiles (7:1)
       inkGreen:'#073B30',
       // The theme remaps 'white' to #F1F7FF, so landing surfaces use paper for pure white
       paper:'#FFFFFF',
       // Playful landing palette: each colour has a darker "toy" edge for chunky shadows
       lp:{
         sky:'#4FB4FE', navy:'#13235B', cream:'#FFF8EC',
         yellow:'#FFC93C', yellowDark:'#D99A00',
         orange:'#FF9A4D', orangeDark:'#D9631A',
         pink:'#FF7AB6', pinkDark:'#D93F86',
         green:'#4ADE8A', greenDark:'#1FA35A',
         purple:'#B39BFF', purpleDark:'#7C5BE0',
         teal:'#4FD8E8', tealDark:'#1BA3B4',
         blue:'#1F6FE5', blueDark:'#1450B0',
       },
      },
      transitionTimingFunction: {
        // Weighted deceleration used for all landing page motion
        brand: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      backgroundImage: {
        'login-background': "url('/images/login_background.svg')",
        'dashboard-background': "url('/images/BackgroundBlue.png')",
        'profile-background': "url('/images/ProfileBackground.png')",
      },
      animation: {
        'wiggle': 'wiggle 0.6s ease-in-out',
        'pop': 'pop 0.35s ease-out',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' },
        },
        pop: {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '70%': { transform: 'scale(1.08)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        }
      }
      
    },
  },
  plugins: [
    tailwindScrollbar,
    plugin(function({ addUtilities }) {
      addUtilities({
        '.hover-scale': {
          '@apply transition-all duration-200': {},
          '&:hover': {
            '@apply shadow-lg scale-[1.02]': {},
          },
          '&:active': {
            '@apply scale-[0.98]': {},
          }
        }
      })
    })
  ],
};

export default config;
