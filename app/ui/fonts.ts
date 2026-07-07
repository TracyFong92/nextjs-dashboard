// /app/ui/fonts.ts
import { Playfair_Display, Lusitana } from 'next/font/google';


export const play = Playfair_Display({ 
  subsets: ['latin'], 
  weight: ['400', '700'], 
});

export const lusitana = Lusitana({ 
  subsets: ['latin'], 
  weight: ['400', '700'], 
});