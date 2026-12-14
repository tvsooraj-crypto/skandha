import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import { About, Destinations, DestinationDetail, Packages, PackageDetail, Services, ServiceDetail, Testimonials, NotFound } from './pages/Explore.jsx'
import Contact from './pages/Contact.jsx'
import Gallery from './pages/Gallery.jsx'

export default function App() {
  return <Routes><Route element={<Layout />}><Route index element={<Home />} /><Route path="about" element={<About />} /><Route path="destinations" element={<Destinations />} /><Route path="destinations/:slug" element={<DestinationDetail />} /><Route path="packages" element={<Packages />} /><Route path="packages/:slug" element={<PackageDetail />} /><Route path="services" element={<Services />} /><Route path="services/:slug" element={<ServiceDetail />} /><Route path="gallery" element={<Gallery />} /><Route path="testimonials" element={<Testimonials />} /><Route path="contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Route></Routes>
}
