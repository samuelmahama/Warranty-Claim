import { useState } from 'react'
import { ThemeProvider } from '@/components/theme-provider'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero'
import { AnimatedProducts } from '@/components/animated-products'
import { ContactSales } from '@/components/contact-sales'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'contact-sales'>('home')

  const handleNavigateToContact = () => {
    setCurrentPage('contact-sales')
    window.scrollTo(0, 0)
  }

  const handleBackToHome = () => {
    setCurrentPage('home')
    window.scrollTo(0, 0)
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      {currentPage === 'home' ? (
        <div className="relative w-full min-h-screen bg-[#0a0e27] overflow-hidden">
          {/* Animated 3D Product Background */}
          <AnimatedProducts />

          {/* Content Layer */}
          <div className="relative z-10 w-full">
            <Header />
            <HeroSection onContactSalesClick={handleNavigateToContact} />
          </div>
        </div>
      ) : (
        <ContactSales onBackHome={handleBackToHome} />
      )}
    </ThemeProvider>
  )
}

export default App
