import { DetectionResults } from "@/types/detection.types";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Wifi,
  Activity,
} from "lucide-react";

interface DetectionResultCardProps {
  detectionResults: DetectionResults | null;
}

const DetectionResultCard = ({
  detectionResults,
}: DetectionResultCardProps) => {
  const getRiskColor = (score: number): string => {
    if (score > 40) return "text-red-600";
    if (score > 20) return "text-yellow-600";
    return "text-green-600";
  };

  const getRiskBgColor = (score: number): string => {
    if (score > 40) return "bg-red-50 border-red-200";
    if (score > 20) return "bg-yellow-50 border-yellow-200";
    return "bg-green-50 border-green-200";
  };

  return (
    <>
      {detectionResults && (
        <div className="space-y-4">
          <div
            className={`rounded-lg shadow-lg p-6 border-2 ${getRiskBgColor(
              detectionResults.suspicionScore
            )}`}
          >
            <div className="flex items-center gap-3 mb-4">
              {detectionResults.suspicionScore > 40 ? (
                <AlertTriangle className="w-8 h-8 text-red-600" />
              ) : detectionResults.suspicionScore > 20 ? (
                <AlertTriangle className="w-8 h-8 text-yellow-600" />
              ) : (
                <CheckCircle className="w-8 h-8 text-green-600" />
              )}
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Overall Assessment
                </h2>
                <p
                  className={`text-lg font-semibold ${getRiskColor(
                    detectionResults.suspicionScore
                  )}`}
                >
                  {detectionResults.overallAssessment}
                </p>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Suspicion Score</span>
                <span className="font-bold">
                  {detectionResults.suspicionScore}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${
                    detectionResults.suspicionScore > 40
                      ? "bg-red-600"
                      : detectionResults.suspicionScore > 20
                      ? "bg-yellow-600"
                      : "bg-green-600"
                  }`}
                  style={{ width: `${detectionResults.suspicionScore}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Detection Details
            </h2>

            <div className="space-y-4">
              {/* Movement Speed Check */}
              <div
                className={`p-4 rounded-lg border ${
                  detectionResults.movementSpeed.suspicious
                    ? "bg-red-50 border-red-200"
                    : "bg-green-50 border-green-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Activity
                    className={`w-5 h-5 mt-0.5 ${
                      detectionResults.movementSpeed.suspicious
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      Movement Speed Analysis
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {detectionResults.movementSpeed.reason}
                    </p>
                    {detectionResults.movementSpeed.speedKmh && (
                      <p className="text-sm text-gray-500 mt-1">
                        Speed: {detectionResults.movementSpeed.speedKmh} km/h
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Accuracy Pattern Check */}
              <div
                className={`p-4 rounded-lg border ${
                  detectionResults.accuracyPattern.suspicious
                    ? "bg-red-50 border-red-200"
                    : "bg-green-50 border-green-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Activity
                    className={`w-5 h-5 mt-0.5 ${
                      detectionResults.accuracyPattern.suspicious
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      Accuracy Pattern
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {detectionResults.accuracyPattern.reason}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Current accuracy:{" "}
                      {detectionResults.accuracyPattern.accuracy}m
                    </p>
                  </div>
                </div>
              </div>

              {/* Acquisition Time Check */}
              <div
                className={`p-4 rounded-lg border ${
                  detectionResults.acquisitionTime.suspicious
                    ? "bg-red-50 border-red-200"
                    : "bg-green-50 border-green-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Clock
                    className={`w-5 h-5 mt-0.5 ${
                      detectionResults.acquisitionTime.suspicious
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      Acquisition Time
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {detectionResults.acquisitionTime.reason}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Time: {detectionResults.acquisitionTime.timeMs}ms
                    </p>
                  </div>
                </div>
              </div>

              {/* Coordinate Precision Check */}
              <div
                className={`p-4 rounded-lg border ${
                  detectionResults.coordinatePrecision.suspicious
                    ? "bg-red-50 border-red-200"
                    : "bg-green-50 border-green-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <MapPin
                    className={`w-5 h-5 mt-0.5 ${
                      detectionResults.coordinatePrecision.suspicious
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      Coordinate Precision
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {detectionResults.coordinatePrecision.reason}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Decimals: Lat{" "}
                      {detectionResults.coordinatePrecision.latDecimals}, Lon{" "}
                      {detectionResults.coordinatePrecision.lonDecimals}
                    </p>
                  </div>
                </div>
              </div>

              {/* IP Geolocation Check */}
              <div
                className={`p-4 rounded-lg border ${
                  detectionResults.ipGeolocation.suspicious
                    ? "bg-red-50 border-red-200"
                    : "bg-green-50 border-green-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Wifi
                    className={`w-5 h-5 mt-0.5 ${
                      detectionResults.ipGeolocation.suspicious
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      IP Geolocation Match
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {detectionResults.ipGeolocation.reason}
                    </p>
                    {detectionResults.ipGeolocation.ipLocation && (
                      <p className="text-sm text-gray-500 mt-1">
                        IP Location: {detectionResults.ipGeolocation.ipLocation}
                      </p>
                    )}
                    {detectionResults.ipGeolocation.distance && (
                      <p className="text-sm text-gray-500">
                        Distance: {detectionResults.ipGeolocation.distance} km
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">
              Important Notes
            </h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>
                • VPNs and proxies can cause false positives in IP matching
              </li>
              <li>• Indoor locations may have poor GPS accuracy</li>
              <li>• Multiple data points improve detection accuracy</li>
              <li>• No detection method is 100% accurate</li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default DetectionResultCard;
