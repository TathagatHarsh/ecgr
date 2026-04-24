import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getTierColor(tier: string) {
  switch (tier.toLowerCase()) {
    case 'platinum': return 'text-purple-700'
    case 'gold': return 'text-amber-700'
    case 'silver': return 'text-slate-700'
    default: return 'text-orange-700'
  }
}

export function getTierBgColor(tier: string) {
  switch (tier.toLowerCase()) {
    case 'platinum': return 'bg-purple-100'
    case 'gold': return 'bg-amber-100'
    case 'silver': return 'bg-slate-100'
    default: return 'bg-orange-100'
  }
}

export function getRatingColor(rating: number) {
  if (rating >= 4.5) return 'text-green-600'
  if (rating >= 4.0) return 'text-blue-600'
  if (rating >= 3.0) return 'text-yellow-600'
  return 'text-red-600'
}
