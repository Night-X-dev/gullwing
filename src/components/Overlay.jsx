import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'

function Overlay({ isVisionOpen, setIsVisionOpen }) {
  const menuItems = ['Vizyon', 'Tasarım', 'Mühendislik', 'Reha Altınok']
  const contentRef = useRef()
  const [activeView, setActiveView] = useState(isVisionOpen ? 'vision' : 'hero')

  const handleMenuClick = (item) => {
    if (item === 'Reha Altınok') {
      window.open('https://www.instagram.com/rehaaltinok/', '_blank')
    }
  }

  const [showMobileDetails, setShowMobileDetails] = useState(false)

  const toggleView = (target) => {
    const tl = gsap.timeline({
      onComplete: () => {
        setIsVisionOpen(target === 'vision')
        setActiveView(target)
        setShowMobileDetails(false) // Reset details state on view change
        // Fade in new content
        gsap.fromTo(contentRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out' }
        )
      }
    })

    // Fade out current content
    tl.to(contentRef.current, { opacity: 0, y: -10, duration: 0.8, ease: 'power4.inOut' })
  }

  // Handle external triggers (camera animations usually sync here)
  useEffect(() => {
    if (isVisionOpen && activeView !== 'vision') {
      setActiveView('vision')
      setShowMobileDetails(false)
    } else if (!isVisionOpen && activeView !== 'hero') {
      setActiveView('hero')
    }
  }, [isVisionOpen])

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6 md:p-12 font-['Inter'] transition-opacity duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-0 pointer-events-auto">
        <div className="flex flex-col">
          <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.4em] text-[#121212]/30 mb-1 md:mb-2 font-['Space_Grotesk']">A Reha Altınok Signature</span>
          <h1 className="text-2xl md:text-3xl font-normal tracking-[-0.01em] text-[#121212] font-['Playfair_Display']">Project Gullwing</h1>
        </div>

        <nav className="flex flex-wrap gap-4 md:gap-10">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => handleMenuClick(item)}
              className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-extrabold text-[#121212] hover:opacity-50 transition-opacity font-['Inter']"
            >
              {item}
            </button>
          ))}
          {activeView === 'vision' && (
            <button
              onClick={() => toggleView('hero')}
              className="flex items-center gap-2 text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-extrabold text-[#121212] hover:opacity-50 transition-opacity md:ml-4 font-['Inter']"
            >
              {"<- Geri Dön"}
            </button>
          )}
        </nav>
      </header>

      {/* Footer / Main Content */}
      <main ref={contentRef} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 md:gap-0 pointer-events-auto w-full">
        {activeView === 'hero' ? (
          <>
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-normal tracking-[-0.01em] text-[#121212] leading-[1.2] mb-6 md:mb-8 whitespace-pre-line font-['Playfair_Display']">
                Efsane.{"\n"}Yeniden.
              </h2>
              <p className="text-[13px] md:text-[14px] text-[#121212]/80 leading-[1.8] max-w-xs md:max-w-sm font-medium font-['Inter']">
                İkonik martı kanat silüeti, Reha Altınok imzasıyla, modern mühendislik ve el işçiliğiyle sıfırdan inşa ediliyor.
              </p>
            </div>

            <button
              onClick={() => toggleView('vision')}
              className="group relative w-full md:w-auto px-12 md:px-16 py-5 md:py-6 bg-[#121212] text-white text-[10px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.5em] font-bold overflow-hidden transition-all hover:pr-24 font-['Inter']"
            >
              <span className="relative z-10 transition-transform group-hover:-translate-x-3 block">Projeyi Keşfet</span>
              <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 -translate-x-6 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                →
              </div>
            </button>
          </>
        ) : (
          <div className="w-full flex flex-col items-center">
            {/* Mobile Reveal Button */}
            {!showMobileDetails && (
              <button 
                onClick={() => setShowMobileDetails(true)}
                className="md:hidden flex flex-col items-center gap-3 group mb-8 animate-fade-in"
              >
                <div className="w-12 h-12 rounded-full border border-[#121212]/10 flex items-center justify-center bg-white/40 backdrop-blur-md group-hover:bg-[#121212] group-hover:text-white transition-all duration-500">
                  <span className="text-xl">+</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#121212]/60">Detayları Keşfet</span>
              </button>
            )}

            {/* Content Container */}
            <div className={`w-full grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24 p-8 md:p-16 border-t border-[#121212]/10 bg-white/60 backdrop-blur-3xl rounded-t-3xl shadow-[0_-20px_50px_rgba(0,0,0,0.05)] transition-all duration-700 ease-in-out ${
              showMobileDetails ? 'opacity-100 translate-y-0 visible' : 'md:opacity-100 md:translate-y-0 opacity-0 translate-y-12 invisible md:visible h-0 md:h-auto overflow-hidden'
            }`}>
              {/* Close Button Mobile */}
              <button 
                onClick={() => setShowMobileDetails(false)}
                className="md:hidden absolute top-6 right-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#121212]/40"
              >
                [ Kapat ]
              </button>

              <div className="flex flex-col gap-4 md:gap-6">
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] text-[#121212]/30 font-['Space_Grotesk']">MİRAS</span>
                <p className="text-[12px] md:text-[13px] leading-[1.8] text-[#121212]/90 font-medium font-['Inter']">
                  Orijinal 300 SL'in zamansız çizgilerine sadık kalarak, otomotiv tarihinin en ikonik formunu geleceğe taşıyoruz.
                </p>
              </div>
              <div className="flex flex-col gap-4 md:gap-6">
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] text-[#121212]/30 font-['Space_Grotesk']">MODERN İŞÇİLİK</span>
                <p className="text-[12px] md:text-[13px] leading-[1.8] text-[#121212]/90 font-medium font-['Inter']">
                  Tamamen elde üretilen özel şasi ve güncel materyallerle, geçmişin ruhunu günümüzün rijitlik standartlarıyla buluşturuyoruz.
                </p>
              </div>
              <div className="flex flex-col gap-4 md:gap-6">
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] text-[#121212]/30 font-['Space_Grotesk']">YENİ NESİL GÜÇ</span>
                <p className="text-[12px] md:text-[13px] leading-[1.8] text-[#121212]/90 font-medium font-['Inter']">
                  Kaputun altında sadece nostalji değil; modern sürüş dinamikleri, güncel aktarma organları ve tavizsiz mühendislik yatıyor.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
      {/* Side Label */}
      {activeView === 'hero' && (
        <div className="hidden md:flex absolute left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-left items-center gap-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.7em] text-[#121212]/30 font-['Space_Grotesk']">01 / YENİDEN DOĞUŞ</span>
          <div className="w-20 h-[1px] bg-[#121212]/10" />
        </div>
      )}
    </div>
  )
}

export default Overlay
