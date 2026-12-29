import NavigationProvider from '@/components/motion/NavigationProvider'

export default function PromoLayout({ children }: { children: React.ReactNode }) {
  return <NavigationProvider>{children}</NavigationProvider>
}
