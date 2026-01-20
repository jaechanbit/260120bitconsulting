import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="bg-amber-500 p-2 rounded-lg text-white group-hover:bg-amber-600 transition-colors">
            <BookOpen size={24} strokeWidth={2.5} />
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-slate-800' : 'text-slate-800 md:text-white'}`}>
            비트교육컨설팅
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          {['회사소개', '교육과정', '상담신청'].map((item, index) => {
            const ids = ['about', 'courses', 'contact'];
            return (
              <button
                key={item}
                onClick={() => scrollToSection(ids[index])}
                className={`font-medium text-sm transition-colors hover:text-amber-500 ${
                  isScrolled ? 'text-slate-600' : 'text-slate-100'
                }`}
              >
                {item}
              </button>
            );
          })}
          <button 
            onClick={() => scrollToSection('contact')}
            className={`px-5 py-2 rounded-full font-semibold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${
              isScrolled 
                ? 'bg-slate-900 text-white hover:bg-slate-800' 
                : 'bg-white text-slate-900 hover:bg-slate-100'
            }`}
          >
            상담하기
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-800 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} className={isScrolled ? 'text-slate-800' : 'text-slate-800 md:text-white'} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col p-4 gap-4">
          {['회사소개', '교육과정', '상담신청'].map((item, index) => {
             const ids = ['about', 'courses', 'contact'];
             return (
              <button
                key={item}
                onClick={() => scrollToSection(ids[index])}
                className="text-left py-2 px-4 hover:bg-slate-50 rounded-lg text-slate-600 font-medium"
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

export default Header;