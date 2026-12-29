import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'

const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })))
const Article = lazy(() => import('./pages/Article').then((m) => ({ default: m.Article })))
const Blog = lazy(() => import('./pages/Blog').then((m) => ({ default: m.Blog })))
const Booking = lazy(() => import('./pages/Booking').then((m) => ({ default: m.Booking })))
const Challenge90 = lazy(() => import('./pages/Challenge90').then((m) => ({ default: m.Challenge90 })))
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })))
const Imprint = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Imprint })))
const Privacy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Privacy })))
const ResolvePage = lazy(() => import('./pages/ResolvePage').then((m) => ({ default: m.ResolvePage })))
const Sitemap = lazy(() => import('./pages/Sitemap').then((m) => ({ default: m.Sitemap })))

function PageFallback() {
  return <div className="min-h-[60vh] bg-background" aria-busy="true" />
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="buchen" element={<Booking />} />
            <Route path="booking" element={<Navigate to="/buchen" replace />} />
            <Route path="90-tage-challenge" element={<Challenge90 />} />
            <Route path="challenge" element={<Navigate to="/90-tage-challenge" replace />} />
            <Route path="90-days" element={<Navigate to="/90-tage-challenge" replace />} />
            <Route path="system-start" element={<Navigate to="/" replace />} />
            <Route path="ueber-mich" element={<About />} />
            <Route path="kontakt" element={<Contact />} />
            <Route path="katalog" element={<Navigate to="/" replace />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<Article />} />
            <Route path="sitemap" element={<Sitemap />} />
            <Route path="impressum" element={<Imprint />} />
            <Route path="datenschutz" element={<Privacy />} />
            <Route path=":slug" element={<ResolvePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
