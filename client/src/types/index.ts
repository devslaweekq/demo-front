export interface Order {
  id: string;
  status: {
    full: string;
  };
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export const statusButtons = [
  { status: 'failed', color: 'error' },
  { status: 'cancelled', color: 'default' },
  { status: 'waiting', color: 'warning' },
  { status: 'driving', color: 'processing' },
  { status: 'transporting', color: 'processing' },
  { status: 'complete', color: 'success' },
  { status: 'scheduling', color: 'default' },
  { status: 'expired', color: 'default' },
  { status: 'search', color: 'default' },
] as const;
