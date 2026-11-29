'use client';

import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  HOUSE_ROOMS,
  type CommissionDocket,
  type RoomId,
  type SittingType,
} from '@/lib/tailoring';
import HouseHeader from './HouseHeader';
import ThresholdRoom from './ThresholdRoom';
import CraftRoom from './CraftRoom';
import CommissionsRoom from './CommissionsRoom';
import PatronCircleRoom from './PatronCircleRoom';
import BookingCharterRoom from './BookingCharterRoom';

const VALID_ROOM_IDS: ReadonlySet<string> = new Set(HOUSE_ROOMS.map((r) => r.id));

function parseRoomFromLocation(): RoomId {
  if (typeof window === 'undefined') return 'threshold';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('room');
  if (raw && VALID_ROOM_IDS.has(raw)) {
    return raw as RoomId;
  }
  return 'threshold';
}

interface HouseShellProps {
  initialRoom?: RoomId;
}

export default function HouseShell({ initialRoom = 'threshold' }: HouseShellProps) {
  const [activeRoom, setActiveRoom] = useState<RoomId>(initialRoom);
  const [preferredSittingType, setPreferredSittingType] =
    useState<SittingType>('studio-mtm');
  const [preferredSwatchId, setPreferredSwatchId] = useState<string | null>(null);
  const [carriedDocket, setCarriedDocket] = useState<CommissionDocket | null>(null);

  // Sync room on browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveRoom(parseRoomFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep document title and root theme attribute aligned with active room
  useEffect(() => {
    const meta = HOUSE_ROOMS.find((r) => r.id === activeRoom) ?? HOUSE_ROOMS[0];
    document.title = meta.title;
    document.documentElement.dataset.roomTheme = meta.isDarkRoom ? 'circle' : 'studio';
  }, [activeRoom]);

  const navigateToRoom = useCallback(
    (nextRoom: RoomId, sittingOverride?: SittingType) => {
      if (sittingOverride) {
        setPreferredSittingType(sittingOverride);
      }

      if (nextRoom === activeRoom) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const updateState = () => {
        setActiveRoom(nextRoom);
        const url = new URL(window.location.href);
        if (nextRoom === 'threshold') {
          url.searchParams.delete('room');
        } else {
          url.searchParams.set('room', nextRoom);
        }
        window.history.pushState({ room: nextRoom }, '', url.toString());
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      };

      // Native View Transitions API: silk-curtain cross-dissolve between rooms
      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (typeof docWithTransition.startViewTransition === 'function') {
        docWithTransition.startViewTransition(() => {
          flushSync(updateState);
        });
      } else {
        updateState();
      }
    },
    [activeRoom]
  );

  // Quiet numeric keyboard room navigation (1-5) when focus is outside form fields
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const index = Number(e.key) - 1;
      if (index >= 0 && index < HOUSE_ROOMS.length) {
        navigateToRoom(HOUSE_ROOMS[index].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateToRoom]);

  const handleStartSitting = useCallback(
    (type: SittingType) => {
      navigateToRoom('book', type);
    },
    [navigateToRoom]
  );

  const handleCommissionWithCloth = useCallback(
    (swatchId: string) => {
      setPreferredSwatchId(swatchId);
      navigateToRoom('commissions');
    },
    [navigateToRoom]
  );

  const handleCarryDocketToBooking = useCallback(
    (docket: CommissionDocket) => {
      setCarriedDocket(docket);
      const sittingHint: SittingType =
        docket.tierId === 'full-bespoke' || docket.tierId === 'indian-sherwani'
          ? 'private-bespoke'
          : 'studio-mtm';
      navigateToRoom('book', sittingHint);
    },
    [navigateToRoom]
  );

  const isDarkRoom = activeRoom === 'circle';

  return (
    <div
      data-room={activeRoom}
      data-room-theme={isDarkRoom ? 'circle' : 'studio'}
      className={`min-h-screen flex flex-col transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isDarkRoom
          ? 'bg-[#132238] text-[#F4F2ED]'
          : 'bg-[#F4F2ED] text-[#1C1F22]'
      }`}
    >
      <HouseHeader activeRoom={activeRoom} onNavigate={(room) => navigateToRoom(room)} />

      <main className="flex-1">
        {activeRoom === 'threshold' && (
          <ThresholdRoom
            onNavigate={(room) => navigateToRoom(room)}
            onStartSitting={handleStartSitting}
          />
        )}
        {activeRoom === 'craft' && (
          <CraftRoom
            onNavigate={(room) => navigateToRoom(room)}
            onCommissionWithCloth={handleCommissionWithCloth}
          />
        )}
        {activeRoom === 'commissions' && (
          <CommissionsRoom
            key={preferredSwatchId ?? 'default'}
            initialSwatchId={preferredSwatchId}
            onNavigate={(room) => navigateToRoom(room)}
            onCarryDocketToBooking={handleCarryDocketToBooking}
          />
        )}
        {activeRoom === 'circle' && (
          <PatronCircleRoom onNavigate={(room) => navigateToRoom(room)} />
        )}
        {activeRoom === 'book' && (
          <BookingCharterRoom
            key={`${preferredSittingType}-${carriedDocket?.referenceId ?? 'none'}`}
            initialSittingType={preferredSittingType}
            carriedDocket={carriedDocket}
            onClearDocket={() => setCarriedDocket(null)}
            onNavigate={(room) => navigateToRoom(room)}
          />
        )}
      </main>

      {/* Quiet editorial footer — zero decorative status tickers or promotional bloat */}
      <footer
        className={`border-t transition-colors duration-500 ${
          isDarkRoom
            ? 'border-[#F4F2ED]/12 bg-[#0F1B2E] text-[#B8C1CE]'
            : 'border-[#1C1F22]/10 bg-[#E7E2D8]/50 text-[#5B6168]'
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5 space-y-2">
              <p
                className={`font-serif text-xl ${
                  isDarkRoom ? 'text-[#F4F2ED]' : 'text-[#1C1F22]'
                }`}
              >
                Mistry &amp; Sons
              </p>
              <p className="text-xs leading-relaxed max-w-xs">
                Wakefield House, Sprott Road, Ballard Estate, Mumbai 400001. By appointment,
                Tuesday through Saturday.
              </p>
            </div>

            <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-xs">
              {HOUSE_ROOMS.map((room) => (
                <a
                  key={room.id}
                  href={`?room=${room.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoom(room.id);
                  }}
                  className={`thread-link thread-link-horn py-0.5 ${
                    isDarkRoom
                      ? 'text-[#B8C1CE] hover:text-[#F4F2ED]'
                      : 'text-[#5B6168] hover:text-[#1C1F22]'
                  }`}
                >
                  {room.label}
                </a>
              ))}
            </div>

            <div className="md:col-span-3 md:text-right text-xs space-y-1.5">
              <p>Fair Workshop Pay · IWTO Certified Cloth</p>
              <p>DPDP-Compliant Measurement Privacy</p>
              <p className="pt-1 opacity-75">© {new Date().getFullYear()} Mistry &amp; Sons, Mumbai</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
