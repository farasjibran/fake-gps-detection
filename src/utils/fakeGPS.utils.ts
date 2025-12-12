import { DetectionCheck } from "@/types/detection.types";
import {
  LocationHistoryItem,
  IPGeolocationResponse,
} from "@/types/location.types";
import { RefObject } from "react";

// Calculate distance between two coordinates (Haversine formula)
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Check if movement speed is realistic
export const checkMovementSpeed = (
  history: LocationHistoryItem[]
): DetectionCheck => {
  if (history.length < 2)
    return { suspicious: false, reason: "Not enough data" };

  const latest = history[history.length - 1];
  const previous = history[history.length - 2];

  const distance = calculateDistance(
    previous.coords.latitude,
    previous.coords.longitude,
    latest.coords.latitude,
    latest.coords.longitude
  );

  const timeDiff = (latest.timestamp - previous.timestamp) / 1000; // seconds
  const speedKmh = (distance / timeDiff) * 3600;

  // Flag if speed > 300 km/h (faster than commercial planes at ground level)
  const suspicious = speedKmh > 300;

  return {
    suspicious,
    speedKmh: speedKmh.toFixed(2),
    reason: suspicious
      ? "Unrealistic travel speed detected"
      : "Movement speed is realistic",
  };
};

// Check accuracy patterns
export const checkAccuracyPattern = (
  coords: GeolocationCoordinates,
  locationHistory: RefObject<LocationHistoryItem[]>
): DetectionCheck => {
  const accuracy = coords.accuracy;

  // Real GPS rarely has perfect accuracy (< 5m)
  // But this alone is not enough to flag - could be good signal
  const perfectAccuracy = accuracy < 5;

  // Check if accuracy is suspiciously consistent
  const accuracyHistory = locationHistory.current.map((h) => h.coords.accuracy);

  // Need at least 5 samples to check for suspicious consistency
  if (accuracyHistory.length < 5) {
    return {
      suspicious: false,
      accuracy: accuracy.toFixed(2),
      reason: "Not enough samples to analyze pattern",
    };
  }

  // Calculate variance in accuracy values
  const mean =
    accuracyHistory.reduce((sum, a) => sum + a, 0) / accuracyHistory.length;
  const variance =
    accuracyHistory.reduce((sum, a) => sum + Math.pow(a - mean, 2), 0) /
    accuracyHistory.length;
  const stdDev = Math.sqrt(variance);

  // Flag if:
  // 1. All values are EXACTLY the same (stdDev < 0.01) AND
  // 2. The accuracy is suspiciously perfect (< 5m)
  // Note: Real GPS can have consistent accuracy values (like 30-35m), especially when stationary
  const perfectlyConsistent = stdDev < 0.01;

  // Only flag if we have BOTH perfect consistency AND unrealistically perfect accuracy
  const suspicious = perfectlyConsistent && perfectAccuracy;

  return {
    suspicious,
    accuracy: accuracy.toFixed(2),
    reason: suspicious
      ? `Accuracy is suspiciously perfect and consistent (σ=${stdDev.toFixed(
          3
        )}m)`
      : `Accuracy pattern looks normal (σ=${stdDev.toFixed(2)}m)`,
  };
};

// Check acquisition time
export const checkAcquisitionTime = (
  startTime: RefObject<number | null>
): DetectionCheck => {
  if (!startTime.current)
    return { suspicious: false, reason: "No timing data" };

  const timeToAcquire = Date.now() - startTime.current;

  // Real GPS usually takes at least 1-2 seconds to acquire signal
  // Web extensions can provide location almost instantly
  const suspicious = timeToAcquire < 200;

  return {
    suspicious,
    timeMs: timeToAcquire,
    reason: suspicious
      ? "Location acquired too quickly"
      : "Acquisition time is realistic",
  };
};

// Check if coordinates are rounded (common in fake GPS)
export const checkCoordinatePrecision = (
  coords: GeolocationCoordinates
): DetectionCheck => {
  const latStr = coords.latitude.toString();
  const lonStr = coords.longitude.toString();

  const latDecimals = latStr.split(".")[1]?.length || 0;
  const lonDecimals = lonStr.split(".")[1]?.length || 0;

  // Real GPS usually has 6+ decimal places
  const suspicious = latDecimals < 7 || lonDecimals < 7;

  return {
    suspicious,
    latDecimals,
    lonDecimals,
    reason: suspicious
      ? "Coordinates have too few decimal places"
      : "Coordinate precision looks normal",
  };
};

