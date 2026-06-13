import {
  Layout,
  ShoppingCart,
  CalendarCheck,
  Globe,
  GraduationCap,
  FlaskConical,
  Search,
  PenTool,
  Code,
  Rocket,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react'
import { Github, Linkedin, Twitter } from '@/components/ui/brand-icons'

type IconComponent = LucideIcon | typeof Github

const iconMap: Record<string, IconComponent> = {
  Layout,
  ShoppingCart,
  CalendarCheck,
  Globe,
  GraduationCap,
  FlaskConical,
  Search,
  PenTool,
  Code,
  Rocket,
  Github,
  Linkedin,
  Twitter,
  MessageCircle,
}

export function getIcon(name: string): IconComponent {
  return iconMap[name] ?? Layout
}

export const serviceIconOptions = [
  'Layout',
  'ShoppingCart',
  'CalendarCheck',
  'Globe',
  'GraduationCap',
  'FlaskConical',
]

export const processIconOptions = ['Search', 'PenTool', 'Code', 'Rocket']

export const socialIconOptions = ['Github', 'Linkedin', 'Twitter', 'MessageCircle']
