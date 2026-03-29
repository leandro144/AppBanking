import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6C47FF",
          50: "#F0ECFF",
          100: "#E1D9FF",
          200: "#C3B3FF",
          300: "#A58DFF",
          400: "#8767FF",
          500: "#6C47FF",
          600: "#5533E0",
          700: "#3E22B8",
          800: "#281690",
          900: "#150B68",
        },
        success: {
          DEFAULT: "#00C896",
          50: "#E6FBF5",
          100: "#CCF7EB",
          200: "#99EFD7",
          300: "#66E7C3",
          400: "#33DFAF",
          500: "#00C896",
          600: "#00A07A",
          700: "#00785C",
          800: "#00503D",
          900: "#00281F",
        },
        danger: {
          DEFAULT: "#FF4D6D",
          50: "#FFF0F3",
          100: "#FFE0E7",
          200: "#FFC2CF",
          300: "#FFA3B7",
          400: "#FF859F",
          500: "#FF4D6D",
          600: "#E0325A",
          700: "#B81A47",
          800: "#900634",
          900: "#680021",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "bounce-light": "bounceLight 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        bounceLight: {
          "0%": { transform: "scale(0.95)" },
          "50%": { transform: "scale(1.02)" },
          "100%": { transform: "scale(1)" },
        },
      },
      boxShadow: {
        "card": "0 4px 24px rgba(108, 71, 255, 0.08)",
        "card-hover": "0 8px 32px rgba(108, 71, 255, 0.16)",
        "glow": "0 0 24px rgba(108, 71, 255, 0.3)",
        "glow-success": "0 0 24px rgba(0, 200, 150, 0.3)",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #6C47FF 0%, #9C74FF 100%)",
        "gradient-dark": "linear-gradient(135deg, #1a0a4a 0%, #2d1a6e 100%)",
        "gradient-card": "linear-gradient(135deg, rgba(108,71,255,0.1) 0%, rgba(156,116,255,0.05) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
