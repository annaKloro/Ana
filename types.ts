
export enum WaveType {
  P_WAVE = 'P_WAVE',
  S_WAVE = 'S_WAVE',
  RAYLEIGH = 'RAYLEIGH',
  LOVE = 'LOVE'
}

export interface EarthquakeEvent {
  title: string;
  magnitude: number;
  location: string;
  time: string;
  url: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
