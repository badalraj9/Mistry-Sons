'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import type { RoomId } from '@/lib/tailoring';

interface HouseHeaderProps {
  activeRoom: RoomId;
  onNavigate: (room: RoomId) => void;
}

const NAV_ITEMS: { id: RoomId; label: string }[] = [
  { id: 'threshold', label: 'The House' },
  { id: 'craft', label: 'Craft' },
  { id: 'commissions', label: 'Commissions' },
  { id: 'circle', label: 'The Circle' },
];

export default function HouseHeader({ activeRoom, onNavigate }: HouseHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDarkRoom = activeRoom === 'circle';
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const threadScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLinkClick = (room: RoomId) => {
    setMobileMenuOpen(false);
    onNavigate(room);
  };

  return (
    <header className="sticky top-3 sm:top-4 z-40 px-4 sm:px-6 lg:px-10 pointer-events-none">
      <div
        className={`relative overflow-hidden pointer-events-auto mx-auto max-w-6xl rounded-xl backdrop-blur-md transition-colors duration-500 ${
          isDarkRoom
            ? 'island-navbar-dark text-[#F4F2ED]'
            : 'island-navbar text-[#1C1F22]'
        }`}
      >
        {/* Whisper-thin reading depth stitch-line along base of floating island */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : threadScaleX }}
          className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left ${
            isDarkRoom ? 'bg-[#C6A482]/75' : 'bg-[#7A5C43]/65'
          }`}
        />
        <div className="flex h-14 items-center justify-between gap-6 sm:gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="?room=threshold"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('threshold');
            }}
            className={`font-serif text-xl sm:text-2xl font-medium tracking-tight whitespace-nowrap shrink-0 transition-colors duration-200 ${
              isDarkRoom
                ? 'text-[#F4F2ED] hover:text-[#C6A482]'
                : 'text-[#1C1F22] hover:text-[#7A5C43]'
            }`}
          >
            Mistry &amp; Sons
          </a>

          {/* Zone 2: 4 single-line room controls with subtle recessed active state */}
          <nav
            aria-label="Primary studio rooms"
            className="hidden md:flex items-center gap-1.5 text-sm font-normal"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeRoom === item.id;
              return (
                <a
                  key={item.id}
                  href={`?room=${item.id}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isCurrent
                      ? isDarkRoom
                        ? 'tactile-nav-active-dark text-[#F4F2ED] font-medium'
                        : 'tactile-nav-active text-[#1C1F22] font-medium'
                      : isDarkRoom
                        ? 'text-[#B8C1CE] hover:text-[#F4F2ED] hover:bg-[#F4F2ED]/5'
                        : 'text-[#5B6168] hover:text-[#1C1F22] hover:bg-[#1C1F22]/4'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 pressable primary action + mobile menu button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('book')}
              className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                isDarkRoom
                  ? 'tactile-btn-linen text-[#132238]'
                  : activeRoom === 'book'
                    ? 'tactile-btn-horn text-[#F4F2ED]'
                    : 'tactile-btn-dark text-[#F4F2ED]'
              }`}
            >
              Book a Sitting
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg cursor-pointer transition-colors duration-200 ${
                isDarkRoom
                  ? 'tactile-nav-active-dark text-[#F4F2ED]'
                  : 'tactile-btn-linen text-[#1C1F22]'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer inside the floating island */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile studio rooms"
            className={`md:hidden border-t px-4 py-4 ${
              isDarkRoom ? 'border-[#F4F2ED]/12' : 'border-[#1C1F22]/10'
            }`}
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isCurrent = activeRoom === item.id;
                return (
                  <a
                    key={item.id}
                    href={`?room=${item.id}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                      isCurrent
                        ? isDarkRoom
                          ? 'tactile-nav-active-dark text-[#F4F2ED] font-medium'
                          : 'tactile-nav-active text-[#1C1F22] font-medium'
                        : isDarkRoom
                          ? 'text-[#B8C1CE]'
                          : 'text-[#5B6168]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('book')}
                className={`mt-2 w-full rounded-xl py-2.5 text-sm font-medium cursor-pointer ${
                  isDarkRoom
                    ? 'tactile-btn-linen text-[#132238]'
                    : 'tactile-btn-dark text-[#F4F2ED]'
                }`}
              >
                Book a Sitting
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
