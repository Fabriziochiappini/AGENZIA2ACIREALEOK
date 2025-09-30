import { SiTiktok } from "react-icons/si";
import { Button } from "@/components/ui/button";

export function TikTokWidget() {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#00f2ea] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#ff0050] rounded-full blur-3xl"></div>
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
          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Scopri le nostre proprietà in video! Tour virtuali, consigli immobiliari e molto altro su <span className="font-bold text-white">@agenzia2servizi</span>
          </p>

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
              Visita il Nostro Profilo
            </Button>
          </a>

          {/* Stats or additional info */}
          <div className="mt-8 flex flex-wrap justify-center gap-8 text-gray-400">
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
