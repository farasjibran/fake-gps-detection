export interface DetectionCheck {
  suspicious: boolean;
  reason: string;
  speedKmh?: string;
  accuracy?: string;
  timeMs?: number;
  latDecimals?: number;
  lonDecimals?: number;
  distance?: string;
  ipLocation?: string;
  tamperedAPI?: boolean;
  suspicionScore?: number;
  indicators?: string[];
  missingProperties?: string[];
  permissionGrantTime?: number;
}

export interface DetectionResults {
  movementSpeed: DetectionCheck;
  accuracyPattern: DetectionCheck;
  acquisitionTime: DetectionCheck;
  coordinatePrecision: DetectionCheck;
  ipGeolocation: DetectionCheck;
  geolocationProperties: DetectionCheck;
  permissionsTiming: DetectionCheck;
  suspicionScore: number;
  overallAssessment: string;
}
