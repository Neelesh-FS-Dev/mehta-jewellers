import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { SmoothScroll } from './SmoothScroll'
import { GoldRateTicker } from '@/components/common/GoldRateTicker'
import { WhatsAppFloat } from '@/components/common/WhatsAppFloat'
import { ConfigNotice } from '@/components/common/ConfigNotice'

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SmoothScroll />
      <ConfigNotice />
      <GoldRateTicker />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
