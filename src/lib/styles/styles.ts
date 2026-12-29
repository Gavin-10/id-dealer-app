
const roundedGlassBase = 'border border-white/15 shadow-2xs shadow-white/25';
export const roundedGlass = `glass-background ${roundedGlassBase}`;
export const darkRoundedGlass = `dark-glass-background ${roundedGlassBase}`;

const transitionBase = 'transition duration-300 ease-in-out';
export const transitionSizeSmall = `${transitionBase} md:hover:scale-103`;
export const transitionSizeLarge = `${transitionBase} md:hover:scale-110`;

export const primaryButton = `bg-(--site-real-blue) text-white rounded-md p-3 hover:cursor-pointer ${transitionSizeLarge}`;
export const primaryButtonDisabled = `bg-gray-300 rounded-md p-3 hover:cursor-not-allowed`;
export const secondaryButton = `${transitionSizeLarge} inset-shadow-sm inset-shadow-gray-300 bg-gray-200 hover:cursor-pointer p-3 rounded-md text-gray-800`;
export const roundedGlassButton = `${roundedGlass} ${transitionSizeLarge} hover:cursor-pointer px-5 py-3 rounded-md`;

export const smallTitle = 'font-normal text-4xl';
export const medTitle = 'text-center text-6xl font-semibold';
export const largeTitle = 'text-center text-7xl md:text-9xl font-semibold';

export const glassMenu = `rounded-2xl shadow-2xl border border-gray-200 bg-white py-3 min-w-3xs max-h-[500px] overflow-y-scroll`;
export const glassMenuItem = `p-3 transition duration-200 ease-in hover:bg-gray-200 hover:cursor-pointer`;

const mediumGlassBase = `rounded-md backdrop-blur-md border border-gray-500/40 border-b-gray-300/40`;
export const mediumGlass = `${mediumGlassBase} glare`;
export const mediumGlassButton = `${mediumGlass} ${transitionSizeLarge} hover:cursor-pointer px-5 py-3 rounded-md`;
export const mediumAccentGlass = `rounded-md backdrop-blur-md border border-cyan-300/15 border-b-cyan-500/30 shadow-lg shadow-cyan-500/20 accent-glare`;
export const mediumAccentDisabledGlass = `rounded-md backdrop-blur-md border border-gray-300/15 border-b-gray-500/30 shadow-lg shadow-gray-500/20 accent-glare`;
export const mediumAccentGlassButton = `${mediumAccentGlass} ${transitionSizeLarge} shadow shadow-cyan-500 text-cyan-500 hover:cursor-pointer px-5 py-3 rounded-md`;
export const mediumAccentDisabledGlassButton = `${mediumAccentDisabledGlass} text-gray-500 hover:cursor-not-allowed px-5 py-3 rounded-md`;

export const container = 'm-auto md:w-4/5 sm:w-full p-3';

const inputBase = 'bg-transparent rounded-md w-full ring-0 outline-0 border border-gray-500 transition-colors duration-300 ease-in-out';
export const plainInput = `${inputBase} focus:border-white`;
export const redInput = `${inputBase} focus:border-(--site-real-red)`;
export const blueInput = `${inputBase} focus:border-(--site-real-blue)`;

export const primarySurface = 'rounded-2xl bg-gray-100 shadow-xl';
export const secondarySurface = 'rounded-2xl inset-shadow-sm inset-shadow-gray-300 bg-gray-100';
export const link = 'text-slate-800 transition-colors duration-300 ease-in-out hover:text-(--site-blue)';