// IP Geolocation cache to avoid rate limiting
let ipLocationCache: {
  data: IPGeolocationResponse | null;
  timestamp: number;
} | null = null;

const IP_CACHE_DURATION = 60 * 60 * 1000; // 1 hour in milliseconds

// Verify with IP geolocation
export const checkIPGeolocation = async (
  coords: GeolocationCoordinates
): Promise<DetectionCheck> => {
  try {
    let ipData: IPGeolocationResponse;

    // Check if we have cached data that's still valid
    const now = Date.now();
    if (
      ipLocationCache &&
      ipLocationCache.data &&
      now - ipLocationCache.timestamp < IP_CACHE_DURATION
    ) {
      ipData = ipLocationCache.data;
    } else {
      // Cache is invalid or doesn't exist, fetch new data
      const response = await fetch("https://ipapi.co/json/");

      // Check for rate limiting
      if (response.status === 429) {
        return {
          suspicious: false,
          reason: "IP API rate limit reached - check will be skipped",
        };
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      ipData = await response.json();

      // Check if the response contains an error (some APIs return 200 with error object)
      if ("error" in ipData && ipData.error) {
        return {
          suspicious: false,
          reason: "IP API error - check will be skipped",
        };
      }

      // Cache the successful response
      ipLocationCache = {
        data: ipData,
        timestamp: now,
      };
    }

    if (ipData.latitude && ipData.longitude) {
      const distance = calculateDistance(
        coords.latitude,
        coords.longitude,
        ipData.latitude,
        ipData.longitude
      );

      // Flag if GPS and IP location are more than 500km apart
      const suspicious = distance > 500;

      return {
        suspicious,
        distance: distance.toFixed(2),
        ipLocation: `${ipData.city}, ${ipData.country_name}`,
        reason: suspicious
          ? `GPS location is ${distance.toFixed(0)}km from IP location`
          : "GPS matches IP location region",
      };
    }
  } catch {
    // Don't fail the entire detection if IP check fails
    return {
      suspicious: false,
      reason: "Could not verify with IP (not necessarily suspicious)",
    };
  }

  return { suspicious: false, reason: "IP data unavailable" };
};

// Check if geolocation properties are realistic
export const checkGeolocationProperties = (
  coords: GeolocationCoordinates
): DetectionCheck => {
  const missing: string[] = [];

  // Real GPS typically provides altitude data
  // Extensions often return null for altitude/altitudeAccuracy
  if (coords.altitude === null || coords.altitude === undefined) {
    missing.push("altitude");
  }
  if (
    coords.altitudeAccuracy === null ||
    coords.altitudeAccuracy === undefined
  ) {
    missing.push("altitudeAccuracy");
  }

  // Heading and speed are sometimes missing in spoofed data
  // However, they can also be null when the device is stationary
  // So we only flag if ALL optional properties are missing
  const hasHeading = coords.heading !== null && coords.heading !== undefined;
  const hasSpeed = coords.speed !== null && coords.speed !== undefined;
  const hasAltitude = coords.altitude !== null && coords.altitude !== undefined;

  const allOptionalMissing = !hasHeading && !hasSpeed && !hasAltitude;

  const suspicious = missing.length >= 2 || allOptionalMissing;

  return {
    suspicious,
    missingProperties: missing,
    reason: suspicious
      ? `Missing typical GPS properties: ${
          missing.join(", ") || "all optional properties missing"
        }`
      : "All expected GPS properties present",
  };
};

// Check if geolocation permissions were granted suspiciously fast
export const checkPermissionsTiming = (
  permissionGrantTime: number | null
): DetectionCheck => {
  if (!permissionGrantTime) {
    return {
      suspicious: false,
      reason: "No permission timing data available",
    };
  }

  // Real users typically take at least 500ms to click the permission prompt
  // Extensions may auto-grant or grant near-instantly
  const timeToGrant = permissionGrantTime;
  const suspicious = timeToGrant < 100;

  return {
    suspicious,
    permissionGrantTime: timeToGrant,
    reason: suspicious
      ? `Permission granted too quickly (${timeToGrant}ms) - possible auto-grant`
      : "Permission grant timing is realistic",
  };
};
