import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Language, ThemeMode } from '../types';

interface ChristmasAtmosphereProps {
  theme?: ThemeMode;
  lang?: Language;
}

function getIsBannerActive(): boolean {
  const now = new Date();
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isPreviewBirthday = params?.get('birthday') === 'dec4';
  const isPreviewBanner = params?.get('banner') === '1';

  // Happy Birthday airplane banner: Dec 2, 2026 00:01 AM to Dec 5, 2026 11:59 PM (Europe/Helsinki, UTC+2)
  const nowMs = now.getTime();
  const bannerStartMs = Date.parse('2026-12-02T00:01:00+02:00');
  const bannerEndMs = Date.parse('2026-12-05T23:59:59.999+02:00');
  const inHelsinkiBannerWindow = nowMs >= bannerStartMs && nowMs <= bannerEndMs;

  return isPreviewBirthday || isPreviewBanner || inHelsinkiBannerWindow;
}

/**
 * ChristmasAtmosphere
 * Features:
 * 1. Delicate, warm twinkling fairy lights garland along top edge & Dec 2-5 plane-towed birthday banner
 * 2. RIGHT SIDE: Sticky character family (Mother in dark navy blue, Little Girl in pink, Boy in black)
 *    standing naturally without any platform, with "Rakastan Sinua" and "大好き" scribbled in pink
 *    in concentric child-like arches above them
 * 3. Fully size-optimized for mobile viewports so it never crowds or overflows on phones
 * 4. Glittering crystal snowflakes drifting gently across the page
 */
