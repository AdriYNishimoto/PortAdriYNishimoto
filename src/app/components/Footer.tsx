import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-purple-500/20 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} AdriYNishimoto. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Feito com</span>
            <Heart className="text-purple-500" size={16} fill="currentColor" />
            <span>usando React + Vite</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
