import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
export function capitalizeFirstLetter(sentence) {
    if (sentence.length === 0) return sentence; // Kiểm tra chuỗi rỗng
    return sentence.charAt(0).toUpperCase() + sentence.slice(1);
}
