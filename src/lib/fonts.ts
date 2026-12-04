import { Poppins } from "next/font/google";

// Body font for the landing and sign in pages; headings use Pally (font-display).
export const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
