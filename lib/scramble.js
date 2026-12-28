const SIGNS = "ABCDEFGHKLMNPRSTUVXYZ0123456789#%&*+=?";

// Swaps every letter for a sign and keeps the spaces, so the lines stay the same shape. A new `turn` gives new signs.
export const scramble = (text, turn) => text.replace(/\S/g, (_, i) => SIGNS[((Math.imul(i + 1, 7919) ^ Math.imul(turn + i * i, 104729)) >>> 7) % SIGNS.length]);
