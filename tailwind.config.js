/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx,html}"],
  theme: {
    extend: {
      colors: {
        // Tattoo Artist Color Palette - Logical Naming
        cottage: {
          // Background colors - dark charcoal (no blue undertones)
          "bg-primary": "#0c0a09", // Deep charcoal (stone-950)
          "bg-secondary": "#1c1917", // Rich charcoal (stone-900)
          "bg-accent": "#0a0a0a", // Pure black
          "bg-card": "#292524", // Card backgrounds (stone-800)
          "bg-border": "#44403c", // Borders (stone-700)
          "bg-paper": "#0f5132", // Sage green for forms

          // Text colors - clean and readable
          "text-primary": "#f8fafc", // Clean white (slate-50)
          "text-secondary": "#e2e8f0", // Light gray (slate-200)
          "text-muted": "#cbd5e1", // Medium gray (slate-300)
          "text-subtle": "#94a3b8", // Subtle gray (slate-400)
          "text-dim": "#64748b", // Dim gray (slate-500)

          // Accent — violet (summit / creative tech); keeps `cottage-green-*` token names site-wide
          "green-primary": "#a78bfa", // violet-400
          "green-secondary": "#7c3aed", // violet-600
          "green-accent": "#5b21b6", // violet-800
          "green-hover": "#8b5cf6", // violet-500
          "emerald-hover": "#6d28d9", // violet-700
          "green-light": "#c4b5fd", // violet-300

          // Teal / cyan for gradients and glows
          "teal-primary": "#22d3ee", // cyan-400

          // Sage green variants (was named copper)
          "sage-primary": "#059669", // Sage green
          "sage-secondary": "#047857", // Dark sage

          // Clean cream and mint tones
          "cream-primary": "#ecfdf5", // Mint cream
          "cream-secondary": "#d1fae5", // Light mint
        },
      },
      fontFamily: {
        sans: [
          "DM Sans",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "sans-serif",
        ],
        display: ["Syne", "ui-sans-serif", "system-ui", "sans-serif"],
        gothic: ["Syne", "ui-sans-serif", "sans-serif"],
        elegant: ["DM Sans", "ui-sans-serif", "sans-serif"],
      },
      backgroundImage: {
        "cottage-gradient":
          "linear-gradient(to right, var(--tw-gradient-stops))",
        // Base64 SVG avoids Vite `%23noise` resolution noise and esbuild mistaking `//` in `http://` for CSS comments
        "wood-texture":
          "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPScxMDAnIGhlaWdodD0nMTAwJyB2aWV3Qm94PScwIDAgMTAwIDEwMCc+PGZpbHRlciBpZD0nbic+PGZlVHVyYnVsZW5jZSB0eXBlPSdmcmFjdGFsTm9pc2UnIGJhc2VGcmVxdWVuY3k9Jy45JyBudW1PY3RhdmVzPSc0JyBzdGl0Y2hUaWxlcz0nc3RpdGNoJy8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9JzEwMCcgaGVpZ2h0PScxMDAnIGZpbHRlcj0ndXJsKCNuKScgb3BhY2l0eT0nLjEnLz48L3N2Zz4=')",
      },
      boxShadow: {
        cottage:
          "0 10px 25px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2)",
        "cottage-lg":
          "0 20px 40px -3px rgba(0, 0, 0, 0.4), 0 8px 12px -2px rgba(0, 0, 0, 0.3)",
        victorian:
          "0 20px 40px -3px rgba(127, 29, 29, 0.2), 0 8px 12px -2px rgba(127, 29, 29, 0.1)",
        gothic:
          "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
      },
      animation: {
        flicker: "flicker 3s infinite alternate",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        /** One-shot opacity twinkle; duration overridden per orb */
        "fairy-twinkle": "fairyTwinkle 22s ease-in-out forwards",
        "testimonial-in": "testimonialIn 0.45s ease-out both",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "25%": { opacity: "0.6" },
          "50%": { opacity: "0.8" },
          "75%": { opacity: "0.4" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        /** Soft fairy-light breathe — opacity only (transform stays on element) */
        fairyTwinkle: {
          "0%": { opacity: "0" },
          "14%": { opacity: "0.11" },
          "32%": { opacity: "0.04" },
          "52%": { opacity: "0.14" },
          "72%": { opacity: "0.06" },
          "90%": { opacity: "0.1" },
          "100%": { opacity: "0" },
        },
        glow: {
          "0%": { boxShadow: "0 0 8px rgba(13, 148, 136, 0.35)" },
          "100%": { boxShadow: "0 0 28px rgba(13, 148, 136, 0.5)" },
        },
        testimonialIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
