/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 900:"#0B1220",800:"#111A2E",700:"#18243F",600:"#22324F",500:"#33455F" },
        teal: { DEFAULT:"#14B8A6", soft:"#5EEAD4", deep:"#0F766E" },
        amber: { DEFAULT:"#F59E0B", soft:"#FCD34D" },
        paper:"#F6F7F9", cardline:"#E7EAF0",
      },
      fontFamily: { display:["var(--font-display)","Georgia","serif"], sans:["var(--font-sans)","system-ui","sans-serif"], mono:["var(--font-mono)","monospace"] },
      boxShadow: { card:"0 1px 2px rgba(11,18,32,0.04), 0 8px 24px -12px rgba(11,18,32,0.12)", lift:"0 12px 40px -16px rgba(11,18,32,0.30)" },
      keyframes: { "fade-up":{"0%":{opacity:"0",transform:"translateY(12px)"},"100%":{opacity:"1",transform:"translateY(0)"}}, "scale-in":{"0%":{opacity:"0",transform:"scale(0.96)"},"100%":{opacity:"1",transform:"scale(1)"}} },
      animation: { "fade-up":"fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both", "scale-in":"scale-in 0.4s ease both" },
    },
  },
  plugins: [],
};