export default function ChristmasAtmosphere({ theme = 'dark' }: ChristmasAtmosphereProps) {
  const isDark = theme === 'dark';
  const [isBannerActive, setIsBannerActive] = useState<boolean>(() => getIsBannerActive());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIsBannerActive(getIsBannerActive());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  // Glittering crystal snowflakes drifting and sparkling across the page
  const glitteringSnowflakes = [
    { left: '4%', size: 22, color: isDark ? '#F8FAFC' : '#0284C7', glow: '#38BDF8', delay: 0, fallDuration: 15, glitterDuration: 1.8, driftX: 18 },
    { left: '10%', size: 16, color: isDark ? '#BAE6FD' : '#0EA5E9', glow: '#7DD3FC', delay: 1.2, fallDuration: 18, glitterDuration: 1.5, driftX: -14 },
    { left: '16%', size: 24, color: isDark ? '#FFFFFF' : '#2563EB', glow: '#93C5FD', delay: 2.5, fallDuration: 16, glitterDuration: 2.1, driftX: 22 },
    { left: '22%', size: 18, color: isDark ? '#E0F2FE' : '#0284C7', glow: '#38BDF8', delay: 0.4, fallDuration: 20, glitterDuration: 1.6, driftX: -18 },
    { left: '28%', size: 26, color: isDark ? '#FFFFFF' : '#0369A1', glow: '#BAE6FD', delay: 3.7, fallDuration: 17, glitterDuration: 1.9, driftX: 16 },
    { left: '34%', size: 15, color: isDark ? '#7DD3FC' : '#38BDF8', glow: '#E0F2FE', delay: 1.9, fallDuration: 21, glitterDuration: 1.4, driftX: -12 },
    { left: '40%', size: 21, color: isDark ? '#F8FAFC' : '#0284C7', glow: '#7DD3FC', delay: 0.7, fallDuration: 15.5, glitterDuration: 2.0, driftX: 20 },
    { left: '46%', size: 25, color: isDark ? '#E0F2FE' : '#1D4ED8', glow: '#93C5FD', delay: 4.3, fallDuration: 19, glitterDuration: 1.7, driftX: -20 },
    { left: '52%', size: 17, color: isDark ? '#FFFFFF' : '#0EA5E9', glow: '#BAE6FD', delay: 2.1, fallDuration: 16.5, glitterDuration: 1.55, driftX: 15 },
    { left: '58%', size: 23, color: isDark ? '#BAE6FD' : '#0284C7', glow: '#38BDF8', delay: 5.0, fallDuration: 18.5, glitterDuration: 2.2, driftX: -16 },
    { left: '64%', size: 19, color: isDark ? '#FFFFFF' : '#2563EB', glow: '#7DD3FC', delay: 0.9, fallDuration: 14.5, glitterDuration: 1.65, driftX: 19 },
    { left: '70%', size: 26, color: isDark ? '#F0F9FF' : '#0369A1', glow: '#BAE6FD', delay: 5.6, fallDuration: 20.5, glitterDuration: 1.85, driftX: -22 },
    { left: '76%', size: 16, color: isDark ? '#93C5FD' : '#0EA5E9', glow: '#E0F2FE', delay: 1.5, fallDuration: 17.5, glitterDuration: 1.5, driftX: 14 },
    { left: '82%', size: 24, color: isDark ? '#FFFFFF' : '#0284C7', glow: '#38BDF8', delay: 3.1, fallDuration: 16, glitterDuration: 2.0, driftX: -18 },
    { left: '88%', size: 18, color: isDark ? '#BAE6FD' : '#1D4ED8', glow: '#93C5FD', delay: 0.2, fallDuration: 19.5, glitterDuration: 1.75, driftX: 16 },
    { left: '94%', size: 22, color: isDark ? '#F8FAFC' : '#0369A1', glow: '#7DD3FC', delay: 3.9, fallDuration: 15.5, glitterDuration: 1.6, driftX: -15 },
    { left: '13%', size: 20, color: isDark ? '#E0F2FE' : '#0284C7', glow: '#38BDF8', delay: 6.1, fallDuration: 17, glitterDuration: 1.9, driftX: 14 },
    { left: '31%', size: 21, color: isDark ? '#FFFFFF' : '#0EA5E9', glow: '#BAE6FD', delay: 6.5, fallDuration: 18, glitterDuration: 1.7, driftX: -15 },
    { left: '49%', size: 18, color: isDark ? '#BAE6FD' : '#2563EB', glow: '#7DD3FC', delay: 2.8, fallDuration: 14, glitterDuration: 1.55, driftX: 20 },
    { left: '67%', size: 22, color: isDark ? '#FFFFFF' : '#0284C7', glow: '#38BDF8', delay: 4.8, fallDuration: 19, glitterDuration: 2.05, driftX: -14 },
    { left: '85%', size: 20, color: isDark ? '#E0F2FE' : '#0369A1', glow: '#93C5FD', delay: 4.1, fallDuration: 16.5, glitterDuration: 1.8, driftX: 17 },
    { left: '97%', size: 16, color: isDark ? '#BAE6FD' : '#0EA5E9', glow: '#BAE6FD', delay: 5.3, fallDuration: 18.5, glitterDuration: 1.65, driftX: -12 },
  ];

  // Subtle Nordic Christmas & New Year lights: Pearl Frost, Muted Ice Blue, Soft Pine Sage, Champagne Mist, Dusty Berry
  const fairyLights = [
    { color: '#C7E6FA', glow: 'rgba(186, 230, 253, 0.5)', delay: '0s' },
    { color: '#F5EFE0', glow: 'rgba(245, 239, 224, 0.55)', delay: '0.8s' },
    { color: '#78A89A', glow: 'rgba(120, 168, 154, 0.45)', delay: '1.4s' },
    { color: '#E8F3FB', glow: 'rgba(224, 242, 254, 0.5)', delay: '0.4s' },
    { color: '#C97B84', glow: 'rgba(201, 123, 132, 0.42)', delay: '1.9s' },
    { color: '#E8DEC8', glow: 'rgba(232, 222, 200, 0.48)', delay: '1.1s' },
    { color: '#A9D6F5', glow: 'rgba(169, 214, 245, 0.48)', delay: '0.3s' },
    { color: '#78A89A', glow: 'rgba(120, 168, 154, 0.45)', delay: '1.6s' },
    { color: '#F5EFE0', glow: 'rgba(245, 239, 224, 0.52)', delay: '0.9s' },
    { color: '#C97B84', glow: 'rgba(201, 123, 132, 0.42)', delay: '2.1s' },
    { color: '#C7E6FA', glow: 'rgba(186, 230, 253, 0.5)', delay: '0.5s' },
    { color: '#E8DEC8', glow: 'rgba(232, 222, 200, 0.48)', delay: '1.3s' },
    { color: '#78A89A', glow: 'rgba(120, 168, 154, 0.45)', delay: '0.7s' },
    { color: '#E8F3FB', glow: 'rgba(224, 242, 254, 0.5)', delay: '1.8s' },
  ];

  // Subtle hanging glass baubles framed gracefully along the left and far-right edges
  const hangingOrnaments: Array<{
    key: string;
    side: 'left' | 'right';
    offset: string;
    threadH: number;
    size: number;
    topColor: string;
    midColor: string;
    deepColor: string;
    accentColor: string;
    motif: 'snowflake' | 'band' | 'dots' | 'star';
    swayDuration: string;
    swayDelay: string;
    visibility: string;
  }> = [
    {
      key: 'left-sage',
      side: 'left',
      offset: '1.6%',
      threadH: 48,
      size: 28,
      topColor: isDark ? '#A5C7BD' : '#B7D3CA',
      midColor: isDark ? '#548074' : '#6A9488',
      deepColor: isDark ? '#2B4C44' : '#40665C',
      accentColor: 'rgba(240, 249, 255, 0.72)',
      motif: 'snowflake',
      swayDuration: '6.2s',
      swayDelay: '0s',
      visibility: 'block',
    },
    {
      key: 'left-berry',
      side: 'left',
      offset: '5.2%',
      threadH: 92,
      size: 22,
      topColor: isDark ? '#DFA6AE' : '#D999A2',
      midColor: isDark ? '#9E5360' : '#B0616E',
      deepColor: isDark ? '#5C2932' : '#7A3A45',
      accentColor: 'rgba(255, 245, 240, 0.65)',
      motif: 'band',
      swayDuration: '5.4s',
      swayDelay: '1.1s',
      visibility: 'hidden sm:block',
    },
    {
      key: 'left-champagne',
      side: 'left',
      offset: '9.4%',
      threadH: 60,
      size: 19,
      topColor: isDark ? '#F5EFE2' : '#F3EBDC',
      midColor: isDark ? '#CBBFA6' : '#C9BCA0',
      deepColor: isDark ? '#837863' : '#968A72',
      accentColor: 'rgba(255, 255, 255, 0.72)',
      motif: 'dots',
      swayDuration: '6.8s',
      swayDelay: '0.6s',
      visibility: 'hidden lg:block',
    },
    {
      key: 'left-frost',
      side: 'left',
      offset: '13.2%',
      threadH: 112,
      size: 16,
      topColor: isDark ? '#DCF0FC' : '#CBE8FA',
      midColor: isDark ? '#7EB4D6' : '#70A8CC',
      deepColor: isDark ? '#3D6A8A' : '#437596',
      accentColor: 'rgba(255, 255, 255, 0.78)',
      motif: 'star',
      swayDuration: '5.8s',
      swayDelay: '1.8s',
      visibility: 'hidden xl:block',
    },
    {
      key: 'right-champagne',
      side: 'right',
      offset: '1.5%',
      threadH: 54,
      size: 26,
      topColor: isDark ? '#F5EFE2' : '#F3EBDC',
      midColor: isDark ? '#C9BCA2' : '#C7B89B',
      deepColor: isDark ? '#7E735E' : '#94866E',
      accentColor: 'rgba(255, 255, 255, 0.75)',
      motif: 'star',
      swayDuration: '6.4s',
      swayDelay: '0.9s',
      visibility: 'block',
    },
    {
      key: 'right-pine',
      side: 'right',
      offset: '4.9%',
      threadH: 104,
      size: 20,
      topColor: isDark ? '#A5C7BD' : '#B5D1C8',
      midColor: isDark ? '#4C796E' : '#618C80',
      deepColor: isDark ? '#26443D' : '#3C6157',
      accentColor: 'rgba(240, 249, 255, 0.68)',
      motif: 'dots',
      swayDuration: '5.6s',
      swayDelay: '1.5s',
      visibility: 'hidden xl:block',
    },
    {
      key: 'right-berry',
      side: 'right',
      offset: '8.3%',
      threadH: 66,
      size: 16,
      topColor: isDark ? '#DFA6AE' : '#D999A2',
      midColor: isDark ? '#9E5360' : '#B0616E',
      deepColor: isDark ? '#5C2932' : '#7A3A45',
      accentColor: 'rgba(255, 245, 240, 0.68)',
      motif: 'snowflake',
      swayDuration: '6.1s',
      swayDelay: '2.2s',
      visibility: 'hidden 2xl:block',
    },
  ];

  // Dynamic ink colors for hand-drawn sticky characters
  const inkColor = isDark ? '#F8FAFC' : '#1E293B';
  const bootsColor = isDark ? '#78350F' : '#451A03';

  return (
    <>
      {/* ========================================================= */}
      {/* 1. DELICATE FAIRY LIGHTS GARLAND (TOP EDGE)               */}
      {/* ========================================================= */}
      <div 
        className="fixed top-0 inset-x-0 pointer-events-none z-30 select-none overflow-hidden h-7"
        aria-hidden="true"
      >
        <div className="relative w-full h-full flex items-start justify-between px-2 sm:px-6">
          {/* Subtle connecting wire */}
          <svg 
            className="absolute top-0 left-0 w-full h-4 overflow-visible"
            preserveAspectRatio="none"
            viewBox="0 0 1200 24"
          >
            <path
              d="M0,2 Q100,16 200,2 Q300,16 400,2 Q500,16 600,2 Q700,16 800,2 Q900,16 1000,2 Q1100,16 1200,2"
              fill="none"
              stroke={isDark ? 'rgba(255, 255, 255, 0.22)' : 'rgba(120, 113, 108, 0.28)'}
              strokeWidth="0.85"
            />
          </svg>

          {/* Individual glowing bulbs along the wire */}
          {fairyLights.map((light, i) => (
            <div 
              key={i} 
              className="relative flex flex-col items-center"
              style={{
                marginTop: `${(i % 2 === 0 ? 5 : 9)}px`,
              }}
            >
              {/* Little bulb socket / cap */}
              <div 
                className="w-1.5 h-1 rounded-t-xs"
                style={{
                  backgroundColor: isDark ? '#334155' : '#78716C',
                }}
              />
              {/* Glowing Bulb with smooth gentle twinkle */}
              <div
                className="w-2.5 h-3 rounded-full animate-twinkle-bulb"
                style={{
                  backgroundColor: light.color,
                  boxShadow: `0 0 6px ${light.glow}, 0 0 12px ${light.glow}`,
                  animationDelay: light.delay,
                  opacity: isDark ? 0.95 : 0.85,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 1A. SUBTLE FROSTED PINE CORNER SPRIGS & HANGING BAUBLES   */}
      {/* ========================================================= */}
      <div
        className="fixed top-12 sm:top-14 inset-x-0 pointer-events-none z-20 select-none overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle frosted evergreen pine sprig — Top Left Corner */}
        <svg
          viewBox="0 0 180 96"
          className={`hidden sm:block absolute -top-3 left-0 w-36 md:w-44 h-auto transition-opacity ${
            isDark ? 'opacity-65' : 'opacity-50'
          }`}
        >
          <g fill="none" strokeLinecap="round">
            <path d="M-8,8 Q34,26 112,20" stroke={isDark ? '#3F6A5F' : '#4E7A6E'} strokeWidth="2.4" />
            <path d="M-4,16 Q22,52 68,68" stroke={isDark ? '#365D53' : '#477065'} strokeWidth="2" />
            {/* Pine needles upper sweep */}
            <path d="M10,12 L4,32 M18,16 L12,38 M28,19 L22,42 M38,21 L34,44 M48,22 L46,44 M58,22 L58,42 M68,22 L70,40 M78,22 L83,38 M88,21 L95,35 M98,21 L107,32 M22,18 L34,4 M34,20 L48,5 M48,22 L62,7 M62,22 L76,9 M76,22 L90,11 M90,21 L104,12" stroke={isDark ? '#54877A' : '#3C695D'} strokeWidth="1.5" />
            {/* Pine needles lower sweep */}
            <path d="M8,28 L2,48 M18,38 L10,58 M28,46 L22,66 M38,54 L36,72 M48,60 L49,77 M58,64 L62,79 M18,36 L38,34 M30,48 L50,45 M44,58 L62,56" stroke={isDark ? '#4B7C70' : '#4B786C'} strokeWidth="1.4" />
            {/* Delicate frost-dusted highlights */}
            <path d="M36,12 L42,6 M60,12 L68,7 M86,16 L96,12 M26,56 L22,66 M50,69 L51,77" stroke="rgba(224, 242, 254, 0.55)" strokeWidth="1.1" />
          </g>
          {/* Quiet muted holly berries */}
          <circle cx="28" cy="24" r="3.4" fill={isDark ? '#B96470' : '#BE6A76'} />
          <circle cx="34" cy="28" r="2.8" fill={isDark ? '#9E4E5A' : '#A85662'} />
          <circle cx="25" cy="31" r="2.6" fill={isDark ? '#C97B84' : '#CE808A'} />
          <circle cx="72" cy="23" r="2.6" fill={isDark ? '#B96470' : '#BE6A76'} />
          <circle cx="76" cy="27" r="2.2" fill={isDark ? '#C97B84' : '#CE808A'} />
        </svg>

        {/* Subtle frosted evergreen pine sprig — Top Right Corner */}
        <svg
          viewBox="0 0 180 96"
          className={`hidden sm:block absolute -top-3 right-0 w-36 md:w-44 h-auto scale-x-[-1] transition-opacity ${
            isDark ? 'opacity-65' : 'opacity-50'
          }`}
        >
          <g fill="none" strokeLinecap="round">
            <path d="M-8,8 Q34,26 112,20" stroke={isDark ? '#3F6A5F' : '#4E7A6E'} strokeWidth="2.4" />
            <path d="M-4,16 Q22,52 68,68" stroke={isDark ? '#365D53' : '#477065'} strokeWidth="2" />
            <path d="M10,12 L4,32 M18,16 L12,38 M28,19 L22,42 M38,21 L34,44 M48,22 L46,44 M58,22 L58,42 M68,22 L70,40 M78,22 L83,38 M88,21 L95,35 M98,21 L107,32 M22,18 L34,4 M34,20 L48,5 M48,22 L62,7 M62,22 L76,9 M76,22 L90,11 M90,21 L104,12" stroke={isDark ? '#54877A' : '#3C695D'} strokeWidth="1.5" />
            <path d="M8,28 L2,48 M18,38 L10,58 M28,46 L22,66 M38,54 L36,72 M48,60 L49,77 M58,64 L62,79 M18,36 L38,34 M30,48 L50,45 M44,58 L62,56" stroke={isDark ? '#4B7C70' : '#4B786C'} strokeWidth="1.4" />
            <path d="M36,12 L42,6 M60,12 L68,7 M86,16 L96,12 M26,56 L22,66 M50,69 L51,77" stroke="rgba(224, 242, 254, 0.55)" strokeWidth="1.1" />
          </g>
          <circle cx="28" cy="24" r="3.4" fill={isDark ? '#B96470' : '#BE6A76'} />
          <circle cx="34" cy="28" r="2.8" fill={isDark ? '#9E4E5A' : '#A85662'} />
          <circle cx="25" cy="31" r="2.6" fill={isDark ? '#C97B84' : '#CE808A'} />
          <circle cx="72" cy="23" r="2.6" fill={isDark ? '#B96470' : '#BE6A76'} />
          <circle cx="76" cy="27" r="2.2" fill={isDark ? '#C97B84' : '#CE808A'} />
        </svg>

        {/* Hanging matte/satin Christmas baubles swaying softly */}
        {hangingOrnaments.map((orn) => {
          const capW = Math.max(7, Math.round(orn.size * 0.34));
          const gradId = `ornament-grad-${orn.key}`;
          const posStyle: React.CSSProperties =
            orn.side === 'left'
              ? { left: orn.offset }
              : { right: orn.offset };

          return (
            <div
              key={orn.key}
              className={`absolute top-0 animate-ornament-sway ${orn.visibility}`}
              style={{
                ...posStyle,
                animationDuration: orn.swayDuration,
                animationDelay: orn.swayDelay,
              }}
            >
              <div className="flex flex-col items-center">
                {/* Delicate silver-frost hanging string */}
                <div
                  style={{
                    height: `${orn.threadH}px`,
                    width: '1px',
                    background: isDark
                      ? 'linear-gradient(to bottom, rgba(186,230,253,0.18), rgba(226,232,240,0.58))'
                      : 'linear-gradient(to bottom, rgba(100,116,139,0.22), rgba(71,85,105,0.48))',
                  }}
                />
                {/* Tiny ornament loop */}
                <div
                  className="rounded-t-full border border-b-0 -mb-px"
                  style={{
                    width: `${Math.max(5, Math.round(capW * 0.72))}px`,
                    height: '4px',
                    borderColor: isDark ? 'rgba(226, 232, 240, 0.55)' : 'rgba(100, 116, 139, 0.5)',
                  }}
                />
                {/* Brushed silver/champagne ornament cap */}
                <div
                  className="rounded-[2px] -mb-0.5 z-10"
                  style={{
                    width: `${capW}px`,
                    height: '4.5px',
                    background: isDark
                      ? 'linear-gradient(90deg, #94A3B8, #E2E8F0, #64748B)'
                      : 'linear-gradient(90deg, #B5AA92, #E9E2D2, #9A907A)',
                  }}
                />
                {/* Soft glass bauble sphere */}
                <svg
                  width={orn.size}
                  height={orn.size}
                  viewBox="0 0 36 36"
                  className={isDark ? 'drop-shadow-[0_6px_10px_rgba(0,0,0,0.42)]' : 'drop-shadow-[0_4px_8px_rgba(15,31,51,0.14)]'}
                >
                  <defs>
                    <radialGradient id={gradId} cx="35%" cy="30%" r="72%">
                      <stop offset="0%" stopColor={orn.topColor} />
                      <stop offset="56%" stopColor={orn.midColor} />
                      <stop offset="100%" stopColor={orn.deepColor} />
                    </radialGradient>
                  </defs>
                  <circle
                    cx="18"
                    cy="18"
                    r="16.5"
                    fill={`url(#${gradId})`}
                    stroke={isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,31,51,0.08)'}
                    strokeWidth="0.8"
                  />
                  {/* Delicate painted ornament motif */}
                  {orn.motif === 'snowflake' && (
                    <g stroke={orn.accentColor} strokeWidth="1.2" strokeLinecap="round" opacity="0.82">
                      <line x1="18" y1="11" x2="18" y2="25" />
                      <line x1="11.9" y1="14.5" x2="24.1" y2="21.5" />
                      <line x1="24.1" y1="14.5" x2="11.9" y2="21.5" />
                      <circle cx="18" cy="18" r="2" fill={orn.accentColor} stroke="none" />
                    </g>
                  )}
                  {orn.motif === 'band' && (
                    <g fill="none" stroke={orn.accentColor} opacity="0.78">
                      <path d="M2.2,18 Q18,22.5 33.8,18" strokeWidth="1.4" strokeDasharray="2.5 2.2" />
                      <path d="M3.4,14.2 Q18,18 32.6,14.2" strokeWidth="0.9" />
                    </g>
                  )}
                  {orn.motif === 'dots' && (
                    <g fill={orn.accentColor} opacity="0.78">
                      <circle cx="12" cy="19" r="1.4" />
                      <circle cx="18" cy="21" r="1.6" />
                      <circle cx="24" cy="19" r="1.4" />
                      <circle cx="15" cy="25" r="1.1" />
                      <circle cx="21" cy="25" r="1.1" />
                    </g>
                  )}
                  {orn.motif === 'star' && (
                    <path
                      d="M18 11 L19.4 15.8 L24 17.2 L19.4 18.6 L18 23.4 L16.6 18.6 L12 17.2 L16.6 15.8 Z"
                      fill={orn.accentColor}
                      opacity="0.82"
                    />
                  )}
                  {/* Soft curved specular glass highlight */}
                  <ellipse
                    cx="12.5"
                    cy="11.2"
                    rx="4.4"
                    ry="2.3"
                    transform="rotate(-32 12.5 11.2)"
                    fill="rgba(255, 255, 255, 0.42)"
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* ========================================================= */}
      {/* 1B. LARGE AIRPLANE BANNER (DEC 2 - DEC 5, LEFT TO RIGHT)  */}
      {/* ========================================================= */}
      {isBannerActive && (
        <div
          className="fixed top-9 sm:top-14 inset-x-0 pointer-events-none z-40 select-none overflow-hidden py-3"
          aria-hidden="true"
        >
          <motion.div
            initial={{ x: '-105%' }}
            animate={{ x: '105vw' }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="inline-flex items-center will-change-transform"
          >
            {/* Fluttering large celebration banner towed behind the plane */}
            <motion.div
              animate={{
                y: [0, -3, 0, 3, 0],
                rotate: [0, -0.5, 0, 0.5, 0],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative flex items-center"
            >
              {/* Swallowtail ribbon notch on the trailing left end */}
              <svg
                viewBox="0 0 28 72"
                className="w-5 h-12 sm:w-7 sm:h-16 md:w-8 md:h-20 -mr-0.5 shrink-0 drop-shadow-md"
                preserveAspectRatio="none"
              >
                <polygon
                  points="0,0 28,0 28,72 0,72 14,36"
                  fill={isDark ? '#0EA5E9' : '#0284C7'}
                />
                <polyline
                  points="0,3 28,3"
                  fill="none"
                  stroke="#BAE6FD"
                  strokeWidth="3"
                />
                <polyline
                  points="0,69 28,69"
                  fill="none"
                  stroke="#BAE6FD"
                  strokeWidth="3"
                />
              </svg>

              {/* Main Large Banner Body */}
              <div
                className={`relative px-5 py-2.5 sm:px-8 sm:py-3.5 md:px-10 md:py-4 rounded-r-xl border-y-[3px] border-r-[3px] shadow-xl backdrop-blur-sm ${
                  isDark
                    ? 'bg-gradient-to-r from-sky-600/95 via-blue-700/95 to-sky-700/95 border-sky-200 text-white shadow-[0_10px_30px_rgba(56,189,248,0.4)]'
                    : 'bg-gradient-to-r from-sky-500 via-blue-600 to-sky-600 border-sky-200 text-white shadow-[0_10px_28px_rgba(2,132,199,0.35)]'
                }`}
              >
                <span className="block font-display text-base sm:text-2xl md:text-3xl font-extrabold tracking-wider whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
                  HAPPY BIRTHDAY 🥷🥰🥷🥷🐻‍❄️❄️
                </span>
              </div>

              {/* Tow Bridle Ropes connecting banner to airplane tail */}
              <svg
                viewBox="0 0 58 54"
                className="w-9 h-10 sm:w-14 sm:h-12 md:w-16 md:h-14 -mx-1 shrink-0"
              >
                <line
                  x1="0"
                  y1="14"
                  x2="56"
                  y2="27"
                  stroke={isDark ? '#BAE6FD' : '#475569'}
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
                <line
                  x1="0"
                  y1="40"
                  x2="56"
                  y2="27"
                  stroke={isDark ? '#BAE6FD' : '#475569'}
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
                <circle cx="56" cy="27" r="2.5" fill="#38BDF8" />
              </svg>
            </motion.div>

            {/* Cute Propeller Airplane flying Left -> Right */}
            <motion.div
              animate={{
                y: [0, -2.5, 0, 2.5, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-20 h-14 sm:w-28 sm:h-20 md:w-32 md:h-22 shrink-0 -ml-1"
            >
              <svg viewBox="0 0 150 96" className="w-full h-full overflow-visible drop-shadow-lg">
                {/* Tiny sparkling exhaust/contrail puffs */}
                <circle cx="8" cy="52" r="3" fill="#E0F2FE" opacity="0.7" />
                <circle cx="17" cy="50" r="4" fill="#BAE6FD" opacity="0.8" />

                {/* Tail fin */}
                <path
                  d="M26,48 L16,22 L34,24 L42,46 Z"
                  fill="#EF4444"
                  stroke="#0F172A"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* Tail stripe */}
                <path d="M23,31 L36,32" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />

                {/* Main Airplane Fuselage */}
                <path
                  d="M24,48 Q24,38 56,36 L108,38 Q128,40 130,50 Q128,60 108,62 L44,60 Q24,58 24,48 Z"
                  fill="#F8FAFC"
                  stroke="#0F172A"
                  strokeWidth="2.2"
                />
                {/* Cheerful sky-blue racing stripe */}
                <path
                  d="M28,50 L126,50"
                  stroke="#0284C7"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                {/* Nose cone */}
                <path
                  d="M118,39 Q132,42 132,50 Q132,58 118,61 Z"
                  fill="#EF4444"
                  stroke="#0F172A"
                  strokeWidth="2"
                />

                {/* Cockpit canopy & cute pilot silhouette */}
                <path
                  d="M72,37 Q84,22 98,37 Z"
                  fill="#7DD3FC"
                  stroke="#0F172A"
                  strokeWidth="2"
                />
                <circle cx="84" cy="33" r="3.5" fill="#FDE047" />

                {/* Top Biplane Wing */}
                <rect
                  x="64"
                  y="24"
                  width="34"
                  height="7"
                  rx="3.5"
                  fill="#2563EB"
                  stroke="#0F172A"
                  strokeWidth="1.8"
                />
                {/* Wing struts */}
                <line x1="72" y1="31" x2="70" y2="42" stroke="#0F172A" strokeWidth="1.8" />
                <line x1="90" y1="31" x2="92" y2="42" stroke="#0F172A" strokeWidth="1.8" />

                {/* Lower Wing */}
                <path
                  d="M66,54 L94,54 L84,68 L58,66 Z"
                  fill="#38BDF8"
                  stroke="#0F172A"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />

                {/* Landing gear & wheel */}
                <line x1="92" y1="61" x2="98" y2="75" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
                <circle cx="99" cy="77" r="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
                <circle cx="99" cy="77" r="2" fill="#FDE047" />

                {/* Spinning front propeller */}
                <motion.g
                  animate={{ scaleY: [1, 0.2, 1] }}
                  transition={{ duration: 0.16, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '134px 50px' }}
                >
                  <ellipse cx="134" cy="36" rx="2.8" ry="13" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.3" />
                  <ellipse cx="134" cy="64" rx="2.8" ry="13" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.3" />
                </motion.g>
                <circle cx="133" cy="50" r="3.5" fill="#FDE047" stroke="#0F172A" strokeWidth="1.4" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      )}

      {/* ==================================================================================== */}
      {/* 2. RIGHT SIDE: STICKY FAMILY (MOTHER IN NAVY, GIRL IN PINK, BOY IN BLACK, NO PLATFORM) */}
      {/*    & ARCHED SCRIBBLED "Rakastan Sinua" + "大好き" IN CRISP PINK ABOVE               */}
      {/*    Downsized on mobile so it stays neatly in the corner and never obscures text.      */}
      {/* ==================================================================================== */}
      <div
        className="fixed bottom-0 right-0 pointer-events-none z-10 select-none overflow-visible"
        aria-hidden="true"
      >
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          className={`w-24 h-34 sm:w-48 sm:h-64 md:w-60 md:h-80 max-w-[28vw] sm:max-w-[36vw] transition-opacity ${
            isDark ? 'opacity-[0.95]' : 'opacity-[0.92]'
          }`}
        >
          <svg viewBox="0 0 320 380" className="w-full h-full overflow-visible">
            <defs>
              {/* Drop shadow filter to guarantee text pop on both dark and light modes */}
              <filter id="scribbleTextFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow 
                  dx="0" 
                  dy="1.2" 
                  stdDeviation={isDark ? "1.8" : "1"} 
                  floodColor={isDark ? "rgba(0, 0, 0, 0.9)" : "rgba(255, 255, 255, 0.95)"} 
                />
              </filter>

              {/* Arch Path for the Hand-Scribbled Text "Rakastan Sinua" */}
              <path
                id="rakastanSinuaScribbleArchPath"
                d="M 16,126 Q 160,36 304,126"
                fill="none"
              />

              {/* Concentric Lower Arch Path for the Hand-Scribbled Japanese Text "大好き" */}
              <path
                id="daisukiScribbleArchPath"
                d="M 52,156 Q 160,84 268,156"
                fill="none"
              />
            </defs>

            {/* ------------------------------------------------------------- */}
            {/* "Rakastan Sinua" & "大好き" IN SWEET GIRL'S PINK SCRIBBLE STYLE */}
            {/* Highly visible, bold, legible without obstructive black fills */}
            {/* ------------------------------------------------------------- */}
            <g className="select-none" filter="url(#scribbleTextFilter)">
              {/* LINE 1: Rakastan Sinua (arched in girl's pink scribble handwriting) */}
              <text>
                <textPath
                  href="#rakastanSinuaScribbleArchPath"
                  startOffset="50%"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Chalkboard SE', 'Comic Sans MS', 'Caveat', cursive, sans-serif",
                    fontSize: '23px',
                    fontWeight: '800',
                    letterSpacing: '0.04em',
                    fill: isDark ? '#FDA4AF' : '#E11D48',
                    stroke: isDark ? '#BE123C' : '#9F1239',
                    strokeWidth: '0.75px',
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                  }}
                >
                  Rakastan Sinua
                </textPath>
              </text>

              {/* LINE 2: 大好き (below Rakastan Sinua, arched in matching pink scribble style) */}
              <text>
                <textPath
                  href="#daisukiScribbleArchPath"
                  startOffset="50%"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yuji Boku', 'Klee One', 'Zen Maru Gothic', 'Comic Sans MS', sans-serif, cursive",
                    fontSize: '22px',
                    fontWeight: '900',
                    letterSpacing: '0.12em',
                    fill: isDark ? '#FDA4AF' : '#E11D48',
                    stroke: isDark ? '#BE123C' : '#9F1239',
                    strokeWidth: '0.75px',
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                  }}
                >
                  大好き
                </textPath>
              </text>

              {/* Sweet scribbled pink hearts on either side */}
              <path
                d="M 44,136 C 40,130 31,132 31,139 C 31,146 41,153 44,157 C 47,153 57,146 57,139 C 57,132 48,130 44,136 Z"
                fill={isDark ? '#F43F5E' : '#FDA4AF'}
                stroke={isDark ? '#FDA4AF' : '#E11D48'}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="rotate(-15 44 144)"
                opacity="0.95"
              />
              <path
                d="M 276,136 C 272,130 263,132 263,139 C 263,146 273,153 276,157 C 279,153 289,146 289,139 C 289,132 280,130 276,136 Z"
                fill={isDark ? '#F43F5E' : '#FDA4AF'}
                stroke={isDark ? '#FDA4AF' : '#E11D48'}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="rotate(15 276 144)"
                opacity="0.95"
              />
            </g>

            {/* ------------------------------------------------------------- */}
            {/* STICKY CHARACTERS FAMILY (RIGHT SIDE - STANDING ON BASELINE)   */}
            {/* ------------------------------------------------------------- */}

            {/* A. MOTHER STICKY CHARACTER (Center, in Dark Navy Blue Dress) */}
            <g transform="translate(160, 225)">
              {/* Head */}
              <circle cx="0" cy="0" r="14" fill={isDark ? '#1E293B' : '#FEF3C7'} stroke={inkColor} strokeWidth="2.2" />
              {/* Hair: Elegant bun & gentle side curl */}
              <circle cx="10" cy="-8" r="6" fill={inkColor} />
              {/* Holly Sprig in Mother's hair */}
              <circle cx="11" cy="-14" r="2.2" fill="#EF4444" />
              <circle cx="14" cy="-12" r="2" fill="#EF4444" />
              <polygon points="12,-16 16,-19 14,-15" fill="#10B981" />
              
              {/* Sweet smiling face */}
              <circle cx="-4" cy="-2" r="1.5" fill={inkColor} />
              <circle cx="4" cy="-2" r="1.5" fill={inkColor} />
              <path d="M-4,3 Q0,7 4,3" fill="none" stroke={inkColor} strokeWidth="1.6" strokeLinecap="round" />
              {/* Rosy blush */}
              <circle cx="-7" cy="2" r="2.2" fill="#FDA4AF" opacity="0.8" />
              <circle cx="7" cy="2" r="2.2" fill="#FDA4AF" opacity="0.8" />

              {/* Festive Winter Scarf around Neck (Warm Gold) */}
              <g transform="translate(0, 14)">
                <rect x="-9" y="-2" width="18" height="6.5" rx="3" fill="#FBBF24" stroke={inkColor} strokeWidth="1.2" />
                <path d="M4,4 Q7,18 9,24 L2,24 Q2,16 0,4 Z" fill="#FBBF24" stroke={inkColor} strokeWidth="1" />
              </g>

              {/* Torso & DARK NAVY BLUE DRESS */}
              <line x1="0" y1="18" x2="0" y2="65" stroke={inkColor} strokeWidth="2.4" strokeLinecap="round" />
              <polygon points="-15,68 0,22 15,68" fill="#0F172A" stroke={isDark ? '#38BDF8' : inkColor} strokeWidth="1.6" />
              <rect x="-17" y="65" width="34" height="5" rx="2.5" fill="#FFFFFF" stroke={inkColor} strokeWidth="1" />

              {/* Left Arm: holding daughter's hand */}
              <path d="M-8,24 Q-35,38 -55,54" fill="none" stroke={inkColor} strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="-55" cy="54" r="3.2" fill="#1E3A8A" />

              {/* Right Arm: holding son's hand */}
              <path d="M8,24 Q30,36 48,52" fill="none" stroke={inkColor} strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="48" cy="52" r="3.2" fill="#1E3A8A" />

              {/* Legs & Winter Boots directly standing at baseline (y=150 inside group = y=375 in SVG) */}
              <line x1="-5" y1="68" x2="-6" y2="145" stroke={inkColor} strokeWidth="2.4" strokeLinecap="round" />
              <line x1="5" y1="68" x2="6" y2="145" stroke={inkColor} strokeWidth="2.4" strokeLinecap="round" />
              <rect x="-11" y="142" width="9" height="6.5" rx="2" fill={bootsColor} stroke={inkColor} strokeWidth="1.2" />
              <rect x="3" y="142" width="9" height="6.5" rx="2" fill={bootsColor} stroke={inkColor} strokeWidth="1.2" />
            </g>

            {/* B. LITTLE GIRL STICKY CHARACTER (Left, in PINK DRESS) */}
            <g transform="translate(95, 270)">
              {/* Head */}
              <circle cx="0" cy="0" r="11" fill={isDark ? '#1E293B' : '#FEF3C7'} stroke={inkColor} strokeWidth="2" />
              {/* Twin Pigtails with Pink Ribbons */}
              <path d="M-9,-3 Q-18,-8 -20,-1" fill="none" stroke={inkColor} strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="-13" cy="-5" r="2.5" fill="#EC4899" />
              <path d="M9,-3 Q18,-8 20,-1" fill="none" stroke={inkColor} strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="13" cy="-5" r="2.5" fill="#EC4899" />

              {/* Smiling face */}
              <circle cx="-3.5" cy="-1.5" r="1.3" fill={inkColor} />
              <circle cx="3.5" cy="-1.5" r="1.3" fill={inkColor} />
              <path d="M-3,3 Q0,6 3,3" fill="none" stroke={inkColor} strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="-6" cy="1.5" r="2" fill="#FDA4AF" opacity="0.85" />
              <circle cx="6" cy="1.5" r="2" fill="#FDA4AF" opacity="0.85" />

              {/* Pink Scarf */}
              <rect x="-7" y="9" width="14" height="5" rx="2" fill="#F472B6" stroke={inkColor} strokeWidth="1" />

              {/* PINK DRESS */}
              <line x1="0" y1="12" x2="0" y2="44" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
              <polygon points="-12,46 0,14 12,46" fill="#F472B6" stroke={inkColor} strokeWidth="1.4" />
              <rect x="-13.5" y="44" width="27" height="4" rx="2" fill="#FFFFFF" stroke={inkColor} strokeWidth="0.8" />

              {/* Right Arm: connected to Mother */}
              <path d="M5,16 Q10,14 14,11" fill="none" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />

              {/* Left Arm: holding glowing star wand */}
              <path d="M-5,16 Q-18,6 -24,-4" fill="none" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
              <line x1="-24" y1="-3" x2="-26" y2="-22" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" />
              <polygon
                points="-26,-30 -23,-24 -17,-24 -22,-20 -20,-14 -26,-17 -32,-14 -30,-20 -35,-24 -29,-24"
                fill="#FCD34D"
                stroke="#F59E0B"
                strokeWidth="0.8"
                className="animate-blink-white"
              />

              {/* Legs & Pink Boots standing directly at baseline */}
              <line x1="-4" y1="46" x2="-4" y2="100" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
              <line x1="4" y1="46" x2="4" y2="100" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
              <rect x="-8" y="98" width="7" height="5" rx="1.5" fill="#EC4899" stroke={inkColor} strokeWidth="1" />
              <rect x="2" y="98" width="7" height="5" rx="1.5" fill="#EC4899" stroke={inkColor} strokeWidth="1" />
            </g>

            {/* C. LITTLE SON STICKY CHARACTER (Right, in BLACK DRESS/JACKET) */}
            <g transform="translate(225, 265)">
              {/* Head */}
              <circle cx="0" cy="0" r="11.5" fill={isDark ? '#1E293B' : '#FEF3C7'} stroke={inkColor} strokeWidth="2" />

              {/* Santa Hat with fluffy white brim and pom-pom */}
              <g transform="translate(0, -9)">
                <rect x="-12" y="-3" width="24" height="6" rx="3" fill="#FFFFFF" stroke={inkColor} strokeWidth="1" />
                <path d="M-10,-2 Q-2,-20 12,-16 Q18,-14 20,-4 L8,-2 Z" fill="#DC2626" stroke={inkColor} strokeWidth="1.2" />
                <circle cx="21" cy="-2" r="3.5" fill="#FFFFFF" stroke={inkColor} strokeWidth="0.9" />
              </g>

              {/* Cheerful smiling face */}
              <circle cx="-3.5" cy="-1.5" r="1.3" fill={inkColor} />
              <circle cx="3.5" cy="-1.5" r="1.3" fill={inkColor} />
              <path d="M-3.5,3.5 Q0,7.5 3.5,3.5" fill="none" stroke={inkColor} strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="-6.5" cy="1.5" r="2.2" fill="#FDA4AF" opacity="0.85" />
              <circle cx="6.5" cy="1.5" r="2.2" fill="#FDA4AF" opacity="0.85" />

              {/* Red Winter Scarf */}
              <rect x="-8" y="10" width="16" height="5.5" rx="2" fill="#DC2626" stroke={inkColor} strokeWidth="1" />

              {/* BLACK JACKET */}
              <line x1="0" y1="13" x2="0" y2="48" stroke={inkColor} strokeWidth="2.2" strokeLinecap="round" />
              <rect x="-10" y="15" width="20" height="26" rx="4" fill="#09090B" stroke={isDark ? '#52525B' : inkColor} strokeWidth="1.4" />
              <path d="M0,24 L0,32 M-4,28 L4,28" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />

              {/* Left Arm: connected to Mother */}
              <path d="M-8,18 Q-12,18 -16,14" fill="none" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />

              {/* Right Arm: waving excitedly with Santa mitten */}
              <path d="M8,18 Q18,6 24,-6" fill="none" stroke={inkColor} strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="25" cy="-8" r="3.5" fill="#DC2626" stroke={inkColor} strokeWidth="0.9" />
              <polygon points="32,-16 33,-12 37,-12 34,-9 35,-5 32,-8 29,-5 30,-9 27,-12 31,-12" fill="#FCD34D" opacity="0.9" />

              {/* Legs & Black Boots standing directly at baseline */}
              <line x1="-4" y1="48" x2="-4" y2="105" stroke={inkColor} strokeWidth="2.2" strokeLinecap="round" />
              <line x1="4" y1="48" x2="4" y2="105" stroke={inkColor} strokeWidth="2.2" strokeLinecap="round" />
              <rect x="-8" y="103" width="7" height="5.5" rx="1.5" fill="#18181B" stroke={inkColor} strokeWidth="1" />
              <rect x="2" y="103" width="8" height="5.5" rx="1.5" fill="#18181B" stroke={inkColor} strokeWidth="1" />
            </g>
          </svg>
        </motion.div>
      </div>

      {/* ========================================================= */}
      {/* 3. GENTLE, VERY SPARSE AMBIENT SNOWFLAKES                 */}
      {/* ========================================================= */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 select-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle, slow-falling gentle snow particles (sparse, quiet, cozy) */}
        {[
          { left: '14%', duration: 18, delay: 0, size: 4 },
          { left: '28%', duration: 24, delay: 5, size: 3 },
          { left: '46%', duration: 20, delay: 2, size: 4.5 },
          { left: '68%', duration: 26, delay: 7, size: 3.5 },
          { left: '84%', duration: 22, delay: 3, size: 4 },
          { left: '94%', duration: 25, delay: 8, size: 3 },
        ].map((flake, idx) => (
          <motion.div
            key={idx}
            initial={{ y: -20, opacity: 0 }}
            animate={{
              y: ['0vh', '105vh'],
              x: [0, idx % 2 === 0 ? 18 : -18, 0],
              opacity: [0, isDark ? 0.45 : 0.28, isDark ? 0.45 : 0.28, 0],
            }}
            transition={{
              duration: flake.duration,
              delay: flake.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute rounded-full"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              backgroundColor: isDark ? '#FFFFFF' : '#94A3B8',
              filter: isDark ? 'blur(0.5px) drop-shadow(0 0 2px rgba(255,255,255,0.4))' : 'none',
            }}
          />
        ))}
      </div>

      {/* ========================================================= */}
      {/* 4. GLITTERING CRYSTAL SNOWFLAKES ACROSS THE PAGE          */}
      {/* ========================================================= */}
      <div
        className="fixed inset-0 pointer-events-none z-20 select-none overflow-hidden"
        aria-hidden="true"
      >
        {glitteringSnowflakes.map((flake, idx) => (
          <motion.div
            key={idx}
            initial={{ y: '-8vh', opacity: 0 }}
            animate={{
              y: ['-8vh', '108vh'],
              x: [0, flake.driftX, -flake.driftX * 0.65, 0],
              rotate: [0, idx % 2 === 0 ? 180 : -180, idx % 2 === 0 ? 360 : -360],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: flake.fallDuration,
              delay: flake.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
            }}
          >
            <motion.div
              animate={{
                scale: [0.85, 1.25, 0.9, 1.32, 0.85],
                opacity: [0.55, 1, 0.65, 1, 0.55],
              }}
              transition={{
                duration: flake.glitterDuration,
                delay: flake.delay * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-full h-full"
              style={{
                filter: `drop-shadow(0 0 6px ${flake.glow}) drop-shadow(0 0 2px #FFFFFF)`,
              }}
            >
              <svg viewBox="0 0 32 32" className="w-full h-full overflow-visible">
                {/* 6-axis crystal snowflake */}
                <g
                  stroke={flake.color}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                >
                  <line x1="16" y1="2" x2="16" y2="30" />
                  <line x1="3.88" y1="9" x2="28.12" y2="23" />
                  <line x1="28.12" y1="9" x2="3.88" y2="23" />
                  {/* Crystalline branches */}
                  <polyline points="12.5,5.8 16,9 19.5,5.8" />
                  <polyline points="12.5,26.2 16,23 19.5,26.2" />
                  <polyline points="5.5,13.5 9.8,12.4 8.7,8" />
                  <polyline points="26.5,18.5 22.2,19.6 23.3,24" />
                  <polyline points="23.3,8 22.2,12.4 26.5,13.5" />
                  <polyline points="8.7,24 9.8,19.6 5.5,18.5" />
                </g>
                {/* Sparkling ice-diamond center glint */}
                <path
                  d="M16 11 L17.3 14.7 L21 16 L17.3 17.3 L16 21 L14.7 17.3 L11 16 L14.7 14.7 Z"
                  fill="#FFFFFF"
                />
              </svg>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </>
  );
}
