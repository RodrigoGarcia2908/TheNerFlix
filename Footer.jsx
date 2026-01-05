import React from 'react';
import { Instagram, Youtube, Mail } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const Footer = () => {
  const { toast } = useToast();

  const handleSubscribe = () => {
    toast({
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <footer className="bg-black border-t border-red-900/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="4" fill="#E50914"/>
                <path d="M12 10L16 28M24 10L28 28M10 14H30M10 24H30" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white tracking-tight">TheNerdFlix</span>
                <span className="text-xs text-red-500 font-semibold tracking-wider">CULTURE BLOG</span>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Your ultimate destination for nerd and geek culture. Covering the latest in streaming content, 
              from blockbuster movies to binge-worthy series.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.tiktok.com/@thenerdflix"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-900 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors group"
                aria-label="TikTok"
              >
                {/* Custom TikTok SVG Icon */}
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.65-1.58-1.02v10.95c0 4.61-5.15 7.41-9.1 4.77-2.19-1.47-3.21-4.27-2.47-6.84.6-2.09 2.52-3.69 4.7-3.79v4.06c-.82-.01-1.63.4-2.04 1.08-.66 1.1-.14 2.58 1.11 2.95 1.45.43 3.05-.33 3.51-1.77.16-.51.15-1.06.15-1.59v-13.8z"/>
                </svg>
              </a>
              <a
                href="https://x.com/The_Nerd_Flix"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-900 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="X (Twitter)"
              >
                {/* Custom X Logo SVG */}
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/the_nerd_flix/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-900 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} className="text-white" />
              </a>
              <a
                href="https://www.youtube.com/@TheNerdFlix"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-neutral-900 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <span className="text-white font-bold text-lg mb-4 block">Quick Links</span>
            <nav className="flex flex-col gap-3">
              <Link to="/about" className="text-gray-400 hover:text-red-500 transition-colors text-left">
                About Me
              </Link>
              <Link to="/reviews" className="text-gray-400 hover:text-red-500 transition-colors text-left">
                Reviews
              </Link>
              <Link to="/news" className="text-gray-400 hover:text-red-500 transition-colors text-left">
                News
              </Link>
            </nav>
          </div>

          {/* Newsletter */}
          <div>
            <span className="text-white font-bold text-lg mb-4 block">Newsletter</span>
            <p className="text-gray-400 mb-4">
              Get the latest reviews and news delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-neutral-900 border border-red-900/20 rounded-lg px-4 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-red-500"
              />
              <button
                onClick={handleSubscribe}
                className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors"
              >
                <Mail size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-red-900/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © 2025 TheNerdFlix. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;