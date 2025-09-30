import { useEffect } from "react";
import { SiTiktok } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export function TikTokWidget() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://www.tiktok.com/embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const placeholderVideos = [
    {
      id: 1,
      thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=700&fit=crop",
      title: "Tour Virtuale Villa Acireale"
    },
    {
      id: 2,
      thumbnail: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=700&fit=crop",
      title: "Appartamento Vista Mare"
    },
    {
      id: 3,
      thumbnail: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=700&fit=crop",
      title: "Casa Vacanza Sicilia"
    }
  ];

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
            <div className="overflow-x-auto scrollbar-hide pb-4">
              <div className="flex gap-4 px-4 md:px-0">
                {placeholderVideos.map((video) => (
                  <div 
                    key={video.id}
                    className="flex-shrink-0 w-[240px] md:w-[280px] relative group cursor-pointer rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-300 hover:scale-105"
                    data-testid={`tiktok-video-${video.id}`}
                  >
                    <div className="aspect-[9/16] relative">
                      <img 
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      
                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/90 rounded-full p-4 group-hover:bg-gradient-to-r group-hover:from-[#00f2ea] group-hover:to-[#ff0050] transition-all duration-300">
                          <Play className="h-8 w-8 text-black group-hover:text-white fill-current" />
                        </div>
                      </div>

                      {/* Title */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-semibold text-sm">{video.title}</p>
                      </div>

                      {/* TikTok Badge */}
                      <div className="absolute top-3 right-3">
                        <SiTiktok className="h-6 w-6 text-white drop-shadow-lg" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Scroll Indicator */}
            <div className="text-center text-gray-400 text-sm mt-2">
              ← Scorri per vedere altri video →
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
