import { useEffect, useRef } from "react";
import { SiTiktok } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function TikTokWidget() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://www.tiktok.com/embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const tiktokVideos = [
    {
      id: "7551456787757567254",
      url: "https://www.tiktok.com/@agenzia2servizi/video/7551456787757567254"
    },
    {
      id: "7550608272034696470",
      url: "https://www.tiktok.com/@agenzia2servizi/video/7550608272034696470"
    },
    {
      id: "7550593639466994966",
      url: "https://www.tiktok.com/@agenzia2servizi/video/7550593639466994966"
    },
    {
      id: "7530903508275514646",
      url: "https://www.tiktok.com/@agenzia2servizi/video/7530903508275514646"
    },
    {
      id: "7550608272034696470-2",
      url: "https://www.tiktok.com/@agenzia2servizi/video/7550608272034696470"
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 240;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      const targetScroll = direction === 'left' 
        ? currentScroll - scrollAmount 
        : currentScroll + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#00f2ea] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#ff0050] rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#00f2ea] rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* TikTok Icon with gradient background */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00f2ea] via-[#ff0050] to-[#00f2ea] rounded-2xl blur-lg opacity-75 animate-pulse"></div>
              <div className="relative bg-black rounded-2xl p-6">
                <SiTiktok className="h-16 w-16 md:h-20 md:w-20" style={{ color: '#ffffff' }} />
              </div>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Seguici su TikTok
          </h3>
          
          {/* Description */}
          <p className="text-gray-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Scopri le nostre proprietà in video! Tour virtuali, consigli immobiliari e molto altro su <span className="font-bold text-white">@agenzia2servizi</span>
          </p>

          {/* Video Carousel - Scorrimento Orizzontale */}
          <div className="relative mb-12">
            {/* Freccia Sinistra */}
            <button
              onClick={() => scroll('left')}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 bg-gradient-to-r from-[#00f2ea] to-[#ff0050] hover:from-[#00d9d1] hover:to-[#e6004a] text-white rounded-full p-3 md:p-4 shadow-2xl hover:shadow-[#00f2ea]/50 transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
              aria-label="Scorri a sinistra"
              data-testid="button-scroll-left"
            >
              <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
            </button>

            {/* Freccia Destra */}
            <button
              onClick={() => scroll('right')}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 bg-gradient-to-r from-[#00f2ea] to-[#ff0050] hover:from-[#00d9d1] hover:to-[#e6004a] text-white rounded-full p-3 md:p-4 shadow-2xl hover:shadow-[#00f2ea]/50 transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
              aria-label="Scorri a destra"
              data-testid="button-scroll-right"
            >
              <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
            </button>

            <div 
              ref={scrollContainerRef}
              className="scrollbar-hide pb-6"
              style={{ 
                overflowX: 'scroll',
                overflowY: 'hidden',
                WebkitOverflowScrolling: 'touch',
                whiteSpace: 'nowrap',
                scrollSnapType: 'x mandatory',
                padding: '0 1rem',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}
            >
              {tiktokVideos.map((video) => (
                <div 
                  key={video.id}
                  style={{ 
                    display: 'inline-block',
                    verticalAlign: 'top',
                    scrollSnapAlign: 'center',
                    width: '220px',
                    marginRight: '1rem',
                    whiteSpace: 'normal',
                    maxHeight: '500px',
                    overflow: 'hidden'
                  }}
                  data-testid={`tiktok-video-${video.id}`}
                >
                  <blockquote
                    className="tiktok-embed"
                    cite={video.url}
                    data-video-id={video.id}
                    style={{ 
                      width: '220px',
                      margin: '0',
                      maxWidth: '220px',
                      transform: 'scale(0.85)',
                      transformOrigin: 'top center'
                    }}
                  >
                    <section>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        title="@agenzia2servizi"
                        href={video.url}
                      >
                        @agenzia2servizi
                      </a>
                    </section>
                  </blockquote>
                </div>
              ))}
            </div>
            {/* Scroll Indicator - Solo Mobile */}
            <div className="md:hidden text-center text-gray-400 text-sm mt-2">
              Usa le frecce per navigare
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="https://www.tiktok.com/@agenzia2servizi"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-tiktok-follow"
          >
            <Button 
              size="lg"
              className="bg-gradient-to-r from-[#00f2ea] to-[#ff0050] hover:from-[#00d9d1] hover:to-[#e6004a] text-white font-bold text-lg px-8 py-6 rounded-full shadow-2xl hover:shadow-[#00f2ea]/50 transition-all duration-300 transform hover:scale-105"
            >
              <SiTiktok className="mr-2 h-6 w-6" />
              Vedi Tutti i Video
            </Button>
          </a>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-gray-400">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">Tour Virtuali</div>
              <div className="text-sm">Video immobiliari</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">Consigli Expert</div>
              <div className="text-sm">Suggerimenti utili</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">Novità</div>
              <div className="text-sm">Nuove proprietà</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
