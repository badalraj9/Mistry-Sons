import HouseShell from '@/components/HouseShell';

export default function HomePage() {
  return <HouseShell initialRoom="threshold" />;
}

import { HOUSE_ROOMS, type RoomId } from '@/lib/tailoring';

const VALID_ROOMS: ReadonlySet<string> = new Set(HOUSE_ROOMS.map((r) => r.id));

interface HomePageProps {
  searchParams?: Promise<{ room?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolved = searchParams ? await searchParams : undefined;
  const rawRoom = resolved?.room;
  const initialRoom: RoomId =
    rawRoom && VALID_ROOMS.has(rawRoom) ? (rawRoom as RoomId) : 'threshold';

  return <HouseShell initialRoom={initialRoom} />;
}
