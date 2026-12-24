import React from 'react';
import { Language, ThemeMode } from '../types';

interface FooterProps {
  lang: Language;
  theme?: ThemeMode;
}

export default function Footer({ lang, theme = 'dark' }: FooterProps) {
  const isDark = theme === 'dark';

  const getCopyrightNote = () => {
    if (lang === 'fi') {
      return 'Tapi Life -brändin konsepti, hahmot ja kuvitukset ovat Yoshi Tsuijin suunnittelemia ja luomia. Kaikki oikeudet pidätetään.';
    }
    if (lang === 'en') {
      return 'Tapi Life brand concept, characters, and illustrations are designed and created by Yoshi Tsuiji. All rights reserved.';
    }
    return 'Tapi Lifeのキャラクター、世界観、イラストレーション、ストーリー企画および著作権は、原作者である辻義（Yoshi Tsuiji）に帰属します。';
  };

  // Translucent blinking Nordic ice-blue & snow-white fairy lights array positioned behind the footer
  const footerLights = [
    { color: 'ice', delay: '0s', offset: '3%' },
    { color: 'white', delay: '0.5s', offset: '9%' },
    { color: 'ice', delay: '1.2s', offset: '15%' },
    { color: 'white', delay: '0.8s', offset: '21%' },
    { color: 'ice', delay: '1.6s', offset: '27%' },
    { color: 'white', delay: '0.2s', offset: '33%' },
    { color: 'ice', delay: '1.0s', offset: '39%' },
    { color: 'white', delay: '1.4s', offset: '45%' },
    { color: 'ice', delay: '0.4s', offset: '51%' },
    { color: 'white', delay: '1.1s', offset: '57%' },
    { color: 'ice', delay: '0.7s', offset: '63%' },
    { color: 'white', delay: '1.5s', offset: '69%' },
    { color: 'ice', delay: '0.3s', offset: '75%' },
    { color: 'white', delay: '1.3s', offset: '81%' },
    { color: 'ice', delay: '0.9s', offset: '87%' },
    { color: 'white', delay: '0.6s', offset: '93%' },
    { color: 'ice', delay: '1.4s', offset: '97%' },
  ];

  return (
    <footer id="site-footer" className={`relative border-t py-12 sm:py-14 text-xs font-serif overflow-hidden transition-colors ${
      isDark 
        ? 'border-sky-900/45 bg-[#050C17] text-slate-400' 
        : 'border-sky-200/80 bg-[#EAF2FA] text-slate-600'
    }`}>
      
      {/* Translucent ambient footer lights positioned strictly behind footer content */}
      <div 
        className="absolute inset-x-0 bottom-0 z-0 pointer-events-none select-none overflow-hidden" 
        aria-hidden="true"
      >
        {/* Soft, cool Nordic snow-blue upward glow behind footer */}
        <div className={`h-12 w-full ${
          isDark 
            ? 'bg-gradient-to-t from-sky-500/18 via-cyan-400/6 to-transparent' 
            : 'bg-gradient-to-t from-sky-400/14 via-sky-300/5 to-transparent'
        }`} />

        {/* Delicate garland wire line */}
        <div className="relative w-full h-6 overflow-hidden">
          <svg 
            viewBox="0 0 1000 24" 
            preserveAspectRatio="none" 
            className={`absolute top-0 left-0 w-full h-2.5 ${isDark ? 'opacity-35 stroke-sky-300/60' : 'opacity-25 stroke-sky-700'}`}
          >
            <path 
              d="M0,2 Q25,7 50,2 Q75,7 100,2 Q125,7 150,2 Q175,7 200,2 Q225,7 250,2 Q275,7 300,2 Q325,7 350,2 Q375,7 400,2 Q425,7 450,2 Q475,7 500,2 Q525,7 550,2 Q575,7 600,2 Q625,7 650,2 Q675,7 700,2 Q725,7 750,2 Q775,7 800,2 Q825,7 850,2 Q875,7 900,2 Q925,7 950,2 Q975,7 1000,2" 
              fill="none" 
              strokeWidth="1" 
            />
          </svg>

          {/* Translucent Snow-Blue & Ice-White Fairy Lights */}
          {footerLights.map((bulb, idx) => {
            const isIce = bulb.color === 'ice';
            return (
              <div
                key={idx}
                className="absolute top-0.5 -translate-x-1/2 flex flex-col items-center"
                style={{ left: bulb.offset }}
              >
                {/* Translucent mini socket cap */}
                <div className={`w-1.5 h-1 rounded-t-xs ${isDark ? 'bg-slate-600/40' : 'bg-slate-500/30'}`} />

                {/* Translucent blinking bulb */}
                <div
                  className={`w-2.5 h-3.5 sm:w-3 sm:h-4 rounded-full transition-all ${
                    isIce ? 'animate-blink-ice' : 'animate-blink-white'
                  }`}
                  style={{
                    backgroundColor: isIce 
                      ? (isDark ? 'rgba(56, 189, 248, 0.6)' : 'rgba(14, 165, 233, 0.45)') 
                      : (isDark ? 'rgba(240, 249, 255, 0.72)' : 'rgba(255, 255, 255, 0.75)'),
                    border: isIce ? '1px solid rgba(125, 211, 252, 0.45)' : '1px solid rgba(186, 230, 253, 0.55)',
                    animationDelay: bulb.delay,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Footer Content in Front (z-10) */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-4">
        <div className="flex justify-center items-center gap-2.5">
          <div className={`w-8 h-9 rounded-lg overflow-hidden border shrink-0 shadow-xs ${
            isDark ? 'border-sky-200/35' : 'border-stone-300/80'
          }`}>
            <img
              src="/assets/aistudio/1000224655.jpg_995c7240.png"
              alt="Tapi Life Logo"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className={`tracking-widest font-medium uppercase text-sm ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            TAPI LIFE
          </span>
          <span className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-emerald-300/60' : 'bg-emerald-700/45'}`} />
          <span className={`text-[10px] uppercase font-mono notranslate ${isDark ? 'text-slate-400' : 'text-slate-500'}`} translate="no">
            辻義 / YOSHI TSUIJI
          </span>
        </div>
        <p className={`max-w-md mx-auto text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          {getCopyrightNote()}
        </p>
        <div className="text-[10px] font-mono text-slate-500 pt-1 select-none">
          © 2026 Yoshi Tsuiji. All Rights Reserved. Follow @tapitaka_119
        </div>
      </div>
    </footer>
  );
}
