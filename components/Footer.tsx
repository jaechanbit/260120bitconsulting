import React from 'react';
import { BookOpen, Github, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <div className="bg-amber-500 p-1.5 rounded text-white">
              <BookOpen size={18} strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              비트교육컨설팅
            </span>
          </div>

          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-amber-500 transition-colors">이용약관</a>
            <a href="#" className="hover:text-amber-500 transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-amber-500 transition-colors">오시는 길</a>
          </div>

          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} Bit Education Consulting. All rights reserved.</p>
          <p className="mt-2 md:mt-0">대표: 김비트 | 사업자등록번호: 123-45-67890 | 서울시 강남구 테헤란로 123</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;