export interface Location {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

export interface LocationHistoryItem {
  coords: GeolocationCoordinates;
  timestamp: number;
}

export interface IPGeolocationResponse {
  latitude?: number;
  longitude?: number;
  city?: string;
  country_name?: string;
  error?: boolean | string;
}
