import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** دمج كلاسات Tailwind مع حل التعارضات */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/** معرّف قصير يكفي للاستخدام المحلي */
export function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-3)}`
}

/** أول حرفين من الاسم لصورة الحساب */
export function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '؟'
  if (parts.length === 1) return parts[0].slice(0, 2)
  return `${parts[0][0]}${parts[1][0]}`
}
