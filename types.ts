
export enum Role {
  USER = 'user',
  MODEL = 'model',
}

export interface Message {
  role: Role;
  text: string;
}

export enum ConciergeMode {
  BOOKINGS = 'Bookings & Reservations',
  DIRECTIONS = 'Directions & Navigation',
  RECOMMENDATIONS = 'Recommendations',
}

export interface Language {
  code: string;
  name: string;
  voice: string;
}
