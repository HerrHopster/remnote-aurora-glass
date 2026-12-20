// Each pair shares a foreground within its mode, including hover.
export const palettes = {
  indigo: ['#3445bc','#5939b9','#aabaff','#c3abff'],
  violet: ['#6428af','#892b96','#c7aaff','#ecafff'],
  rose:   ['#ab1f57','#a63535','#ffa6c6','#ffb394'],
  teal:   ['#00655c','#13568b','#64e5ca','#84ccff'],
  amber:  ['#894900','#9b350f','#ffcf72','#ff9c64'],
} as const;
export type Accent = keyof typeof palettes;
