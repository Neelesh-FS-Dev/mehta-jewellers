import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { PageLoader } from '@/components/ui/Spinner'

// Public pages
import Home from '@/pages/public/Home'
const Collections = lazy(() => import('@/pages/public/Collections'))
const CollectionDetail = lazy(() => import('@/pages/public/CollectionDetail'))
const CategoriesPage = lazy(() => import('@/pages/public/Categories'))
const CategoryDetail = lazy(() => import('@/pages/public/CategoryDetail'))
const ProductDetail = lazy(() => import('@/pages/public/ProductDetail'))
const About = lazy(() => import('@/pages/public/About'))
const Contact = lazy(() => import('@/pages/public/Contact'))
const Appointment = lazy(() => import('@/pages/public/Appointment'))
const NotFound = lazy(() => import('@/pages/public/NotFound'))

// Admin pages
const Login = lazy(() => import('@/pages/admin/Login'))
const Dashboard = lazy(() => import('@/pages/admin/Dashboard'))
const ProductsAdmin = lazy(() => import('@/pages/admin/ProductsAdmin'))
const CollectionsAdmin = lazy(() => import('@/pages/admin/CollectionsAdmin'))
const CategoriesAdmin = lazy(() => import('@/pages/admin/CategoriesAdmin'))
const GalleryAdmin = lazy(() => import('@/pages/admin/GalleryAdmin'))
const TestimonialsAdmin = lazy(() => import('@/pages/admin/TestimonialsAdmin'))
const GoldRatesAdmin = lazy(() => import('@/pages/admin/GoldRatesAdmin'))
const InquiriesAdmin = lazy(() => import('@/pages/admin/InquiriesAdmin'))
const AppointmentsAdmin = lazy(() => import('@/pages/admin/AppointmentsAdmin'))

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public site */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="collections" element={<Collections />} />
          <Route path="collections/:slug" element={<CollectionDetail />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="categories/:slug" element={<CategoryDetail />} />
          <Route path="product/:slug" element={<ProductDetail />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="appointment" element={<Appointment />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin login (public) */}
        <Route path="/admin/login" element={<Login />} />

        {/* Admin (protected) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<ProductsAdmin />} />
            <Route path="collections" element={<CollectionsAdmin />} />
            <Route path="categories" element={<CategoriesAdmin />} />
            <Route path="gallery" element={<GalleryAdmin />} />
            <Route path="testimonials" element={<TestimonialsAdmin />} />
            <Route path="gold-rates" element={<GoldRatesAdmin />} />
            <Route path="inquiries" element={<InquiriesAdmin />} />
            <Route path="appointments" element={<AppointmentsAdmin />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  )
}
