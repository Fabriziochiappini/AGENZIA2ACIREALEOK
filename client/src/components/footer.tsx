import { Home, MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="text-xl md:text-2xl font-bold mb-4 flex items-center text-white flex-wrap">
              <Home className="mr-2 h-6 w-6 text-primary flex-shrink-0" />
              <span className="break-words">AGENZIA 2 Servizi Immobiliari</span>
            </div>
            <p className="text-gray-300 mb-2 max-w-md">
              <span className="text-white font-medium">Geometra Antonio Cannavò</span>
            </p>
            <p className="text-gray-300 mb-6 max-w-md text-sm md:text-base">
              La tua agenzia immobiliare di fiducia ad Acireale e in tutta la provincia di Catania. Esperienza, professionalità e competenza tecnica 
              per ogni esigenza immobiliare.
            </p>
            <div className="flex space-x-4 justify-center md:justify-start">
              <a href="#" className="text-gray-300 hover:text-primary text-xl transition-colors bg-gray-800 p-3 rounded-lg">
                <Facebook className="h-5 w-5 md:h-6 md:w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary text-xl transition-colors bg-gray-800 p-3 rounded-lg">
                <Instagram className="h-5 w-5 md:h-6 md:w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary text-xl transition-colors bg-gray-800 p-3 rounded-lg">
                <Linkedin className="h-5 w-5 md:h-6 md:w-6" />
              </a>
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <h4 className="font-semibold mb-4 text-white">Servizi</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="/servizi" className="hover:text-primary transition-colors">Perizie Immobiliari</a></li>
              <li><a href="/servizi" className="hover:text-primary transition-colors">Servizi Legali</a></li>
              <li><a href="/servizi" className="hover:text-primary transition-colors">Compravendita</a></li>
              <li><a href="/servizi" className="hover:text-primary transition-colors">Mutui Agevolati</a></li>
              <li><a href="/servizi" className="hover:text-primary transition-colors">A.P.E. Certificazioni</a></li>
            </ul>
          </div>
          
          <div className="text-center md:text-left">
            <h4 className="font-semibold mb-4 text-white">Contatti</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-center justify-center md:justify-start">
                <MapPin className="mr-2 h-4 w-4 text-primary flex-shrink-0" />
                <span className="break-words">Via San Girolamo, 20 - 95024 ACIREALE (CT)</span>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <Phone className="mr-2 h-4 w-4 text-primary flex-shrink-0" />
                346 800 3234
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <Mail className="mr-2 h-4 w-4 text-primary flex-shrink-0" />
                <span className="break-words">agenzia2acireale@virgilio.it</span>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <Mail className="mr-2 h-4 w-4 text-primary flex-shrink-0" />
                <span className="break-words">antoniocannavo@msn.com</span>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <Clock className="mr-2 h-4 w-4 text-primary flex-shrink-0" />
                Lun-Ven 9:00-19:00
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <div className="flex flex-col space-y-4">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              <div className="text-sm text-center lg:text-left">
                <p className="font-medium text-gray-300 mb-1">AGENZIA 2</p>
                <p className="mb-1">Servizi Immobiliari</p>
                <p className="break-words">ACIREALE – Via San Girolamo, 20</p>
                <p className="break-words">P.I.04505220873</p>
                <p className="break-words text-xs">antoniocannavoagenzia2serviziimmobiliari@pec.it</p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 text-sm">
                <a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a>
                <span className="hidden sm:inline">•</span>
                <a href="/privacy#cookie" className="hover:text-primary transition-colors">Cookie Policy</a>
              </div>
            </div>
            <div className="flex flex-col space-y-3 text-xs border-t border-gray-800 pt-4">
              <p className="break-words">&copy; 2025 AGENZIA 2 Servizi Immobiliari - Geometra Antonio Cannavò. Tutti i diritti riservati.</p>
              <p className="break-words">
                Realizzato da{" "}
                <a 
                  href="https://webproitalia.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-dark transition-colors font-medium"
                >
                  WEBPROITALIA
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
