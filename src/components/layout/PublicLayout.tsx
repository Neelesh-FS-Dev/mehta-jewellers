import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { ScrollToTop } from './ScrollToTop'
import { GoldRateTicker } from '@/components/common/GoldRateTicker'
import { WhatsAppFloat } from '@/components/common/WhatsAppFloat'
import { ConfigNotice } from '@/components/common/ConfigNotice'

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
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
