/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds — deep burgundy / wine / maroon
        darkBg: "#2B0B16",
        secondaryBg: "#3C1221",
        tertiaryBg: "#4A1627",
        // Cards
        cardBg: "#5A2233",
        cardBg2: "#6B2A3D",
        // Accents — dusty rose / soft pink
        primaryAccent: "#B46A7D",
        secondaryAccent: "#D59AAA",
        highlightAccent: "#E8B9C4",
        successAccent: "#4ADE80",
        // Text
        textPrimary: "#FFFFFF",
        textSecondary: "#E7D7D7",
        textMuted: "#C9A8AF",
      },
      fontFamily: {
        playfair: ['"Playfair Display"', "serif"],
        poppins: ["Poppins", "sans-serif"],
        sans: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        "glow-primary": "0 0 40px -8px rgba(180, 106, 125, 0.55)",
        "glow-secondary": "0 0 40px -8px rgba(213, 154, 170, 0.5)",
        "glow-soft": "0 8px 32px -8px rgba(43, 11, 22, 0.6)",
        "card-lux": "0 20px 60px -15px rgba(0, 0, 0, 0.5)",
      },
      backgroundImage: {
        "gradient-bg": "linear-gradient(135deg, #2B0B16, #4A1627)",
        "gradient-card": "linear-gradient(145deg, #5A2233, #6B2A3D)",
        "gradient-btn": "linear-gradient(135deg, #B46A7D, #D59AAA)",
      },
      borderRadius: {
        lux: "24px",
        "lux-sm": "20px",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "blob": "blob 12s ease-in-out infinite",
        "shine": "shine 2.5s linear infinite",
        "gradient-shift": "gradient-shift 6s ease infinite",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.95)" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: 0.5, transform: "scale(1)" },
          "50%": { opacity: 0.8, transform: "scale(1.08)" },
        },
      },
    },
  },
  plugins: [],
}
