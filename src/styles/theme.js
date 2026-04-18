/**
 * Tailwind Theme Constants
 * Import these in your components instead of repeating class strings
 */

// Font family for headings (Urbanist)
export const fontHeading = "font-['Urbanist',system-ui,-apple-system,sans-serif]";

// Font family for body text (Lato)
export const fontBody = "font-['Lato',system-ui,-apple-system,sans-serif]";

// Custom color classes
export const colors = {
  ethiopianGreen: 'text-[#078930]',
  ethiopianGreenBg: 'bg-[#078930]',
  amberGold: 'text-[#EF9B0F]',
  amberGoldBg: 'bg-[#EF9B0F]',
  ethiopianRed: 'text-[#DA020E]',
  ethiopianRedBg: 'bg-[#DA020E]',
};

// Common animation classes
export const animations = {
  fadeIn: 'animate-fadeIn',
  spin: 'animate-spin',
};

// Gradient buttons
export const btnPrimary = "w-full py-3 px-4 bg-gradient-to-r from-[#078930] to-green-700 text-white font-semibold rounded-xl hover:shadow-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed";

// Form input styles
export const formInput = "w-full px-4 py-2.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-colors";

// Card styles
export const card = "bg-white rounded-2xl shadow-lg p-8";

// Alert styles
export const alertError = "flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4";
export const alertSuccess = "flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm mb-4";
