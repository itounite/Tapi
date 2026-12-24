import React, { useState } from 'react';
import { User, BookOpen, MessageSquare, Instagram, Menu, X, Home, Sun, Moon, GraduationCap, ChevronDown, Compass, Dna, Library } from 'lucide-react';
import { Language, ThemeMode } from '../types';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  currentPath: string;
  onNavigate: (path: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export default function Header({ 
  lang, 
  onLanguageChange, 
  currentPath, 
  onNavigate,
  theme,
  onToggleTheme
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [learningMenuOpen, setLearningMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const getLearningSubLabel = (key: 'curated' | 'biobuilder') => {
    if (key === 'curated') {
      if (lang === 'fi') return 'Kuraatoidut resurssit';
      if (lang === 'en') return 'Curated Resources';
      return '厳選リソース・書籍';
    }
    if (lang === 'fi') return 'BioBuilder-peli';
    if (lang === 'en') return 'BioBuilder Game';
    return 'BioBuilder ゲーム';
  };

  const getNavLabel = (key: 'about' | 'essays' | 'stickers' | 'home' | 'learning' | 'libraryEvents') => {
    switch (key) {
      case 'home':
        if (lang === 'fi') return 'ETUSIVU';
        if (lang === 'en') return 'HOME';
        return 'ホーム';
      case 'about':
        if (lang === 'fi') return 'TIETOA YOSHISTA';
        if (lang === 'en') return 'ABOUT YOSHI';
        return '辻義について';
      case 'essays':
        if (lang === 'fi') return 'ESSEET & TARINAT';
        if (lang === 'en') return 'ESSAYS';
        return 'エッセイ・文集';
      case 'learning':
        if (lang === 'fi') return 'OPPIMINEN';
        if (lang === 'en') return 'LEARNING';
        return '学習リソース';
      case 'libraryEvents':
        if (lang === 'fi') return 'KIRJASTOT';
        if (lang === 'en') return 'LIBRARY EVENTS';
        return '図書館イベント';
      case 'stickers':
        if (lang === 'fi') return 'LINE-TARRAT';
        if (lang === 'en') return 'STICKERS';
        return '公式スタンプ';
    }
  };

  const handleNav = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setLearningMenuOpen(false);
  };

  return (
    <header 
      style={{ paddingTop: 'max(env(safe-area-inset-top, 0px), 0.625rem)' }}
      className={`border-b sticky top-0 z-40 px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 transition-colors backdrop-blur-md ${
      isDark 
        ? 'bg-[#081526]/95 border-sky-900/45 text-slate-100' 
        : 'bg-[#F3F8FD]/95 border-sky-200/80 text-slate-900'
    }`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Logo & Title (Top Left) */}
        <div 
          onClick={() => handleNav('/')}
          className="flex items-center gap-2.5 cursor-pointer select-none group"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') handleNav('/'); }}
        >
          {/* Uploaded Christmas King Tapioca Plushie Logo framed as a subtle keepsake ornament */}
          <div className="relative w-10 h-11 sm:w-11 sm:h-12 shrink-0 flex items-center justify-center">
            {/* Subtle ornament hanger loop & silver cap */}
            <div className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 flex flex-col items-center z-10" aria-hidden="true">
              <div className={`w-2.5 h-1.5 rounded-t-full border border-b-0 ${
                isDark ? 'border-slate-300/70' : 'border-slate-400/80'
              }`} />
              <div className={`w-3.5 h-1.5 rounded-[2px] -mt-0.5 shadow-xs ${
                isDark
                  ? 'bg-gradient-to-b from-slate-200 to-slate-400'
                  : 'bg-gradient-to-b from-amber-100 via-amber-200/90 to-stone-300'
              }`} />
            </div>
            <div className={`w-full h-full rounded-[13px] overflow-hidden border transition-all duration-300 group-hover:scale-105 ${
              isDark
                ? 'border-sky-200/45 shadow-[0_2px_10px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.08)]'
                : 'border-stone-300/80 shadow-[0_2px_8px_rgba(15,31,51,0.14),0_0_0_1px_rgba(255,255,255,0.8)]'
            }`}>
              <img 
                src="/assets/aistudio/1000224655.jpg_995c7240.png" 
                alt="Tapi Life Christmas King Tapioka Logo" 
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Clean TAPI [Subtle Nordic Christmas Tree] LIFE Brand Title */}
          <div className="flex items-center gap-1.5">
            <span className={`font-serif tracking-widest text-base sm:text-lg font-bold uppercase leading-none transition-colors ${
              isDark ? 'text-slate-100 group-hover:text-sky-300' : 'text-slate-900 group-hover:text-sky-700'
            }`}>
              TAPI
            </span>

            {/* Subtle Nordic Christmas Pine Tree with Frost Star between TAPI and LIFE */}
            <div 
              className="inline-flex items-center justify-center self-center" 
              title="Happy Holidays & New Year Greetings! ❄️🎄"
            >
              <svg 
                viewBox="0 0 24 24" 
                className="w-5 h-5 sm:w-5.5 sm:h-5.5 transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_6px_rgba(125,211,252,0.75)]"
              >
                {/* Snow-Silver New Year Star at the pinnacle */}
                <polygon 
                  points="12,1.5 13.5,5 17,5 14,7.5 15,11 12,9 9,11 10,7.5 7,5 10.5,5" 
                  fill="#E0F2FE" 
                  stroke="#38BDF8" 
                  strokeWidth="0.5"
                />
                {/* Nordic Pine Foliage - Layered Tiers */}
                <polygon points="12,4.5 7.5,9.5 16.5,9.5" fill="#0D9488" />
                <polygon points="12,8 6,14 18,14" fill="#0F766E" />
                <polygon points="12,12 4.5,19 19.5,19" fill="#115E59" />
                {/* Small Wooden Trunk */}
                <rect x="10.5" y="19" width="3" height="4" rx="0.5" fill="#64748B" />
                {/* Nordic Frost & Holly Baubles */}
                <circle cx="10" cy="8" r="0.85" fill="#FB7185" />
                <circle cx="14" cy="12.5" r="0.9" fill="#BAE6FD" />
                <circle cx="9" cy="16" r="0.85" fill="#7DD3FC" />
                <circle cx="15" cy="17" r="0.85" fill="#FB7185" />
              </svg>
            </div>

            <span className={`font-serif tracking-widest text-base sm:text-lg font-bold uppercase leading-none transition-colors ${
              isDark ? 'text-slate-100 group-hover:text-sky-300' : 'text-slate-900 group-hover:text-sky-700'
            }`}>
              LIFE
            </span>
          </div>
        </div>

        {/* Desktop & Tablet Navigation Links */}
        <nav className={`hidden md:flex items-center gap-3 lg:gap-5 xl:gap-6 text-[11px] lg:text-xs font-mono tracking-wider ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}>
          <button 
            onClick={() => handleNav('/')}
            className={`transition-colors flex items-center gap-1.5 font-medium cursor-pointer py-1.5 whitespace-nowrap ${
              currentPath === '/' || currentPath === '/home'
                ? (isDark ? 'text-sky-300 font-bold border-b-2 border-sky-400' : 'text-sky-900 font-bold border-b-2 border-sky-700')
                : (isDark ? 'hover:text-sky-300' : 'hover:text-sky-800')
            }`}
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>{getNavLabel('home')}</span>
          </button>

          <button 
            onClick={() => handleNav('/about')}
            className={`transition-colors flex items-center gap-1.5 font-medium cursor-pointer py-1.5 whitespace-nowrap ${
              currentPath === '/about' 
                ? (isDark ? 'text-sky-300 font-bold border-b-2 border-sky-400' : 'text-sky-900 font-bold border-b-2 border-sky-700')
                : (isDark ? 'hover:text-sky-300' : 'hover:text-sky-800')
            }`}
          >
            <User className="w-3.5 h-3.5 shrink-0" />
            <span>{getNavLabel('about')}</span>
          </button>

          <button 
            onClick={() => handleNav('/essays')}
            className={`transition-colors flex items-center gap-1.5 font-medium cursor-pointer py-1.5 whitespace-nowrap ${
              currentPath === '/essays' 
                ? (isDark ? 'text-sky-300 font-bold border-b-2 border-sky-400' : 'text-sky-900 font-bold border-b-2 border-sky-700')
                : (isDark ? 'hover:text-sky-300' : 'hover:text-sky-800')
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>{getNavLabel('essays')}</span>
          </button>

          <div
            className="relative group"
            onMouseEnter={() => setLearningMenuOpen(true)}
            onMouseLeave={() => setLearningMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleNav('/learning/curated')}
              aria-haspopup="menu"
              aria-expanded={learningMenuOpen}
              className={`transition-colors flex items-center gap-1.5 font-medium cursor-pointer py-1.5 whitespace-nowrap ${
                currentPath.startsWith('/learning')
                  ? (isDark ? 'text-sky-300 font-bold border-b-2 border-sky-400' : 'text-sky-900 font-bold border-b-2 border-sky-700')
                  : (isDark ? 'hover:text-sky-300' : 'hover:text-sky-800')
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 shrink-0" />
              <span>{getNavLabel('learning')}</span>
              <ChevronDown
                className={`w-3 h-3 shrink-0 transition-transform duration-200 ${
                  learningMenuOpen ? 'rotate-180' : 'group-hover:rotate-180'
                }`}
              />
            </button>

            {/* Hover Dropdown Menu with Curated Resources & BioBuilder Game */}
            <div
              role="menu"
              className={`absolute left-0 top-full pt-2 w-56 z-50 transition-all duration-150 ${
                learningMenuOpen
                  ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                  : 'opacity-0 invisible -translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto'
              }`}
            >
              <div
                className={`rounded-xl border p-1.5 shadow-lg ${
                  isDark
                    ? 'bg-[#0D1B2E] border-sky-900/50 text-slate-200 shadow-[0_12px_30px_rgba(0,0,0,0.65)]'
                    : 'bg-white border-sky-200/90 text-slate-800 shadow-[0_10px_28px_rgba(2,132,199,0.08)]'
                }`}
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNav('/learning/curated')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2.5 text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap ${
                    currentPath === '/learning/curated' || currentPath === '/learning'
                      ? isDark
                        ? 'bg-sky-500/20 text-sky-300 font-bold'
                        : 'bg-sky-50 text-sky-900 font-bold'
                      : isDark
                      ? 'hover:bg-sky-950/60 text-slate-300'
                      : 'hover:bg-sky-50/70 text-slate-700'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5 shrink-0 text-sky-500" />
                  <span>{getLearningSubLabel('curated')}</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNav('/learning/biobuilder')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2.5 text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap ${
                    currentPath === '/learning/biobuilder'
                      ? isDark
                        ? 'bg-teal-500/20 text-teal-300 font-bold'
                        : 'bg-teal-50 text-teal-900 font-bold'
                      : isDark
                      ? 'hover:bg-sky-950/60 text-slate-300'
                      : 'hover:bg-sky-50/70 text-slate-700'
                  }`}
                >
                  <Dna className="w-3.5 h-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                  <span>{getLearningSubLabel('biobuilder')}</span>
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleNav('/library-events')}
            className={`transition-colors flex items-center gap-1.5 font-medium cursor-pointer py-1.5 whitespace-nowrap shrink-0 ${
              currentPath === '/library-events'
                ? (isDark ? 'text-sky-400 font-bold border-b-2 border-sky-400' : 'text-sky-900 font-bold border-b-2 border-sky-700')
                : (isDark ? 'hover:text-sky-300' : 'hover:text-sky-800')
            }`}
          >
            <Library className="w-3.5 h-3.5 shrink-0" />
            <span>{getNavLabel('libraryEvents')}</span>
          </button>

          {/* External Links */}
          <div className="flex items-center gap-2 lg:gap-3 pl-1 border-l border-sky-200/80 dark:border-sky-900/50">
            <a 
              href="https://store.line.me/stickershop/author/4712842/en" 
              target="_blank" 
              rel="noreferrer" 
              className={`transition-colors flex items-center gap-1 font-medium py-1.5 whitespace-nowrap ${
                isDark ? 'hover:text-sky-300 text-slate-400' : 'hover:text-sky-800 text-slate-500'
              }`}
              title="Official LINE Stickers (公式スタンプ)"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xl:inline">{getNavLabel('stickers')}</span>
            </a>

            <a 
              href="https://www.instagram.com/tapitaka_119/" 
              target="_blank" 
              rel="noreferrer" 
              className={`transition-colors flex items-center gap-1 font-medium py-1.5 whitespace-nowrap ${
                isDark ? 'hover:text-sky-300 text-slate-400' : 'hover:text-sky-800 text-slate-500'
              }`}
              title="Instagram (@tapitaka_119)"
            >
              <Instagram className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xl:inline">INSTAGRAM</span>
            </a>
          </div>
        </nav>

        {/* Right Section: Streamlined Action Controls (Theme Toggle, Language Switcher) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          
          {/* Theme Toggle: Nordic Snow Light Mode <-> Polar Night Dark Mode */}
          <button
            type="button"
            onClick={onToggleTheme}
            className={`flex items-center justify-center w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-lg border text-xs transition-all cursor-pointer active:scale-95 touch-manipulation ${
              isDark
                ? 'border-sky-400/40 bg-[#0F243D] text-sky-300 hover:bg-[#163152] shadow-[0_0_10px_rgba(56,189,248,0.22)]'
                : 'border-sky-200 bg-sky-50/90 text-sky-800 hover:bg-sky-100 shadow-xs'
            }`}
            title={
              isDark 
                ? (lang === 'fi' ? 'Vaihda vaaleaan tilaan (☀️)' : lang === 'en' ? 'Switch to Light Mode (☀️)' : 'ライトモードに切り替え (☀️)')
                : (lang === 'fi' ? 'Vaihda talviseen tummaan tilaan (🌙)' : lang === 'en' ? 'Switch to Nordic Night Mode (🌙)' : '北欧ナイトモードに切り替え (🌙)')
            }
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Nordic Night Mode"}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-sky-300" />
            ) : (
              <Moon className="w-4 h-4 text-sky-800" />
            )}
          </button>

          {/* 3-Way Minimalist Language Selector */}
          <div className={`inline-flex items-center p-0.5 rounded-lg border text-xs font-mono shrink-0 ${
            isDark ? 'border-sky-900/50 bg-[#0B192B]' : 'border-sky-200/90 bg-sky-50/80'
          }`}>
            <button
              type="button"
              onClick={() => onLanguageChange('ja')}
              className={`px-2 py-1 sm:px-2.5 sm:py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer touch-manipulation ${
                lang === 'ja'
                  ? (isDark ? 'bg-sky-500/25 text-sky-200 font-bold' : 'bg-white text-sky-950 shadow-xs font-bold')
                  : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-900')
              }`}
              title="日本語 (Japanese)"
            >
              JP
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-2 py-1 sm:px-2.5 sm:py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer touch-manipulation ${
                lang === 'en'
                  ? (isDark ? 'bg-sky-500/25 text-sky-200 font-bold' : 'bg-white text-sky-950 shadow-xs font-bold')
                  : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-900')
              }`}
              title="English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('fi')}
              className={`px-2 py-1 sm:px-2.5 sm:py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer touch-manipulation ${
                lang === 'fi'
                  ? (isDark ? 'bg-sky-500/25 text-sky-200 font-bold' : 'bg-white text-sky-950 shadow-xs font-bold')
                  : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-900')
              }`}
              title="Suomi (Finnish)"
            >
              FI
            </button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-md transition-colors cursor-pointer min-w-[38px] min-h-[38px] flex items-center justify-center touch-manipulation ${
              isDark ? 'text-slate-300 hover:text-white hover:bg-sky-950/60 active:bg-sky-950' : 'text-slate-700 hover:text-slate-950 hover:bg-sky-100/80 active:bg-sky-200'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu with Safe Area Support */}
      {mobileMenuOpen && (
        <div 
          style={{ paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 0.75rem)' }}
          className={`md:hidden mt-3 pt-3 border-t space-y-1 font-mono text-xs animate-in slide-in-from-top-2 duration-150 ${
            isDark ? 'border-sky-900/50 text-slate-200' : 'border-sky-200/80 text-slate-700'
          }`}
        >
          <button 
            onClick={() => handleNav('/')}
            className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center gap-3 min-h-[44px] transition-colors touch-manipulation ${
              currentPath === '/' || currentPath === '/home'
                ? (isDark ? 'bg-sky-950/60 text-sky-300 font-bold border border-sky-500/35' : 'bg-sky-100/90 text-sky-950 font-bold') 
                : (isDark ? 'hover:bg-sky-950/40 active:bg-sky-950' : 'hover:bg-sky-50 active:bg-sky-100')
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>{getNavLabel('home')}</span>
          </button>

          <button 
            onClick={() => handleNav('/about')}
            className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center gap-3 min-h-[44px] transition-colors touch-manipulation ${
              currentPath === '/about' 
                ? (isDark ? 'bg-sky-950/60 text-sky-300 font-bold border border-sky-500/35' : 'bg-sky-100/90 text-sky-950 font-bold') 
                : (isDark ? 'hover:bg-sky-950/40 active:bg-sky-950' : 'hover:bg-sky-50 active:bg-sky-100')
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span>{getNavLabel('about')}</span>
          </button>

          <button 
            onClick={() => handleNav('/essays')}
            className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center gap-3 min-h-[44px] transition-colors touch-manipulation ${
              currentPath === '/essays' 
                ? (isDark ? 'bg-sky-950/60 text-sky-300 font-bold border border-sky-500/35' : 'bg-sky-100/90 text-sky-950 font-bold') 
                : (isDark ? 'hover:bg-sky-950/40 active:bg-sky-950' : 'hover:bg-sky-50 active:bg-sky-100')
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{getNavLabel('essays')}</span>
          </button>

          <div className="space-y-1">
            <button 
              onClick={() => handleNav('/learning/curated')}
              className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center gap-3 min-h-[44px] transition-colors touch-manipulation ${
                currentPath.startsWith('/learning') 
                  ? (isDark ? 'bg-sky-950/60 text-sky-300 font-bold border border-sky-500/35' : 'bg-sky-100/90 text-sky-950 font-bold') 
                  : (isDark ? 'hover:bg-sky-950/40 active:bg-sky-950' : 'hover:bg-sky-50 active:bg-sky-100')
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>{getNavLabel('learning')}</span>
            </button>

            <div className={`pl-6 space-y-1 border-l ml-5 ${isDark ? 'border-sky-900/50' : 'border-sky-200'}`}>
              <button
                onClick={() => handleNav('/learning/curated')}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2.5 min-h-[40px] transition-colors touch-manipulation ${
                  currentPath === '/learning/curated'
                    ? isDark
                      ? 'text-sky-300 font-bold bg-sky-950/40'
                      : 'text-sky-950 font-bold bg-sky-100/70'
                    : isDark
                    ? 'text-slate-400 hover:text-slate-200 hover:bg-sky-950/30'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-sky-50'
                }`}
              >
                <Compass className="w-3.5 h-3.5 shrink-0 text-sky-500" />
                <span>{getLearningSubLabel('curated')}</span>
              </button>

              <button
                onClick={() => handleNav('/learning/biobuilder')}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2.5 min-h-[40px] transition-colors touch-manipulation ${
                  currentPath === '/learning/biobuilder'
                    ? isDark
                      ? 'text-teal-300 font-bold bg-teal-950/30'
                      : 'text-teal-900 font-bold bg-teal-50'
                    : isDark
                    ? 'text-slate-400 hover:text-slate-200 hover:bg-sky-950/30'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-sky-50'
                }`}
              >
                <Dna className="w-3.5 h-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                <span>{getLearningSubLabel('biobuilder')}</span>
              </button>
            </div>
          </div>

          <button 
            onClick={() => handleNav('/library-events')}
            className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center gap-3 min-h-[44px] transition-colors touch-manipulation ${
              currentPath === '/library-events' 
                ? (isDark ? 'bg-sky-950/60 text-sky-300 font-bold border border-sky-500/35' : 'bg-sky-100 text-sky-950 font-bold') 
                : (isDark ? 'hover:bg-sky-950/40 active:bg-sky-950' : 'hover:bg-sky-50 active:bg-sky-100')
            }`}
          >
            <Library className="w-4 h-4 shrink-0" />
            <span>{getNavLabel('libraryEvents')}</span>
          </button>

          <a 
            href="https://store.line.me/stickershop/author/4712842/en" 
            target="_blank" 
            rel="noreferrer" 
            className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center gap-3 min-h-[44px] transition-colors touch-manipulation ${
              isDark ? 'hover:bg-neutral-800/60 active:bg-neutral-800 text-neutral-300' : 'hover:bg-neutral-100 active:bg-neutral-200 text-neutral-700'
            }`}
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>{getNavLabel('stickers')}</span>
          </a>

          <a 
            href="https://www.instagram.com/tapitaka_119/" 
            target="_blank" 
            rel="noreferrer" 
            className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center gap-3 min-h-[44px] transition-colors touch-manipulation ${
              isDark ? 'hover:bg-neutral-800/60 active:bg-neutral-800 text-neutral-300' : 'hover:bg-neutral-100 active:bg-neutral-200 text-neutral-700'
            }`}
          >
            <Instagram className="w-4 h-4 shrink-0" />
            <span>INSTAGRAM (@tapitaka_119)</span>
          </a>

          {/* Mobile Theme Toggle Button */}
          <div className="pt-2 border-t border-neutral-300/40 dark:border-neutral-800/60">
            <button
              type="button"
              onClick={() => {
                onToggleTheme();
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3.5 py-3 rounded-lg flex items-center justify-between min-h-[44px] transition-colors cursor-pointer touch-manipulation ${
                isDark 
                  ? 'bg-emerald-950/30 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-900/40' 
                  : 'bg-emerald-50/80 text-emerald-900 border border-emerald-300/80 hover:bg-emerald-100'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-base select-none">{isDark ? '☀️' : '🌙'}</span>
                <span className="font-medium">
                  {isDark
                    ? (lang === 'fi' ? 'Vaihda vaaleaan tilaan' : lang === 'en' ? 'Switch to Light Mode' : 'ライトモードに切り替え')
                    : (lang === 'fi' ? 'Talvinen tumma tila' : lang === 'en' ? 'Cozy Dark Mode' : 'コージー・ダークモード')}
                </span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20">
                {isDark ? '☀️ Light' : '🌙 Dark'}
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
