import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Index from './pages/Index'
import Ideas from './pages/Ideas'
import MyIdeas from './pages/MyIdeas'
import News from './pages/News'
import SchoolDetail from './pages/SchoolDetail'
import Pricing from './pages/Pricing'
import Leagues from './pages/Leagues'
import LeagueDetail from './pages/LeagueDetail'

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/index" element={<Index />} />
          <Route path="/ideas" element={<Ideas />} />
          <Route path="/my-ideas" element={<MyIdeas />} />
          <Route path="/news" element={<News />} />
          <Route path="/school/:id" element={<SchoolDetail />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/leagues" element={<Leagues />} />
          <Route path="/league/:id" element={<LeagueDetail />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
