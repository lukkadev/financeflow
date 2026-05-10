import {
  Utensils,
  Car,
  Home,
  HeartPulse,
  BookOpen,
  Gamepad2,
  Briefcase,
  TrendingUp,
  Laptop,
  Box,
  type LucideIcon,
} from 'lucide-react'

export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Alimentacao: Utensils,
  Transporte: Car,
  Moradia: Home,
  Saude: HeartPulse,
  Estudos: BookOpen,
  Lazer: Gamepad2,
  Salario: Briefcase,
  Investimentos: TrendingUp,
  Freelance: Laptop,
  Outros: Box,
}

export function getCategoryIcon(name: string): LucideIcon {
  return CATEGORY_ICONS[name] ?? Box
}
