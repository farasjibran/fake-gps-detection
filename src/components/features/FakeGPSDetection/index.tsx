"use client";

import { useState, useRef } from "react";
import { DetectionResults } from "@/types/detection.types";
import { Location, LocationHistoryItem } from "@/types/location.types";
import {
  checkMovementSpeed,
  checkAccuracyPattern,
  checkAcquisitionTime,
  checkCoordinatePrecision,
  checkIPGeolocation,
  checkGeolocationProperties,
  checkPermissionsTiming,
} from "@/utils/fakeGPS.utils";
import HeaderCard from "./components/HeaderCard";
import CurrentLocationCard from "./components/CurrentLocationCard";
import DetectionResultCard from "./components/DetectionResultCard";

const FakeGPSDetection = () => {
  const [location, setLocation] = useState<Location | null>(null);
  const [detectionResults, setDetectionResults] =
    useState<DetectionResults | null>(null);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [sampleCount, setSampleCount] = useState<number>(0);
  const locationHistory = useRef<LocationHistoryItem[]>([]);
  const startTime = useRef<number | null>(null);
  const permissionGrantTime = useRef<number | null>(null);

  // Main detection function
  const detectFakeGPS = async (
    position: GeolocationPosition
  ): Promise<void> => {
    const coords = position.coords;

    // Store location in history
    locationHistory.current.push({
      coords,
      timestamp: position.timestamp,
    });

    // Update sample count for rendering
    setSampleCount(locationHistory.current.length);

    setLocation({
      latitude: coords.latitude,
      longitude: coords.longitude,
      accuracy: coords.accuracy,
      timestamp: position.timestamp,
    });

    // Run all detection checks
    const results = {
      movementSpeed: checkMovementSpeed(locationHistory.current),
      accuracyPattern: checkAccuracyPattern(coords, locationHistory),
      acquisitionTime: checkAcquisitionTime(startTime),
      coordinatePrecision: checkCoordinatePrecision(coords),
      ipGeolocation: await checkIPGeolocation(coords),
      geolocationProperties: checkGeolocationProperties(coords),
      permissionsTiming: checkPermissionsTiming(permissionGrantTime.current),
    };

    // Calculate overall suspicion score with weighted importance
    // Browser API tampering is a strong indicator (weight: 2x)
    const weights = {
      browserAPISpoofing: 2,
      geolocationProperties: 1.5,
      ipGeolocation: 1.5,
      acquisitionTime: 1,
      accuracyPattern: 1,
      movementSpeed: 1,
      coordinatePrecision: 1,
      permissionsTiming: 1.5,
    };

    let weightedScore = 0;
    let totalWeight = 0;

    Object.entries(results).forEach(([key, result]) => {
      const weight = weights[key as keyof typeof weights] || 1;
      totalWeight += weight;
      if (result.suspicious) {
        weightedScore += weight;
      }
    });

    const suspicionScore = (weightedScore / totalWeight) * 100;

    setDetectionResults({
      ...results,
      suspicionScore: Math.round(suspicionScore),
      overallAssessment:
        suspicionScore > 50
          ? "VERY HIGH RISK - Clear spoofing detected"
          : suspicionScore > 40
          ? "HIGH RISK - Multiple indicators of fake GPS"
          : suspicionScore > 20
          ? "MEDIUM RISK - Some suspicious patterns detected"
          : "LOW RISK - Location appears genuine",
    });

    setIsChecking(false);
  };

  const startDetection = (): void => {
    setIsChecking(true);
    setError(null);
    const requestStart = Date.now();
    startTime.current = requestStart;

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setIsChecking(false);
      return;
    }

    // Track permission grant timing
    const onSuccess = (position: GeolocationPosition) => {
      if (permissionGrantTime.current === null) {
        permissionGrantTime.current = Date.now() - requestStart;
      }
      void detectFakeGPS(position);
    };

    const onError = (err: GeolocationPositionError) => {
      setError(err.message);
      setIsChecking(false);
    };

    // Get initial location
    navigator.geolocation.getCurrentPosition(onSuccess, onError, {
      enableHighAccuracy: true,
      maximumAge: 0,
    });

    // Watch for location changes
    navigator.geolocation.watchPosition(
      detectFakeGPS,
      (err: GeolocationPositionError) => setError(err.message),
      {
        enableHighAccuracy: true,
        maximumAge: 0,
      }
    );

    // Note: watchId is currently not stored for cleanup
    // If you need to stop watching, you'll need to store it in a ref
  };

  // Reset function
  const reset = (): void => {
    setLocation(null);
    setDetectionResults(null);
    setIsChecking(false);
    setError(null);
    setSampleCount(0);
    locationHistory.current = [];
    startTime.current = null;
    permissionGrantTime.current = null;
  };

  return (
    <div className="min-h-screen bg-linear--to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header card */}
        <HeaderCard
          startDetection={startDetection}
          isChecking={isChecking}
          error={error}
          reset={reset}
        />

        {/* Current location card */}
        <CurrentLocationCard location={location} sampleCount={sampleCount} />

        {/* Detection result card */}
        <DetectionResultCard detectionResults={detectionResults} />
      </div>
    </div>
  );
};

export default FakeGPSDetection;
