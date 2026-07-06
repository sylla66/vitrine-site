import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout'
import Home from '@/pages/home'
import Services from '@/pages/services'
import About from '@/pages/about'
import Blog from '@/pages/blog'
import BlogPost from '@/pages/blog-post'
import Contact from '@/pages/contact'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}
