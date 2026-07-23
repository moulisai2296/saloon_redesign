import type { Config } from "tailwindcss";

/**
 * Design tokens — Fusion Salon (v2, orange-red).
 * Brand identity is vibrant orangish-red (vermilion → deep red) over warm charcoal + cream.
 * Components consume these tokens, never raw hex.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm neutral base
        cream: "#FFF9F5", // page background
        surface: "#FFFFFF", // cards
        muted: "#FBEEE7", // warm tinted section fills
        // Warm charcoal ink scale
        ink: {
          DEFAULT: "#231A15", // primary text
          soft: "#6B574C", // secondary text (>=6:1 on cream)
          mute: "#8A7268", // tertiary / captions (large text only)
        },
        charcoal: {
          DEFAULT: "#1A1310", // dark hero / dark sections
          800: "#241A15",
          700: "#33251E",
        },
        // Primary brand — orange-red (vermilion) scale
        brand: {
          50: "#FFF3EE",
          100: "#FFE3D6",
          200: "#FFC4AC",
          300: "#FF9E7A",
          400: "#FB7449",
          500: "#F0521F", // primary
          600: "#DC3F12", // hover / accents on light
          700: "#B7300E", // text on light (>=4.5:1 on cream)
          800: "#8F2610",
          900: "#6B1F11",
        },
        amber: {
          DEFAULT: "#F6A821", // rating stars only
        },
        border: {
          DEFAULT: "#F0E1D8",
          strong: "#E4CDBF",
        },
        whatsapp: "#25D366", // brand-locked
        destructive: "#DC2626",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      spacing: {
        section: "clamp(3.5rem, 7vw, 5.5rem)",
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        md: "14px",
        lg: "20px",
        xl: "28px",
        "2xl": "36px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(35,26,21,0.06)",
        md: "0 8px 24px rgba(35,26,21,0.08)",
        lg: "0 18px 40px rgba(35,26,21,0.12)",
        xl: "0 30px 60px rgba(35,26,21,0.16)",
        brand: "0 14px 34px rgba(240,82,31,0.34)",
        "brand-sm": "0 8px 20px rgba(240,82,31,0.28)",
      },
      maxWidth: { content: "1200px" },
      backgroundImage: {
        "grad-brand": "linear-gradient(135deg, #FB7449 0%, #F0521F 48%, #DC3F12 100%)",
        "grad-brand-soft": "linear-gradient(135deg, #FFB489 0%, #F0521F 100%)",
      },
      keyframes: {
        "reveal-up": {
          "0%": { opacity: "0", transform: "translateY(26px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "float-slow": {
          "0%,100%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-18px) scale(1.03)" },
        },
        "gradient-shift": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1) translate(0,0)" },
          "100%": { transform: "scale(1.12) translate(-1.5%, -1.5%)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.5" },
          "70%,100%": { transform: "scale(1.6)", opacity: "0" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        "reveal-up": "reveal-up 0.7s cubic-bezier(0.22,0.61,0.36,1) both",
        "fade-in": "fade-in 0.5s ease both",
        float: "float 5s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "ken-burns": "ken-burns 18s ease-out forwards",
        marquee: "marquee 30s linear infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.66,0,0,1) infinite",
        "spin-slow": "spin-slow 22s linear infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22,0.61,0.36,1)",
        "back-out": "cubic-bezier(0.34,1.56,0.64,1)",
      },
    },
  },
  plugins: [],
};

export default config;
